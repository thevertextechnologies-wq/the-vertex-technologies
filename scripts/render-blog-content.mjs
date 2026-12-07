/**
 * render-blog-content.mjs
 *
 * Renders the REAL article body from src/data/blog.ts into static HTML at build
 * time, so non-JavaScript crawlers (AI answer engines, Bing, link previews) see
 * the actual article instead of a short summary stub.
 *
 * Nothing here touches the React app, the UI, the API routes or vercel.json.
 * It only produces the HTML string that prerender-seo.mjs injects into
 * <div id="root"> of the built dist/<route>/index.html files.
 *
 * React mounts with createRoot() (see src/main.tsx), which REPLACES whatever is
 * inside #root. Users therefore never see this markup and the UI cannot change.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

/* ------------------------------------------------------------------ */
/* Loading the TypeScript blog data from a plain .mjs script           */
/* ------------------------------------------------------------------ */

/**
 * src/data/blog.ts is TypeScript and imports images through the "@/" alias.
 * Node cannot import it directly, so we bundle it with esbuild (already present
 * as a Vite dependency), stubbing image imports to plain strings.
 *
 * Returns [] if anything fails, so a problem here can never break the build.
 */
export async function loadBlogPosts() {
    let tempDir;
    try {
        const { build } = await import("esbuild");

        const stubAssets = {
            name: "stub-assets",
            setup(b) {
                // Images become plain strings; we only need their paths, not the files.
                b.onResolve({ filter: /\.(webp|png|jpe?g|svg|gif|avif)$/ }, (args) => ({
                    path: args.path,
                    namespace: "asset-stub",
                }));
                b.onLoad({ filter: /.*/, namespace: "asset-stub" }, (args) => ({
                    contents: `export default ${JSON.stringify(args.path)};`,
                    loader: "js",
                }));
            },
        };

        const result = await build({
            entryPoints: [path.join(rootDir, "src/data/blog.ts")],
            bundle: true,
            write: false,
            format: "esm",
            platform: "node",
            target: "node18",
            tsconfig: path.join(rootDir, "tsconfig.json"),
            plugins: [stubAssets],
            logLevel: "silent",
        });

        tempDir = await mkdtemp(path.join(tmpdir(), "vertex-blog-"));
        const tempFile = path.join(tempDir, "blog.mjs");
        await writeFile(tempFile, result.outputFiles[0].text, "utf8");

        const mod = await import(`file://${tempFile}`);
        return Array.isArray(mod.blogPosts) ? mod.blogPosts : [];
    } catch (error) {
        console.warn(
            "[prerender] Could not load blog data, falling back to summary stubs:",
            error?.message ?? error,
        );
        return [];
    } finally {
        if (tempDir) await rm(tempDir, { recursive: true, force: true }).catch(() => { });
    }
}

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

/** Converts [label](/path) markdown links, after escaping everything else. */
function inline(text) {
    return escapeHtml(text).replace(
        /\[([^\]]+)\]\(([^)\s]+)\)/g,
        (_m, label, href) => `<a href="${href}">${label}</a>`,
    );
}

/** Stable, readable heading ids so the table of contents can anchor to them. */
export function slugifyHeading(text) {
    return String(text ?? "")
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 80);
}

/* ------------------------------------------------------------------ */
/* Block rendering                                                     */
/* ------------------------------------------------------------------ */

function renderBlock(block) {
    const parts = [];

    if (block.heading) {
        const level = block.level ?? 2;
        const id = slugifyHeading(block.heading);
        parts.push(`<h${level} id="${id}">${inline(block.heading)}</h${level}>`);
    }

    for (const para of block.paras ?? []) {
        parts.push(`<p>${inline(para)}</p>`);
    }

    if (block.bullets?.length) {
        const items = block.bullets.map((b) => `<li>${inline(b)}</li>`).join("");
        parts.push(`<ul>${items}</ul>`);
    }

    if (block.image?.src) {
        const alt = escapeHtml(block.image.alt ?? "");
        const caption = block.image.caption
            ? `<figcaption>${inline(block.image.caption)}</figcaption>`
            : "";
        parts.push(
            `<figure><img src="${escapeHtml(block.image.src)}" alt="${alt}" loading="lazy" />${caption}</figure>`,
        );
    }

    if (block.faqs?.length) {
        for (const faq of block.faqs) {
            parts.push(
                `<h3 id="${slugifyHeading(faq.question)}">${inline(faq.question)}</h3>`,
                `<p>${inline(faq.answer)}</p>`,
            );
        }
    }

    if (block.relatedLinks?.length) {
        const items = block.relatedLinks
            .map((l) => `<li><a href="/blog/${escapeHtml(l.slug)}">${inline(l.label)}</a></li>`)
            .join("");
        parts.push(`<ul>${items}</ul>`);
    }

    return parts.join("\n      ");
}

/** Full article markup for one post. */
export function renderBlogArticle(post) {
    const blocks = (post.content ?? []).map(renderBlock).join("\n      ");

    const updated = post.updatedDate
        ? ` · <span>Updated <time datetime="${escapeHtml(post.updatedDate)}">${escapeHtml(post.updatedDate)}</time></span>`
        : "";

    const related = (post.relatedPageLinks ?? [])
        .map((l) => `<li><a href="${escapeHtml(l.to)}">${inline(l.label)}</a></li>`)
        .join("");

    return `
    <article>
      <h1>${inline(post.title)}</h1>
      <p><span>By ${inline(post.author)}</span>${post.authorRole ? ` · <span>${inline(post.authorRole)}</span>` : ""}</p>
      <p><time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>${updated} · <span>${inline(post.readTime)}</span></p>
      <p>${inline(post.excerpt)}</p>
      ${blocks}
      ${related ? `<nav aria-label="Related pages"><ul>${related}</ul></nav>` : ""}
    </article>
  `;
}

/* ------------------------------------------------------------------ */
/* Route entries generated from the blog data                          */
/* ------------------------------------------------------------------ */

/** Every FAQ across the article, for FAQPage schema. */
function collectFaqs(post) {
    const out = [];
    for (const block of post.content ?? []) {
        for (const faq of block.faqs ?? []) {
            out.push(faq);
        }
    }
    return out;
}

/** Strips markdown links from FAQ answers for the schema text. */
function plain(text) {
    return String(text ?? "").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}

/**
 * Builds a route entry per blog post, shaped exactly like the hand-written
 * entries already in prerender-seo.mjs, plus a `bodyHtml` field.
 *
 * Because these are derived from blogPosts, a NEW POST NEEDS NO CHANGES HERE.
 */
export async function buildBlogRouteEntries({ site, ogImage, publisher, author }) {
    const posts = await loadBlogPosts();

    return posts.map((post) => {
        const url = `${site}/blog/${post.slug}`;
        const faqs = collectFaqs(post);

        const jsonLd = [
            {
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: post.title,
                description: post.metaDescription ?? post.excerpt,
                image: ogImage,
                datePublished: post.date,
                dateModified: post.updatedDate ?? post.date,
                author,
                publisher,
                mainEntityOfPage: { "@type": "WebPage", "@id": url },
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
                    { "@type": "ListItem", position: 2, name: "Blog", item: `${site}/blog` },
                    { "@type": "ListItem", position: 3, name: post.title, item: url },
                ],
            },
        ];

        if (faqs.length) {
            jsonLd.push({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map((f) => ({
                    "@type": "Question",
                    name: plain(f.question),
                    acceptedAnswer: { "@type": "Answer", text: plain(f.answer) },
                })),
            });
        }

        return {
            path: `/blog/${post.slug}`,
            title: post.metaTitle
                ? `${post.metaTitle} | The Vertex Technologies`
                : `${post.title} | The Vertex Technologies`,
            description: post.metaDescription ?? post.excerpt,
            url,
            type: "article",
            jsonLd,
            bodyHtml: renderBlogArticle(post),
        };
    });
}