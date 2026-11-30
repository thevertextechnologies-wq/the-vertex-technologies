import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock, CheckCircle2, Linkedin } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Reveal } from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { getBlogPost, getRelatedBlogPosts, formatBlogDate } from "@/data/blog";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogFaqAccordion from "@/components/BlogFaqAccordion";
import { BlogRichText } from "@/components/BlogRichText";
import { buildSeoHead, SITE_URL, DEFAULT_OG_IMAGE } from "@/seo/metadata";
import { injectSeoHead } from "@/seo/head";
import osamaCeo from "@/assets/Team  Images/Osama CEO.webp";

export const Route = createFileRoute("/blog_/$slug")({
  head: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) {
      return buildSeoHead({
        title: "Article not found | The Vertex Technologies",
        description: "The article you are looking for doesn't exist or may have been moved.",
        url: `${SITE_URL}/blog`,
      });
    }
    const url = `${SITE_URL}/blog/${post.slug}`;
    const metaTitle = post.metaTitle ?? post.title;
    const metaDescription = post.metaDescription ?? post.excerpt;
    return buildSeoHead({
      title: `${metaTitle} | The Vertex Technologies`,
      description: metaDescription,
      url,
      image: post.image ? `${SITE_URL}${post.image}` : DEFAULT_OG_IMAGE,
      type: "article",
      publishedTime: post.date,
      author: post.author,
    });
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const post = getBlogPost(slug);

  useEffect(() => {
    if (post) {
      injectSeoHead(`/blog/${post.slug}`);
    }
  }, [post]);

  if (!post) {
    return (
      <PageLayout>
        <section className="container-x py-28 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--brand-red)]">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold">Article not found</h1>
          <p className="mt-3 text-muted-foreground">
            The article you are looking for doesn't exist or may have been moved.
          </p>
          <Link
            to="/blog"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white"
            style={{ background: "var(--brand-red)" }}
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>
        </section>
      </PageLayout>
    );
  }

  const relatedPosts = getRelatedBlogPosts(post.slug);
  const pageLinks = post.relatedPageLinks ?? [];

  return (
    <PageLayout>
      <article>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[var(--ink)] text-white">
          <img
            src={post.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[var(--ink)]" />
          <div className="container-x relative py-14 md:py-20">
            <Breadcrumbs
              tone="light"
              items={[
                { label: "Home", to: "/" },
                { label: "Blog", to: "/blog" },
                { label: post.title },
              ]}
            />

            <Link
              to="/blog"
              className="mt-5 flex w-fit items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back to blog
            </Link>

            <div className="mt-6">
              <span
                className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
                style={{ background: "var(--brand-red)" }}
              >
                {post.category}
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white md:text-5xl">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Published {formatBlogDate(post.date)}
              </span>
              {post.updatedDate && (
                <span className="inline-flex items-center gap-2 text-[var(--brand-green)]">
                  <CheckCircle2 className="h-4 w-4" />
                  Reviewed & Updated {formatBlogDate(post.updatedDate)}
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
              <span>
                By{" "}
                <a
                  href="https://www.linkedin.com/in/iosamarajput/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  {post.author}
                </a>
              </span>
            </div>
          </div>
        </section>

        {/* COVER IMAGE */}
        <section className="container-x relative z-10 mt-8 scroll-mt-28 md:mt-10">
          <Reveal>
            <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-[var(--ink)] shadow-xl">
              <img
                src={post.image}
                alt={post.imageAlt ?? post.title}
                className="block w-full h-auto rounded-3xl"
                loading="eager"
              />
            </div>
          </Reveal>
        </section>

        {/* BODY */}
        <section className="py-12 md:py-16">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <hr className="my-8 border-border" />

              <div className="space-y-10">
                {post.content.map((block, i) => (
                  <Reveal key={i}>
                    <div>
                      {block.heading &&
                        (block.level === 4 ? (
                          <h4
                            className="font-display text-lg font-bold tracking-tight md:text-xl"
                            style={{ color: "var(--brand-orange)" }}
                          >
                            {block.heading}
                          </h4>
                        ) : block.level === 3 ? (
                          <h3
                            className="font-display text-xl font-bold tracking-tight md:text-2xl"
                            style={{ color: "var(--brand-blue)" }}
                          >
                            {block.heading}
                          </h3>
                        ) : (
                          <h2
                            className="font-display text-2xl font-bold tracking-tight md:text-3xl"
                            style={{ color: "var(--brand-green)" }}
                          >
                            {block.heading}
                          </h2>
                        ))}
                      {block.paras?.map((para, j) => (
                        <p
                          key={j}
                          className={`${block.heading ? "mt-4" : ""} text-base leading-relaxed text-foreground/80 md:text-lg [&:not(:first-child)]:mt-4`}
                        >
                          <BlogRichText text={para} />
                        </p>
                      ))}
                      {block.bullets && (
                        <ul className="mt-5 space-y-3">
                          {block.bullets.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red)]" />
                              <span className="leading-relaxed text-foreground/80">
                                <BlogRichText text={item} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {block.faqs && <BlogFaqAccordion faqs={block.faqs} />}
                      {block.relatedLinks && block.relatedLinks.length > 0 && (
                        <ul className="mt-5 space-y-2 rounded-2xl border border-border bg-muted/40 p-5 md:p-6">
                          {block.relatedLinks.map((link) => (
                            <li key={link.slug}>
                              <Link
                                to="/blog/$slug"
                                params={{ slug: link.slug }}
                                className="inline-flex items-center gap-2 font-semibold text-[var(--brand-red)] underline-offset-2 hover:underline"
                              >
                                {link.label}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                      {block.image && (
                        <figure className="mt-7">
                          <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
                            <img
                              src={block.image.src}
                              alt={block.image.alt}
                              className="block w-full h-auto object-contain"
                              loading="lazy"
                            />
                          </div>
                          {block.image.caption && (
                            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                              {block.image.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* AUTHOR CREDIBILITY / E-E-A-T BLOCK */}
              <div className="mt-12 rounded-3xl border border-border bg-card/60 p-7 md:p-8 backdrop-blur-md">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                  <img
                    src={osamaCeo}
                    alt="Osama Mahmood - Founder & CEO"
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover border-2 border-[var(--brand-red)] shadow-md"
                  />
                  <div className="text-center sm:text-left flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground">
                          Written by {post.author}
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-red)]">
                          {post.authorRole ?? "Founder & CEO, The Vertex Technologies"}
                        </p>
                      </div>
                      <a
                        href="https://www.linkedin.com/in/iosamarajput/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 self-center sm:self-start rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                      >
                        <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" /> Connect on LinkedIn
                      </a>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {post.authorBio ??
                        "9+ years scaling conversion systems, digital marketing, and custom AI agents across aesthetics clinics, medical practices, and fast-growth businesses."}
                    </p>
                    <div className="mt-3 text-xs text-muted-foreground">
                      <span>Verified for Google 2026 Core Updates</span> •{" "}
                      <Link to="/about" className="text-[var(--brand-blue)] hover:underline font-medium">
                        Meet the leadership team →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {(pageLinks.length > 0 || relatedPosts.length > 0) && (
                <div className="mt-10 rounded-3xl border border-border bg-card p-7 md:p-9">
                  <h2
                    className="font-display text-xl font-bold tracking-tight md:text-2xl"
                    style={{ color: "var(--brand-blue)" }}
                  >
                    Related reading
                  </h2>
                  {relatedPosts.length > 0 && (
                    <div className="mt-5">
                      <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        More on our blog
                      </p>
                      <ul className="mt-3 space-y-2">
                        {relatedPosts.map((p) => (
                          <li key={p.slug}>
                            <Link
                              to="/blog/$slug"
                              params={{ slug: p.slug }}
                              className="inline-flex items-center gap-2 font-semibold text-foreground/90 hover:text-[var(--brand-red)]"
                            >
                              {p.title}
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {pageLinks.length > 0 && (
                    <div className={relatedPosts.length > 0 ? "mt-6 border-t border-border pt-6" : "mt-5"}>
                      <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        On this site
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                        {pageLinks.map((link) => (
                          <li key={link.to}>
                            <Link
                              to={link.to}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-red)] hover:underline"
                            >
                              {link.label}
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-12 rounded-3xl border border-border bg-[var(--surface)] p-7 md:p-9">
                <p className="font-display text-xl font-bold">Want this built for your business?</p>
                <p className="mt-2 text-muted-foreground">
                  We design and deploy AI agents, automation and marketing systems tailored to your
                  goals — usually within days.
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white transition-all hover:-translate-y-0.5"
                  style={{
                    background: "var(--brand-red)",
                    boxShadow: "0 14px 32px -12px rgba(218,72,56,0.55)",
                  }}
                >
                  Talk to us <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* RELATED */}
        <section className="border-t border-border py-14 md:py-20">
          <div className="container-x">
            <h2
              className="font-display text-2xl font-bold tracking-tight md:text-3xl"
              style={{ color: "var(--brand-green)" }}
            >
              Related posts
            </h2>

            {relatedPosts.length > 0 ? (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((p) => (
                  <Link
                    key={p.slug}
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="group flex overflow-hidden card-tile bg-card"
                  >
                    <div className="relative w-36 shrink-0 overflow-hidden bg-[var(--ink)] sm:w-44">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-contain object-center"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-center p-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-red)]">
                        {p.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-base font-bold leading-snug">
                        {p.title}
                      </h3>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-red)]">
                        Read more
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between md:p-9">
                <p className="text-muted-foreground">
                  More articles are on the way — new posts will appear here so you always have
                  something related to read next.
                </p>
                <Link
                  to="/blog"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-5 py-2.5 font-semibold transition hover:bg-muted"
                >
                  Browse all articles
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </article>

      <CTASection />
    </PageLayout>
  );
}
