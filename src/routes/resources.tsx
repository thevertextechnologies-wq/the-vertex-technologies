import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Wrench, CheckCircle2 } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildSeoHead } from "@/seo/metadata";

export const Route = createFileRoute("/resources")({
  head: () =>
    buildSeoHead({
      title: "AI & Automation Playbooks | The Vertex Technologies",
      description:
        "Practical, expert-authored playbooks, guides and research from The Vertex Technologies to help you put AI, automation and growth systems to work.",
      url: "https://www.thevertextechnologies.com/resources",
    }),
  component: ResourcesPage,
});

const guides = [
  {
    tag: "AI for Business",
    color: "var(--brand-red)",
    title: "How intelligent automation streamlines operations",
    body: "A comprehensive framework for identifying manual bottlenecks, selecting between chatbots vs. autonomous agents, and orchestrating CRM pipelines.",
    readTime: "15 min read · Implementation Framework",
    takeaways: [
      "The 5-step triage matrix to uncover where staff hours are wasted on repetitive chats",
      "API vs. Webhook integration architectures for HubSpot, GoHighLevel, and custom CRMs",
      "Human-in-the-loop escalation guardrails that prevent LLM hallucinations",
    ],
  },
  {
    tag: "Digital Marketing",
    color: "var(--brand-blue)",
    title: "Step-by-step frameworks for B2B conversion",
    body: "Actionable playbooks covering high-intent organic search capture, paid attribution modeling, and automated multi-touch email/WhatsApp lead nurture.",
    readTime: "12 min read · Conversion Playbook",
    takeaways: [
      "How to target high-CPC commercial queries that convert without wasting ad spend",
      "Attribution mapping that connects first click directly to closed CRM revenue",
      "Speed-to-lead nurturing: reducing prospect reply delays from hours to seconds",
    ],
  },
  {
    tag: "Startup Playbooks",
    color: "var(--brand-orange)",
    title: "Proven approaches for launching and scaling",
    body: "Systematic validation methodologies for early-stage and bootstrapped founders to stress-test unit economics and achieve market resonance quickly.",
    readTime: "18 min read · Founder Architecture",
    takeaways: [
      "MVP scoping blueprints to ship functional workflows in days rather than months",
      "Customer discovery interview templates that reveal true willingness to pay",
      "Founder productivity SOPs that protect executive time for strategic selling",
    ],
  },
  {
    tag: "Growth Case Studies",
    color: "var(--brand-green)",
    title: "Real-world results and telemetry across industries",
    body: "A behind-the-scenes teardown of our live client deployments across aesthetics clinics, real estate, packaging manufacturing, and tourism.",
    readTime: "20 min read · Field Telemetry",
    takeaways: [
      "72-hour clinic deployment logs: technical hurdles, webhook setups, and ROI math",
      "US custom packaging B2B funnel teardown with 185% inquiry acceleration",
      "Baseline vs. deployed metrics across multi-channel voice and messaging systems",
    ],
  },
];

const tools = [
  {
    title: "AI Readiness Assessment",
    body: "Evaluate your organization's readiness to implement AI-powered systems.",
    color: "var(--brand-red)",
  },
  {
    title: "ROI Calculators",
    body: "Measure potential returns from marketing, AI and growth strategies.",
    color: "var(--brand-blue)",
  },
  {
    title: "Workflow Templates",
    body: "Pre-built systems for productivity, automation and marketing processes.",
    color: "var(--brand-orange)",
  },
  {
    title: "Campaign Planners",
    body: "Structured templates to manage content calendars and lead funnels.",
    color: "var(--brand-green)",
  },
];

function ResourcesPage() {
  return (
    <PageLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-60" aria-hidden />
        <div className="container-x relative pt-16 md:pt-24 pb-20">
          <Reveal>
            <Breadcrumbs tone="dark" className="mb-5" />
          </Reveal>
          <Reveal>
            <span className="pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-blue)]" />
              Resources
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-display text-[clamp(2.6rem,7vw,5.6rem)] mt-5 max-w-5xl text-balance">
              Expert insights, tools and guides for business growth.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-3xl">
              Actionable strategies and practical insights for founders, entrepreneurs
              and marketing leaders ready to leverage AI, automation and digital
              marketing for sustainable growth.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeader eyebrow="Featured guides & playbooks" title="Frameworks built from real engagements." intro="" />
          <Stagger className="mt-12 grid md:grid-cols-2 gap-5">
            {guides.map((g) => (
              <StaggerItem key={g.title}>
                <Link to="/contact" className="block card-tile p-7 md:p-8 bg-card group h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4" style={{ color: g.color }} />
                        <span className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: g.color }}>
                          {g.tag}
                        </span>
                      </div>
                      <span className="text-[11px] text-muted-foreground font-medium">{g.readTime}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold leading-snug">{g.title}</h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed text-sm md:text-base">{g.body}</p>

                    <div className="mt-5 border-t border-border/70 pt-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-foreground/80">Key Indexable Takeaways:</p>
                      <ul className="mt-3 space-y-2">
                        {g.takeaways.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: g.color }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-4 border-t border-border/50">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground group-hover:text-[var(--brand-red)] transition-colors">
                      Request Full Playbook & Framework <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 bg-[var(--surface)]">
        <div className="container-x">
          <SectionHeader eyebrow="Tools & templates" title="Use what we use to build growth systems." />
          <Stagger className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tools.map((t) => (
              <StaggerItem key={t.title} className="card-tile p-6 bg-card h-full">
                <Wrench className="h-5 w-5" style={{ color: t.color }} />
                <p className="mt-4 font-display text-lg font-bold leading-tight">{t.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection
        eyebrow="Why use Vertex resources"
        title="Practical strategies that drive measurable growth."
        body="Built to support data-driven decisions and reduce trial-and-error with proven frameworks and expert guidance."
      />
    </PageLayout>
  );
}