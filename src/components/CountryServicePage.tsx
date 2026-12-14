import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageBanner from "@/components/PageBanner";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { CountryServicePageData } from "@/data/countries";
import bannerServices from "@/assets/banner-services.jpg";

export default function CountryServicePage({ data }: { data: CountryServicePageData }) {
  return (
    <PageLayout>
      <PageBanner
        eyebrow={data.eyebrow}
        title={data.h1}
        intro={data.heroIntro}
        image={bannerServices}
        dark={true}
      />

      <section className="py-10 border-b border-border bg-background">
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", to: "/" },
              { label: data.hubLabel, to: data.hubPath },
              { label: data.eyebrow },
            ]}
          />
          <Link
            to={data.hubPath}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors underline-grow"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {data.hubLabel}
          </Link>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="py-20 md:py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="The Problem"
            title={data.problemHeading}
            intro={data.problemIntro}
          />
          <Stagger className="mt-12 grid md:grid-cols-2 gap-6">
            {data.problems.map((p) => (
              <StaggerItem key={p.title} className="card-tile p-7 bg-card">
                <h3 className="font-display text-xl font-bold leading-snug">{p.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SOLUTION / DELIVERABLES */}
      <section className="py-20 md:py-24 bg-[var(--surface)] border-y border-border">
        <div className="container-x">
          <SectionHeader
            eyebrow="What We Build"
            title={data.solutionHeading}
            intro={data.solutionIntro}
          />
          <Stagger className="mt-12 grid md:grid-cols-2 gap-6">
            {data.deliverables.map((d) => (
              <StaggerItem key={d.title} className="glass-card p-7 rounded-2xl border border-border">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-1 text-[var(--brand-green)]" />
                  <div>
                    <h3 className="font-display text-xl font-bold">{d.title}</h3>
                    <p className="mt-2 text-muted-foreground leading-relaxed">{d.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* BOUNDARIES & HUB LINK */}
      <section className="py-20">
        <div className="container-x grid lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div className="card-tile p-8 bg-card">
              <div className="flex items-center gap-2.5 mb-4">
                <ShieldCheck className="h-5 w-5 text-[var(--brand-blue)]" />
                <h2 className="font-display text-2xl font-bold">{data.boundariesHeading}</h2>
              </div>
              <ul className="space-y-3">
                {data.boundaries.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm md:text-base text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--brand-blue)] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-border">
                <Link
                  to={data.hubPath}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-red)] hover:underline"
                >
                  Explore all {data.hubLabel} services <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Frequently Asked Questions</h2>
              {data.faqs.map((f) => (
                <div key={f.q} className="card-tile p-6 bg-card">
                  <h3 className="font-display text-lg font-bold">{f.q}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow={data.eyebrow}
        title={data.ctaTitle}
        body={data.ctaBody}
      />
    </PageLayout>
  );
}
