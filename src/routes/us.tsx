import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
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

export const Route = createFileRoute("/us")({
  head: () =>
    buildSeoHead({
      title:
        "AI Automation & Performance Marketing for US Service Businesses | The Vertex Technologies",
      description:
        "AI automation and performance marketing for US service businesses that need faster lead response, more qualified bookings and dependable customer follow-up.",
      url: "https://www.thevertextechnologies.com/us",
    }),
  component: UnitedStatesPage,
});

/* ---------------------------------------------------------------- data */

const trustPoints = [
  "AI systems designed around US service-business lead flows",
  "Performance marketing focused on booked consultations and calls",
  "Consistent follow-up across locations and customer touchpoints",
  "Campaign reporting tied to qualified inquiries and appointments",
];

const problems = [
  {
    title: "Calls and form leads go unanswered",
    body: "Service inquiries arrive while teams are with customers or after business hours. Manual response delays let motivated prospects book with a faster competitor.",
  },
  {
    title: "Ad spend brings activity, not enough bookings",
    body: "Clicks and form fills do not show which campaigns produce qualified consultations. When marketing and intake systems are disconnected, optimization becomes guesswork.",
  },
  {
    title: "Each location follows a different intake process",
    body: "Growing clinics and service teams often use inconsistent scripts, notes and follow-up routines. Customers get a different experience depending on who answers.",
  },
  {
    title: "Staff spend time chasing routine follow-ups",
    body: "Appointment reminders, lead qualification and CRM updates take time away from serving customers and delivering billable work.",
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
    icon: Bot,
    title: "AI Automation & Agents",
    desc: "Use AI voice and messaging workflows to answer service inquiries, qualify prospects and route appointment requests, with clear handoffs to staff when needed.",
    color: "var(--brand-red)",
    soft: "var(--brand-red-soft)",
    to: "/ai-solutions",
  },
  {
    icon: LineChart,
    title: "Performance Marketing Systems",
    desc: "Connect local search, paid campaigns and conversion tracking to generate qualified calls and bookings for US service businesses.",
    color: "var(--brand-blue)",
    soft: "var(--brand-blue-soft)",
    to: "/marketing-systems",
  },
  {
    icon: Workflow,
    title: "Business Growth Consulting",
    desc: "Standardize scheduling, follow-up, team handoffs and reporting so service companies can expand without making customer experience inconsistent.",
    color: "var(--brand-green)",
    soft: "var(--brand-green-soft)",
    to: "/growth-consulting",
  },
  {
    icon: Compass,
    title: "Entrepreneurship Consulting",
    desc: "Help service-business founders validate an offer, select a focused local acquisition strategy and build repeatable delivery before expanding.",
    color: "var(--brand-orange)",
    soft: "var(--brand-orange-soft)",
    to: "/entrepreneurship-consulting",
  },
];

const clients = [
  {
    name: "Radiance Aesthetics Group",
    sector: "Aesthetic healthcare — Texas",
    body: "AI voice and messaging intake to support appointment requests across a multi-location clinic group.",
    color: "var(--brand-orange)",
  },
  {
    name: "Eco Packaging America",
    sector: "E-commerce — United States",
    body: "Digital customer acquisition support for a US packaging provider.",
    color: "var(--brand-blue)",
  },
  {
    name: "Sonic Accountants",
    sector: "Professional services — United States",
    body: "Online visibility and lead-generation support for an accounting services provider.",
    color: "var(--brand-green)",
  },
];

const steps = [
  {
    step: "01",
    title: "Audit",
    body: "We map your calls, forms, ad channels and appointment process to identify where qualified leads are lost.",
  },
  {
    step: "02",
    title: "Scope",
    body: "We agree on booking and response goals, implementation scope and the measures that will show progress.",
  },
  {
    step: "03",
    title: "Build",
    body: "We connect campaign tracking, AI intake and team workflows, then test them against real customer scenarios.",
  },
  {
    step: "04",
    title: "Handover",
    body: "Your staff receive training, documented response workflows and baseline reporting for ongoing optimization.",
  },
];

const faqs = [
  {
    q: "Do you work with US service businesses remotely?",
    a: "Yes. We support US businesses remotely, schedule working sessions across time zones and keep project decisions and deliverables documented.",
  },
  {
    q: "Can AI answer calls and help book appointments?",
    a: "We can design voice and messaging workflows to answer common questions, collect inquiry details and support booking requests, with clear escalation to your staff when needed.",
  },
  {
    q: "Can you support clinics and service companies with multiple locations?",
    a: "Yes. We can standardize inquiry handling and follow-up while keeping location-specific schedules, services and routing rules clear.",
  },
  {
    q: "How do you measure performance marketing?",
    a: "We connect available campaign and intake data, then track outcomes such as qualified calls, consultation requests and bookings rather than clicks alone.",
  },
  {
    q: "How long does it take to launch an automation system?",
    a: "Timelines depend on your phone, scheduling and CRM tools and the project scope. We review those dependencies and share a delivery plan before implementation.",
  },
];

/* ---------------------------------------------------------------- page */

function UnitedStatesPage() {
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
                  United States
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
                  <span style={{ fontWeight: 800 }}>AI Automation</span>{" "}
                  <span style={{ fontWeight: 300 }}>and</span>{" "}
                  <span style={{ fontWeight: 800, color: "var(--brand-red)" }}>
                    Performance Marketing
                  </span>{" "}
                  <span style={{ fontWeight: 300 }}>for</span>{" "}
                  <span style={{ fontWeight: 800 }}>US Service Businesses</span>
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
                  Help your US service business answer leads faster, attract more qualified
                  customers and turn marketing into a dependable source of calls and bookings.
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
              Building stronger lead and booking systems for US service businesses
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
            eyebrow="Challenges facing US service businesses"
            title={
              <>
                Customers expect a quick answer.
                <br />
                Disconnected systems lose the booking.
              </>
            }
            intro="From missed calls to unclear campaign results, service companies need connected marketing and intake systems to turn demand into booked work."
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
              eyebrow="What we build for US service companies"
              title={
                <>
                  Faster lead response.
                  <br />
                  More measurable bookings.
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
              eyebrow="Selected US projects"
              title="Businesses improving their customer journeys"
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
            title="A clear path from first inquiry to booked service"
            intro="We map your lead journey, identify the response gaps and build around the outcomes your team needs."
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
          <SectionHeader eyebrow="FAQ" title="Questions US service businesses ask us" />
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
                US service-business enquiries
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-display text-4xl md:text-6xl mt-6 text-balance">
                Turn more inquiries into booked work.
                <br />
                Build a faster response system.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed">
                We review your lead response, marketing performance and appointment journey, then
                outline practical ways to help your US service business capture more opportunities.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/book-a-call" className="btn-accent w-full sm:w-auto justify-center">
                  Book a service growth audit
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
        Viewing the US site —{" "}
        <Link to="/" search={{ region: "global" }} className="underline-grow">
          switch to the Global site
        </Link>
      </div>
    </PageLayout>
  );
}
