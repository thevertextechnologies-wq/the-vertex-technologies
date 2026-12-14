/**
 * render-country-content.mjs
 *
 * Renders the structured country hub and country service page data from
 * src/data/countries.ts into static HTML at build time so non-JavaScript
 * crawlers (AI answer engines, Bing, link previews) see the full page copy
 * instead of a short stub.
 *
 * Returns [] if anything fails, so a problem here can never break the build.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function loadCountryData() {
  let tempDir;
  try {
    const { build } = await import("esbuild");

    const stubAssets = {
      name: "stub-assets",
      setup(b) {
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
      entryPoints: [path.join(rootDir, "src/data/countries.ts")],
      bundle: true,
      write: false,
      format: "esm",
      platform: "node",
      target: "node18",
      tsconfig: path.join(rootDir, "tsconfig.json"),
      plugins: [stubAssets],
      logLevel: "silent",
    });

    tempDir = await mkdtemp(path.join(tmpdir(), "vertex-country-"));
    const tempFile = path.join(tempDir, "countries.mjs");
    await writeFile(tempFile, result.outputFiles[0].text, "utf8");

    const mod = await import(`file://${tempFile}`);
    return {
      countryHubs: mod.countryHubs ?? {},
      countryServicePages: Array.isArray(mod.countryServicePages) ? mod.countryServicePages : [],
    };
  } catch (error) {
    console.warn(
      "[prerender] Could not load country data, falling back to summary stubs:",
      error?.message ?? error,
    );
    return { countryHubs: {}, countryServicePages: [] };
  } finally {
    if (tempDir) await rm(tempDir, { recursive: true, force: true }).catch(() => {});
  }
}

export function renderCountryHubHtml(hub) {
  const trustHtml = (hub.trustPoints ?? [])
    .map((pt) => `<li>${escapeHtml(pt)}</li>`)
    .join("");

  const problemsHtml = (hub.problems ?? [])
    .map((p) => `<div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.body)}</p></div>`)
    .join("");

  const servicesHtml = (hub.services ?? [])
    .map(
      (s) =>
        `<div><h3><a href="${escapeHtml(s.to)}">${escapeHtml(s.title)}</a></h3><p>${escapeHtml(s.desc)}</p></div>`,
    )
    .join("");

  const proofHtml = (hub.proofItems ?? [])
    .map(
      (p) =>
        `<div><h3>${escapeHtml(p.client)}</h3><p>${escapeHtml(p.industry)}</p><p>${escapeHtml(p.summary)}</p></div>`,
    )
    .join("");

  const faqHtml = (hub.faqs ?? [])
    .map((f) => `<div><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`)
    .join("");

  return `
    <main style="max-width: 960px; margin: 3rem auto; padding: 0 1.5rem;">
      <p>${escapeHtml(hub.eyebrow)}</p>
      <h1>${escapeHtml(hub.h1)}</h1>
      <p>${escapeHtml(hub.heroBody)}</p>
      <ul>${trustHtml}</ul>

      <section>
        <h2>${escapeHtml(hub.problemHeading)}</h2>
        <p>${escapeHtml(hub.problemIntro)}</p>
        ${problemsHtml}
      </section>

      <section>
        <h2>${escapeHtml(hub.servicesHeading)}</h2>
        <p>${escapeHtml(hub.servicesIntro)}</p>
        ${servicesHtml}
      </section>

      <section>
        <h2>${escapeHtml(hub.proofHeading)}</h2>
        ${proofHtml}
      </section>

      <section>
        <h2>${escapeHtml(hub.faqHeading)}</h2>
        ${faqHtml}
      </section>

      <section>
        <h2>${escapeHtml(hub.ctaHeading)}</h2>
        <p>${escapeHtml(hub.ctaBody)}</p>
        <a href="/book-a-call">Book a 30-minute audit</a>
      </section>
    </main>
  `;
}

export function renderCountryServiceHtml(page) {
  const problemsHtml = (page.problems ?? [])
    .map((p) => `<div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.body)}</p></div>`)
    .join("");

  const deliverablesHtml = (page.deliverables ?? [])
    .map((d) => `<div><h3>${escapeHtml(d.title)}</h3><p>${escapeHtml(d.body)}</p></div>`)
    .join("");

  const boundariesHtml = (page.boundaries ?? [])
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join("");

  const faqHtml = (page.faqs ?? [])
    .map((f) => `<div><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`)
    .join("");

  return `
    <main style="max-width: 960px; margin: 3rem auto; padding: 0 1.5rem;">
      <nav aria-label="Breadcrumb">
        <a href="/">Home</a> / <a href="${escapeHtml(page.hubPath)}">${escapeHtml(page.hubLabel)}</a> / <span>${escapeHtml(page.eyebrow)}</span>
      </nav>
      <p>${escapeHtml(page.eyebrow)}</p>
      <h1>${escapeHtml(page.h1)}</h1>
      <p>${escapeHtml(page.heroIntro)}</p>

      <section>
        <h2>${escapeHtml(page.problemHeading)}</h2>
        <p>${escapeHtml(page.problemIntro)}</p>
        ${problemsHtml}
      </section>

      <section>
        <h2>${escapeHtml(page.solutionHeading)}</h2>
        <p>${escapeHtml(page.solutionIntro)}</p>
        ${deliverablesHtml}
      </section>

      <section>
        <h2>${escapeHtml(page.boundariesHeading)}</h2>
        <ul>${boundariesHtml}</ul>
      </section>

      <section>
        <h2>Frequently Asked Questions</h2>
        ${faqHtml}
      </section>

      <section>
        <h2>${escapeHtml(page.ctaTitle)}</h2>
        <p>${escapeHtml(page.ctaBody)}</p>
        <p>Return to <a href="${escapeHtml(page.hubPath)}">${escapeHtml(page.hubLabel)}</a> or <a href="/book-a-call">Book a 30-minute audit</a>.</p>
      </section>
    </main>
  `;
}
