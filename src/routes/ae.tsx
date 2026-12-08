import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  LineChart,
  MessageSquare,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import HeroVisual from "@/components/HeroVisual";
import { buildSeoHead } from "@/seo/metadata";

export const Route = createFileRoute("/ae")({
  head: () =>
    buildSeoHead({
      title: "AI Automation & Growth Systems in Dubai, UAE | The Vertex Technologies",
      description:
        "AI automation, real estate CRM integration, performance marketing and growth consulting for Dubai and UAE businesses.",
      url: "https://www.thevertextechnologies.com/ae",
    }),
  component: UaePage,
});

/* ---------------------------------------------------------------- data */

const trustPoints = [
  "Dubai clients across real estate, tourism and investment advisory",
  "Lahore-based team coordinating one hour behind Gulf Standard Time",
  "Property Finder, Bayut and Dubizzle lead workflows",
  "Campaigns and customer journeys built for the UAE market",
];

const problems = [
  {
    title: "Leads scattered across Property Finder, Bayut and Dubizzle",
    body: "Each portal creates another inbox and another partial view of the pipeline. Without connected lead records, teams lose context and cannot reliably compare which source produces qualified deals.",
  },
  {
    title: "The deal lives on WhatsApp",
    body: "Important conversations, follow-ups and client details stay on individual phones. When a handoff happens, the next person often has no complete record of the relationship.",
  },
  {
    title: "Agency rates for template work",
    body: "Businesses pay premium rates for recycled campaigns and generic systems that do not reflect their actual service, customer journey or sales process.",
  },
  {
    title: "Spend with no attribution",
    body: "Marketing budgets generate clicks and enquiries, but reporting stops before the sale. Teams cannot see which channels and campaigns create valuable opportunities.",
  },
];

type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
  soft: string;
  to: string;
};

const services: Service[] = [
  {
    icon: Building2,
    title: "Real Estate CRM",
    desc: "Connect Property Finder, Bayut and Dubizzle leads with CRM records, WhatsApp conversations and practical follow-up workflows.",
    color: "var(--brand-orange)",
    soft: "var(--brand-orange-soft)",
    to: "/real-estate-crm-dubai",
  },
  {
    icon: Bot,
    title: "AI Automation & Agents",
    desc: "Respond to enquiries, qualify prospects and route conversations to the right team member, including outside standard office hours.",
    color: "var(--brand-red)",
    soft: "var(--brand-red-soft)",
    to: "/ai-solutions",
  },
  {
    icon: LineChart,
    title: "Digital Marketing Systems",
    desc: "Coordinate search, paid campaigns and content with reporting that follows enquiries through qualification and sales outcomes.",
    color: "var(--brand-blue)",
    soft: "var(--brand-blue-soft)",
    to: "/marketing-systems",
  },
  {
    icon: Workflow,
    title: "Business Growth Consulting",
    desc: "Build clear operating routines, team ownership and performance reporting for businesses growing across the Emirates.",
    color: "var(--brand-green)",
    soft: "var(--brand-green-soft)",
    to: "/growth-consulting",
  },
  {
    icon: Compass,
    title: "Entrepreneurship Consulting",
    desc: "Help founders validate demand, shape a focused offer and build a repeatable route to market before scaling their investment.",
    color: "var(--brand-orange)",
    soft: "var(--brand-orange-soft)",
    to: "/entrepreneurship-consulting",
  },
];

const clients = [
  {
    name: "La Vista Real Estate",
    sector: "Real estate — Dubai",
    body: "Website, brand and digital support for a real estate business serving Dubai property buyers.",
    color: "var(--brand-orange)",
  },
  {
    name: "Elite Horizon Tourism",
    sector: "Tourism — Dubai",
    body: "Lead generation campaigns designed for a tourism operator serving visitors to the Emirates.",
    color: "var(--brand-blue)",
  },
  {
    name: "Empire Globex",
    sector: "Advisory — UAE",
    body: "Video creative and social campaigns supporting an international residency advisory programme.",
    color: "var(--brand-green)",
  },
];

const steps = [
  {
    step: "01",
    title: "Audit",
    body: "We map where enquiries arrive, how your team follows up and which systems do not share the information you need.",
  },
  {
    step: "02",
    title: "Scope",
    body: "You receive a defined scope, clear outcomes and an agreed investment before implementation begins.",
  },
  {
    step: "03",
    title: "Build",
    body: "We connect the right tools, automations and campaigns around your real customer journey and operating needs.",
  },
  {
    step: "04",
    title: "Handover",
    body: "Your team gets a practical walkthrough, documented workflows and a baseline to measure what improves.",
  },
];

const faqs = [
  {
    q: "Where is your team based, and how do you work with UAE clients?",
    a: "Our team is based in Lahore, Pakistan. We work remotely with UAE businesses and operate one hour behind Gulf Standard Time, making it straightforward to coordinate during the working day.",
  },
  {
    q: "Can you connect Property Finder, Bayut and Dubizzle to our CRM?",
    a: "We can assess the available integrations and your portal agreements, then connect supported lead flows to your CRM so the source and follow-up context stay attached to each enquiry.",
  },
  {
    q: "Do you only work with real estate businesses?",
    a: "No. We also support tourism operators, advisory firms and other service businesses with customer acquisition, automation and operating systems.",
  },
  {
    q: "How do you price an engagement?",
    a: "We agree on the scope, outcomes and price before work starts. Project milestones and any ongoing support are outlined clearly in the proposal.",
  },
  {
    q: "How long does implementation take?",
    a: "Timelines depend on the systems involved and the scope. After reviewing your current setup, we provide a delivery plan and identify dependencies before committing to dates.",
  },
];

/* ---------------------------------------------------------------- page */

function UaePage() {
  return (
    <PageLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-background">
        <div className="container-x relative pt-2 pb-10 md:pt-2 md:pb-14 lg:pt-3 lg:pb-16">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <Reveal>
                <span className="pill">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--brand-orange)" }}
                  />
                  United Arab Emirates
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h1
                  className="font-display text-foreground text-balance mt-5"
                  style={{
                    fontWeight: 800,
                    fontSize: "clamp(2.25rem, 4.6vw, 4.5rem)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.01em",
                  }}
                >
                  <span style={{ fontWeight: 800 }}>Growth Systems</span>{" "}
                  <span style={{ fontWeight: 300 }}>Built for</span>{" "}
                  <span style={{ fontWeight: 800, color: "var(--brand-red)" }}>Dubai</span>{" "}
                  <span style={{ fontWeight: 300 }}>and the</span>{" "}
                  <span style={{ fontWeight: 800 }}>UAE</span>
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p
                  className="text-muted-foreground max-w-xl"
                  style={{
                    marginTop: "1.25rem",
                    fontWeight: 400,
                    fontSize: "clamp(1rem, 1.15vw, 1.25rem)",
                    lineHeight: 1.5,
                  }}
                >
                  AI automation, real estate CRM integration and performance marketing for Dubai
                  brokerages, tourism operators and advisory businesses — built around the way local
                  teams attract and serve customers.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-6 md:mt-7 flex flex-wrap gap-4">
                  <Link
                    to="/book-a-call"
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold text-white transition-all hover:-translate-y-0.5"
                    style={{
                      background: "var(--brand-red)",
                      boxShadow: "0 14px 32px -12px rgba(218,72,56,0.55)",
                    }}
                  >
                    Book a growth audit
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link to="/portfolio" className="btn-outline">
                    See our work →
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 w-full max-w-md mx-auto lg:max-w-none">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAND */}
      <section className="py-14 border-y border-border bg-[var(--surface)]">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Supporting businesses across Dubai and the Emirates
            </p>
          </Reveal>
          <Stagger className="mt-7 grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((t) => (
              <StaggerItem key={t} className="flex items-start gap-3 text-sm font-medium">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[var(--brand-green)]" />
                <span>{t}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="What we see in the Dubai market"
            title={
              <>
                Dubai businesses are not short of activity.
                <br />
                They need a connected system.
              </>
            }
            intro="Portal enquiries, WhatsApp conversations and marketing spend often live in separate places. We help bring the customer journey back into view."
          />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
            {problems.map((p) => (
              <StaggerItem key={p.title}>
                <div className="card-tile h-full p-8 md:p-10">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-[var(--surface)]">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <SectionHeader
              eyebrow="How we help businesses in Dubai"
              title={
                <>
                  Five growth engines.
                  <br />
                  Built around your market.
                </>
              }
            />
            <Reveal>
              <Link to="/services" className="btn-outline">
                Explore all services →
              </Link>
            </Reveal>
          </div>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.title}>
                <Link
                  to={s.to}
                  className="group block card-tile h-full relative overflow-hidden p-8 md:p-10"
                >
                  <div
                    className="absolute -top-12 -right-12 h-44 w-44 rounded-full blur-3xl opacity-50 transition-opacity group-hover:opacity-80"
                    style={{ background: s.soft }}
                  />
                  <div className="relative">
                    <div
                      className="h-12 w-12 rounded-xl flex items-center justify-center"
                      style={{ background: s.soft }}
                    >
                      <s.icon className="h-6 w-6" style={{ color: s.color }} />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
                    <span className="mt-7 inline-flex items-center gap-1 font-semibold underline-grow">
                      Learn more <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <SectionHeader
              eyebrow="Work across the Emirates"
              title="Businesses we've supported in the UAE"
            />
            <Reveal>
              <Link to="/portfolio" className="btn-outline">
                View full portfolio →
              </Link>
            </Reveal>
          </div>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {clients.map((c) => (
              <StaggerItem key={c.name}>
                <div className="card-tile h-full p-8 md:p-10 relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-1 w-full"
                    style={{ background: c.color }}
                  />
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: c.color }}
                  >
                    {c.sector}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">{c.name}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{c.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 md:py-32 bg-[var(--surface)]">
        <div className="container-x">
          <SectionHeader
            eyebrow="How we get started"
            title="A clear path from discovery to a working system"
            intro="We focus on your actual enquiry flow, agree on the scope and make progress visible at every step."
          />
          <Stagger className="mt-14 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <StaggerItem key={s.step}>
                <div>
                  <span
                    className="font-display text-5xl font-extrabold"
                    style={{ color: "var(--brand-orange)" }}
                  >
                    {s.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="FAQ" title="Questions UAE businesses ask us" />
          <div className="mt-14 w-full max-w-3xl space-y-8">
            {faqs.map((f) => (
              <Reveal key={f.q}>
                <div className="border-b border-border pb-6">
                  <h3 className="font-display text-xl font-bold tracking-tight">{f.q}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-24 pb-36 md:py-32 bg-[var(--ink)] text-[var(--cream)] grain relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-50 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 60% at 15% 20%, color-mix(in oklab, var(--brand-orange) 40%, transparent), transparent 60%), radial-gradient(55% 55% at 85% 80%, color-mix(in oklab, var(--brand-red) 35%, transparent), transparent 60%)",
          }}
        />
        <div className="container-x relative">
          <div className="max-w-3xl">
            <Reveal>
              <span className="pill !bg-white/10 !text-white !border-white/15">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: "var(--brand-orange)" }}
                />
                UAE business enquiries
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-display text-4xl md:text-6xl mt-6 text-balance">
                Find the gaps in your growth system.
                <br />
                Leave with a clear next step.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                We review your lead sources, follow-up and marketing activity, then outline
                practical ways to improve the customer journey for your UAE business.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/book-a-call" className="btn-accent w-full sm:w-auto justify-center">
                  Book a growth audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-bold text-white transition-all hover:bg-white/10 hover:-translate-y-0.5"
                >
                  <MessageSquare className="h-4 w-4" />
                  Send us a message
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/60">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" style={{ color: "var(--brand-orange)" }} />
                  No charge, no obligation
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4" style={{ color: "var(--brand-orange)" }} />
                  Reply within one working day
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" style={{ color: "var(--brand-orange)" }} />
                  You keep the audit notes
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="container-x py-4 text-sm text-muted-foreground">
        Viewing the UAE site —{" "}
        <Link to="/" search={{ region: "global" }} className="underline-grow">
          switch to the Global site
        </Link>
      </div>
    </PageLayout>
  );
}
