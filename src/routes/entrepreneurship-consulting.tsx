import { createFileRoute } from "@tanstack/react-router";
import { Compass, Lightbulb, Rocket, Users, CheckCircle2, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageBanner from "@/components/PageBanner";
import bannerGrowth from "@/assets/banner-growth.jpg";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { buildSeoHead } from "@/seo/metadata";

export const Route = createFileRoute("/entrepreneurship-consulting")({
  head: () =>
    buildSeoHead({
      title: "Entrepreneurship Consulting & Startup Advisory | The Vertex Technologies",
      description:
        "Strategic entrepreneurship consulting for founders and startups — business model validation, launch frameworks, founder productivity, and go-to-market execution.",
      url: "https://www.thevertextechnologies.com/entrepreneurship-consulting",
    }),
  component: EntrepreneurshipPage,
});

const focusAreas = [
  {
    icon: Rocket,
    title: "Startup Launch Frameworks",
    body: "Validate market demand, define your minimum viable offer, and eliminate early execution guesswork.",
    color: "var(--brand-red)",
  },
  {
    icon: Lightbulb,
    title: "Business Model Validation",
    body: "Stress-test unit economics, pricing power, and customer acquisition channels before deploying capital.",
    color: "var(--brand-orange)",
  },
  {
    icon: Compass,
    title: "Founder Productivity Systems",
    body: "Streamline executive workflows and delegate operational drag so founders stay locked on high-value growth.",
    color: "var(--brand-blue)",
  },
  {
    icon: Users,
    title: "Go-to-Market & Authority Positioning",
    body: "Build a differentiated brand narrative and authority assets that convert skeptical buyers into partners.",
    color: "var(--brand-green)",
  },
];

const pillars = [
  {
    title: "De-Risking Early Decisions",
    desc: "Most startups fail not from bad technology, but from building things the market will not pay for. We validate willingness-to-pay early.",
  },
  {
    title: "Lean Automation from Day One",
    desc: "We embed low-code and AI-automated operations into your startup so you operate with the efficiency of a 10-person team.",
  },
  {
    title: "Predictable Sales Funnels",
    desc: "We engineer repeatable lead generation mechanisms and sales qualification criteria that drive early cash flow.",
  },
];

function EntrepreneurshipPage() {
  return (
    <PageLayout>
      <PageBanner
        eyebrow="Entrepreneurship Consulting"
        title="Strategic advisory for ambitious founders and early-stage ventures."
        intro="Transform viable ideas into high-margin, scalable companies. We help founders validate fast, architect sustainable unit economics, and build automated execution systems."
        image={bannerGrowth}
        dark={false}
      />

      {/* WHERE FOUNDERS STRUGGLE */}
      <section className="py-20 md:py-24">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              eyebrow="The Startup Dilemma"
              title="Where early-stage ventures stall."
              intro="Launching is easy; achieving repeatable, profitable market traction is where 90% of ventures face friction."
            />
            <Stagger className="mt-8 space-y-3">
              {[
                "Building extensive products before validating genuine customer willingness to pay",
                "Unclear value proposition in crowded, high-noise digital markets",
                "Founders trapped in low-leverage operational tasks instead of strategic sales",
                "Inconsistent cash flow and unpredictable customer acquisition channels",
                "Premature scaling without hardened unit economics and delivery systems",
              ].map((t, i) => (
                <StaggerItem
                  key={t}
                  className="flex items-start gap-3 rounded-2xl border border-border p-4 bg-card"
                >
                  <span
                    className="h-7 w-7 rounded-md flex items-center justify-center text-xs font-mono shrink-0"
                    style={{
                      background: [
                        "var(--brand-red-soft)",
                        "var(--brand-orange-soft)",
                        "var(--brand-blue-soft)",
                        "var(--brand-green-soft)",
                        "var(--brand-red-soft)",
                      ][i],
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium pt-0.5 text-foreground/90">{t}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div className="space-y-6">
            <SectionHeader
              eyebrow="Our Founder Framework"
              title="Clarity, leverage, and disciplined execution."
              intro="We don't offer generic advice. We install verified operational frameworks, pricing structures, and go-to-market pipelines."
            />
            <div className="space-y-4">
              {pillars.map((p) => (
                <div key={p.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-[var(--brand-orange)] shrink-0" />
                    <h3 className="font-display text-lg font-bold text-foreground">{p.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground pl-7.5">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOUR CORE PILLARS */}
      <section className="py-20 bg-[var(--surface)] border-t border-border">
        <div className="container-x">
          <SectionHeader
            align="center"
            eyebrow="Consulting Areas"
            title="Strategic advisory tailored for founder success."
            intro="Four specialized modules designed to take you from initial validation to sustainable, automated operations."
          />
          <Stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((f) => (
              <StaggerItem key={f.title} className="card-tile p-7 bg-card h-full flex flex-col justify-between">
                <div>
                  <f.icon className="h-7 w-7" style={{ color: f.color }} />
                  <h3 className="mt-4 font-display font-bold text-xl leading-tight text-foreground">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60">
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: f.color }}>
                    Phase Module
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* WHY PARTNER */}
      <section className="py-20 border-t border-border bg-background">
        <div className="container-x">
          <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card/70 p-8 md:p-12 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="h-7 w-7 text-[var(--brand-green)]" />
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Built by founders who build and deploy systems.
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              At The Vertex Technologies, our advisory is grounded in daily technical implementation. When we advise you on go-to-market, pricing, and automation, we leverage 9+ years of running high-performance marketing campaigns and engineering production AI agents across multi-million dollar client operations.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Ready to scale your venture?"
        title="Schedule a strategic founder consultation."
        body="Let's analyze your current business model, identify high-leverage growth bottlenecks, and map an execution roadmap."
      />
    </PageLayout>
  );
}
