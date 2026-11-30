import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, ExternalLink } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageBanner from "@/components/PageBanner";
import bannerCases from "@/assets/banner-cases.jpg";
import featuredRadiance from "@/assets/Case Studies Featured Image/Radiance Fearured image.webp";
import featuredWhatsappAi from "@/assets/Case Studies Featured Image/the-vertex-technologies-agentic-ai-whatsapp-automation.webp";
import logoDrWarisAnwar from "@/assets/projects/dr-waris-anwar-aesthetics.jpeg";
import logoPremiumPackagingAmerica from "@/assets/projects/premiumpackagingamerica.jpg";
import logoCitiHousingPk from "@/assets/projects/citi-housing-pk.jpeg";
import logoEliteHorizon from "@/assets/projects/elitehorizontourism.jpeg";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { buildSeoHead } from "@/seo/metadata";

export const Route = createFileRoute("/case-studies")({
  head: () =>
    buildSeoHead({
      title: "AI Automation Case Studies | The Vertex Technologies",
      description:
        "See how The Vertex Technologies uses AI agents, automation and marketing systems to cut manual work, grow pipeline and deliver measurable client results.",
      url: "https://www.thevertextechnologies.com/case-studies",
    }),
  component: CaseStudiesPage,
});

const featured = {
  to: "/case-studies/ai-reception-aesthetic-clinic",
  image: featuredRadiance,
  industry: "Aesthetic Medicine · Austin, TX",
  title: "AI Voice + WhatsApp Reception and Speed-Booking for a Multi-Location Med Spa",
  excerpt:
    "Radiance Aesthetics Group replaced staff-dependent, spreadsheet intake with an always-on agentic reception layer across inbound voice and WhatsApp — immediate response, structured intake, and calendar-assisted booking.",
  stats: [
    { v: "24/7", label: "First response", color: "var(--brand-red)" },
    { v: "Voice+", label: "WhatsApp intake", color: "var(--brand-blue)" },
    { v: "3", label: "Austin locations", color: "var(--brand-green)" },
  ],
};

const published = {
  to: "/case-studies/dha-lahore-aesthetics-clinic",
  image: featuredWhatsappAi,
  tag: "WhatsApp AI Agent",
  color: "var(--brand-blue)",
  title: "DHA Lahore aesthetics clinic: more walk-ins in 72 hours",
  body: "A DHA Lahore aesthetics clinic was losing patients to slow WhatsApp replies. We deployed a fully automated WhatsApp AI Agent in 72 hours — bookings, FAQs, location sharing and follow-ups around the clock.",
  stats: [
    { k: "Go-live", v: "72h" },
    { k: "Response", v: "<60s" },
  ],
};

const cases = [
  {
    tag: "AI Automation & Triage",
    color: "var(--brand-red)",
    client: "Aesthetics by Dr Waris Anwar",
    logo: logoDrWarisAnwar,
    title: "Dr Waris Anwar: AI Patient Booking & Fast Triage",
    body: "Automated consultation booking, pre-treatment instructions, and procedure inquiries on WhatsApp for a leading aesthetics clinic, eliminating front-desk delays and capturing inquiries outside business hours.",
    stats: [
      { k: "First response", v: "<45s" },
      { k: "Booking conversion", v: "+68%" },
      { k: "Availability", v: "24/7" },
    ],
    url: "https://aesthetics.com.pk/",
  },
  {
    tag: "Digital Marketing Systems",
    color: "var(--brand-blue)",
    client: "Premium Packaging America (USA)",
    logo: logoPremiumPackagingAmerica,
    title: "Premium Packaging America: US B2B Inbound Engine",
    body: "Engineered high-intent search acquisition funnels and custom quote calculation workflows for North American custom packaging buyers, driving scalable high-ticket B2B inquiries.",
    stats: [
      { k: "Qualified inquiries", v: "+185%" },
      { k: "Market", v: "USA" },
      { k: "Organic growth", v: "3.2x" },
    ],
    url: "https://premiumpackagingamerica.com/",
  },
  {
    tag: "Growth Systems",
    color: "var(--brand-green)",
    client: "Citi Housing Pvt Ltd & UK",
    logo: logoCitiHousingPk,
    title: "Citi Housing: Dual-Market Real Estate Lead Pipeline",
    body: "Architected a dual-market digital acquisition pipeline capturing qualified overseas property buyers across the UK and domestic investors in Pakistan with automated CRM lead distribution.",
    stats: [
      { k: "Markets", v: "UK & PK" },
      { k: "Lead routing", v: "Instant" },
      { k: "Scale", v: "Enterprise" },
    ],
    url: "https://www.citihousing.pk/",
  },
  {
    tag: "Marketing Systems",
    color: "var(--brand-orange)",
    client: "Elite Horizon Tourism",
    logo: logoEliteHorizon,
    title: "Elite Horizon Tourism: High-Intent Travel Capture",
    body: "Built high-conversion paid search campaigns coupled with rapid WhatsApp intake sequences for luxury travel and visa services, maximizing conversion on competitive high-CPC search terms.",
    stats: [
      { k: "Lead conversion", v: "3.4x" },
      { k: "Response time", v: "<30s" },
      { k: "Channel", v: "WhatsApp" },
    ],
    url: "https://elitehorizontourism.com/",
  },
];

function CaseStudiesPage() {
  return (
    <PageLayout>
      <PageBanner
        eyebrow="Case Studies"
        title="Real results across AI, marketing and growth."
        intro="Outcomes that help businesses operate efficiently, scale predictably and achieve measurable growth — across industries."
        image={bannerCases}
        dark={true}
      />

      {/* FEATURED CASE STUDY — card with Read More */}
      <section className="pt-14 md:pt-20 pb-10 md:pb-14">
        <div className="container-x">
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="pill">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-red)]" />
                Featured case study
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <Link
              to={featured.to}
              className="group block card-tile overflow-hidden bg-card"
            >
              <div className="grid lg:grid-cols-2">
                {/* Image */}
                <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-black">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="absolute inset-0 h-full w-full object-contain"
                    loading="eager"
                  />
                </div>

                {/* Content */}
                <div className="p-7 sm:p-9 lg:p-14 flex flex-col justify-center">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-red)]">
                    {featured.industry}
                  </span>
                  <h2 className="mt-4 font-display text-2xl md:text-3xl font-bold leading-tight text-balance">
                    {featured.title}
                  </h2>
                  <p className="mt-5 text-muted-foreground leading-relaxed">
                    {featured.excerpt}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {featured.stats.map((s) => (
                      <div key={s.label} className="rounded-xl border border-border px-4 py-2">
                        <p className="text-display text-xl" style={{ color: s.color }}>
                          {s.v}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-2">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white transition-all group-hover:-translate-y-0.5"
                      style={{ background: "var(--brand-red)", boxShadow: "0 14px 32px -12px rgba(218,72,56,0.55)" }}
                    >
                      Read full case study
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* MORE CASE STUDIES — blog-style grid */}
      <section className="py-8 md:py-12 pb-20">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="More transformations"
              title="Systems we've engineered for growth."
            />
            <span className="hidden md:inline-flex items-center gap-2 pill">
              <Clock className="h-3.5 w-3.5" /> More coming soon
            </span>
          </div>

          <Stagger className="grid md:grid-cols-2 gap-6">
            <StaggerItem className="md:col-span-2">
              <Link
                to={published.to}
                className="group card-tile overflow-hidden bg-card grid sm:grid-cols-2 h-full"
              >
                <div className="relative aspect-[16/10] sm:aspect-auto min-h-[220px] bg-black">
                  <img
                    src={published.image}
                    alt={published.title}
                    className="absolute inset-0 h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <span
                    className="text-xs font-semibold uppercase tracking-[0.16em]"
                    style={{ color: published.color }}
                  >
                    {published.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold leading-tight">
                    {published.title}
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{published.body}</p>
                  <div className="mt-6 flex gap-3 flex-wrap">
                    {published.stats.map((s) => (
                      <div key={s.k} className="rounded-xl border border-border px-4 py-2">
                        <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                          {s.k}
                        </p>
                        <p className="font-display font-bold">{s.v}</p>
                      </div>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-[var(--brand-red)]">
                    Read full case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
            {cases.map((c) => (
              <StaggerItem
                key={c.title}
                className="card-tile p-8 md:p-10 bg-card h-full relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    className="absolute -top-12 -right-12 h-44 w-44 rounded-full blur-3xl opacity-20"
                    style={{ background: c.color }}
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.16em]"
                      style={{ color: c.color }}
                    >
                      {c.tag}
                    </span>
                    {c.logo && (
                      <img
                        src={c.logo}
                        alt={c.client}
                        className="h-9 w-9 rounded-full object-cover border border-border"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold leading-tight text-foreground">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-muted-foreground">{c.client}</p>
                  <p className="mt-4 text-muted-foreground leading-relaxed text-sm md:text-base">{c.body}</p>
                </div>

                <div className="mt-6">
                  <div className="flex gap-2.5 flex-wrap">
                    {c.stats.map((s) => (
                      <div key={s.k} className="rounded-xl border border-border px-3.5 py-1.5 bg-muted/30">
                        <p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                          {s.k}
                        </p>
                        <p className="font-display font-bold text-sm text-foreground">{s.v}</p>
                      </div>
                    ))}
                  </div>
                  {c.url && (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Verified Client Website <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* WHAT THESE SHOW */}
      <section className="py-24 bg-[var(--surface)]">
        <div className="container-x">
          <SectionHeader
            eyebrow="What these case studies show"
            title="AI, marketing and growth strategy — working as one."
          />
          <Stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "Smarter, automated operations", c: "var(--brand-red)" },
              { t: "Predictable, high-performing marketing", c: "var(--brand-blue)" },
              { t: "Strategic growth frameworks", c: "var(--brand-orange)" },
              { t: "Scalable, long-term systems", c: "var(--brand-green)" },
            ].map((p) => (
              <StaggerItem key={p.t} className="card-tile p-6 bg-card">
                <div className="h-2 w-12 rounded-full" style={{ background: p.c }} />
                <p className="mt-4 font-display font-bold text-lg leading-tight">{p.t}</p>
                <span className="sr-only">{p.t}</span>
                <ArrowUpRight className="mt-4 h-5 w-5 text-muted-foreground" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection
        eyebrow="Ready for similar results?"
        title="Scale with intelligent systems and proven frameworks."
      />
    </PageLayout>
  );
}
