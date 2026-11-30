import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Award,
} from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageBanner from "@/components/PageBanner";
import bannerAbout from "@/assets/banner-about.jpg";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { teamMembers } from "@/data/team";
import { buildSeoHead } from "@/seo/metadata";

export const Route = createFileRoute("/about")({
  head: () =>
    buildSeoHead({
      title: "Meet the Team | The Vertex Technologies",
      description:
        "Meet the leadership and engineering team behind The Vertex Technologies — the architects building custom AI agents, automation workflows, and predictable revenue engines.",
      url: "https://www.thevertextechnologies.com/about",
    }),
  component: MeetTheTeamPage,
});

// Diagonal brand-colored "shards" — sharp angled parallelogram/arrow streaks
// like the reference. Base surface stays theme-aware (white in light mode,
// near-black in dark mode); only these shards carry the Vertex brand colors.
type Shard = { w: string; c: string; h: string; o: number; clip: string };

// Parallelogram (slanted ends) and arrow (pointed end) clip-paths.
const PARA = "polygon(8% 0, 100% 0, 92% 100%, 0 100%)";
const ARROW = "polygon(0 0, 86% 0, 100% 50%, 86% 100%, 0 100%)";

const topShards: Shard[] = [
  { w: "60vw", c: "var(--brand-blue)", h: "h-2 md:h-3", o: 0.5, clip: PARA },
  { w: "42vw", c: "var(--brand-red)", h: "h-2 md:h-2.5", o: 0.45, clip: ARROW },
  { w: "52vw", c: "var(--brand-orange)", h: "h-2 md:h-3", o: 0.42, clip: PARA },
  { w: "28vw", c: "var(--brand-green)", h: "h-1.5 md:h-2", o: 0.4, clip: ARROW },
  { w: "46vw", c: "var(--brand-blue)", h: "h-1.5 md:h-2", o: 0.28, clip: PARA },
  { w: "20vw", c: "var(--brand-red)", h: "h-1.5 md:h-2", o: 0.35, clip: ARROW },
  { w: "36vw", c: "var(--brand-orange)", h: "h-1.5 md:h-2", o: 0.25, clip: PARA },
];

const bottomShards: Shard[] = [
  { w: "58vw", c: "var(--brand-orange)", h: "h-2 md:h-3", o: 0.5, clip: PARA },
  { w: "40vw", c: "var(--brand-blue)", h: "h-2 md:h-2.5", o: 0.45, clip: ARROW },
  { w: "50vw", c: "var(--brand-red)", h: "h-2 md:h-3", o: 0.42, clip: PARA },
  { w: "26vw", c: "var(--brand-green)", h: "h-1.5 md:h-2", o: 0.4, clip: ARROW },
  { w: "44vw", c: "var(--brand-orange)", h: "h-1.5 md:h-2", o: 0.28, clip: PARA },
  { w: "20vw", c: "var(--brand-blue)", h: "h-1.5 md:h-2", o: 0.35, clip: ARROW },
  { w: "34vw", c: "var(--brand-red)", h: "h-1.5 md:h-2", o: 0.25, clip: PARA },
];

function TeamShards() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top-left cluster */}
      <div className="absolute left-[-10%] top-[-8%] flex origin-top-left rotate-[-32deg] flex-col gap-2.5 md:gap-3.5">
        {topShards.map((s, i) => (
          <span
            key={i}
            className={`block ${s.h}`}
            style={{ width: s.w, background: s.c, opacity: s.o, clipPath: s.clip }}
          />
        ))}
      </div>

      {/* Bottom-right cluster (arrows point back toward the corner) */}
      <div className="absolute bottom-[-8%] right-[-10%] flex origin-bottom-right rotate-[-32deg] flex-col items-end gap-2.5 md:gap-3.5">
        {bottomShards.map((s, i) => (
          <span
            key={i}
            className={`block ${s.h}`}
            style={{
              width: s.w,
              background: s.c,
              opacity: s.o,
              clipPath: s.clip,
              transform: "scaleX(-1)",
            }}
          />
        ))}
      </div>

      {/* Soft fade so shards blend into the base and keep content readable */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_45%,var(--background)_38%,transparent_100%)]" />
    </div>
  );
}

// Pointy-top hexagon clip — used only by the small floating background hexes.
const HEX = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

// Small decorative hexagons that gently float in the background.
type FloatHex = {
  top: string;
  left: string;
  size: number;
  c: string;
  fill: boolean;
  o: number;
  dur: number;
  delay: number;
};

const floatHexes: FloatHex[] = [
  { top: "8%", left: "6%", size: 46, c: "var(--brand-blue)", fill: false, o: 0.5, dur: 7, delay: 0 },
  { top: "18%", left: "88%", size: 34, c: "var(--brand-red)", fill: true, o: 0.28, dur: 8, delay: 0.6 },
  { top: "62%", left: "4%", size: 30, c: "var(--brand-orange)", fill: true, o: 0.25, dur: 9, delay: 0.3 },
  { top: "72%", left: "92%", size: 52, c: "var(--brand-green)", fill: false, o: 0.5, dur: 7.5, delay: 1 },
  { top: "40%", left: "14%", size: 22, c: "var(--brand-red)", fill: false, o: 0.45, dur: 6.5, delay: 0.9 },
  { top: "34%", left: "82%", size: 26, c: "var(--brand-orange)", fill: false, o: 0.45, dur: 8.5, delay: 0.2 },
  { top: "86%", left: "20%", size: 34, c: "var(--brand-blue)", fill: true, o: 0.22, dur: 9.5, delay: 1.3 },
  { top: "6%", left: "48%", size: 24, c: "var(--brand-green)", fill: false, o: 0.4, dur: 7, delay: 0.5 },
  { top: "90%", left: "66%", size: 28, c: "var(--brand-red)", fill: false, o: 0.4, dur: 8, delay: 0.4 },
  { top: "52%", left: "94%", size: 20, c: "var(--brand-blue)", fill: true, o: 0.25, dur: 6, delay: 1.1 },
];

function FloatingHexes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {floatHexes.map((h, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: h.top, left: h.left, width: h.size, height: h.size * (4 / 3) }}
          animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
          transition={{
            duration: h.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: h.delay,
          }}
        >
          <div className="relative h-full w-full">
            <div
              className="absolute inset-0"
              style={{ clipPath: HEX, background: h.c, opacity: h.o }}
            />
            {!h.fill && (
              <div
                className="absolute inset-[3px]"
                style={{ clipPath: HEX, background: "var(--background)" }}
              />
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function MeetTheTeamPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About The Vertex Technologies",
    description:
      "The Vertex Technologies is an AI automation and growth engineering agency headquartered in Lahore, Pakistan, building custom AI agents, automated workflow pipelines, and predictable revenue systems.",
    publisher: {
      "@type": "Organization",
      name: "The Vertex Technologies",
      url: "https://www.thevertextechnologies.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "DHA Phase 8",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      telephone: "+923211456419",
      email: "thevertextechnologies@gmail.com",
    },
    mainEntity: teamMembers.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      description: m.bio,
      sameAs: m.linkedin && m.linkedin !== "#" ? [m.linkedin] : undefined,
    })),
  };

  return (
    <PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageBanner
        eyebrow="Meet the Team"
        title="The engineers and strategists scaling your revenue."
        intro="The Vertex Technologies combines battle-tested growth marketing with bespoke autonomous AI agents. Meet the leadership team engineering high-conversion, always-on business systems."
        image={bannerAbout}
        dark={false}
      />

      {/* TEAM SECTION */}
      <section className="relative overflow-hidden bg-background text-foreground">
        <TeamShards />
        <FloatingHexes />

        <div className="container-x relative py-20 md:py-28">
          <SectionHeader
            align="center"
            eyebrow="Leadership & Engineering"
            title="Built by practitioners with 9+ years of execution."
            intro="We don't sell theoretical AI. Our leadership architects and deploys verified production pipelines across aesthetics clinics, real estate, packaging, and high-growth services."
          />

          {/* Team member cards — glass, portrait photo, brand accent, LinkedIn, bio */}
          <Stagger className="mx-auto mt-14 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((m) => (
              <StaggerItem
                key={m.name}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card/60 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="absolute inset-x-0 top-0 z-10 h-1.5" style={{ background: m.accent }} />
                
                <div className="relative aspect-[3/4] overflow-hidden">
                  {m.image ? (
                    <img
                      src={m.image}
                      alt={`${m.name} - ${m.role}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted text-4xl font-bold text-muted-foreground">
                      {m.initials}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {m.linkedin && m.linkedin !== "#" && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on LinkedIn`}
                      style={{ ["--glow" as string]: m.accent }}
                      className="absolute right-3 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-90 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-[var(--glow)] hover:text-white hover:shadow-[0_0_18px_4px_var(--glow)]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight text-foreground whitespace-nowrap">
                      {m.name}
                    </h3>
                    <div className="mt-1.5 flex items-center justify-between gap-2 flex-wrap">
                      <p
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: m.accent }}
                      >
                        {m.role}
                      </p>
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                        style={{ background: m.accent }}
                      >
                        {m.experience}
                      </span>
                    </div>
                  </div>
                  
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground flex-1">
                    {m.bio}
                  </p>

                  <div className="mt-5 border-t border-border/60 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Core Focus</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-foreground/85"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <div className="mt-16 flex justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold text-white transition-all hover:-translate-y-0.5"
                style={{
                  background: "var(--brand-red)",
                  boxShadow: "0 14px 32px -12px rgba(218,72,56,0.55)",
                }}
              >
                Schedule an architecture audit <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR STORY & ENGINEERING PHILOSOPHY */}
      <section className="border-t border-border bg-[var(--surface)] py-20 md:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              align="center"
              eyebrow="Our Story & Philosophy"
              title="Why we combine AI automation with revenue systems."
              intro="Most agencies fall into two broken camps: marketers who don't understand code, and developers who don't understand sales."
            />

            <div className="mt-12 space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
              <p>
                The Vertex Technologies was founded on a simple observation: ambitious businesses spend enormous budgets driving leads through marketing campaigns, only to lose over 40% of their prospective buyers to slow response times, disjointed follow-up spreadsheets, and overwhelmed staff.
              </p>
              <p>
                We bridge that gap by engineering closed-loop revenue architectures. We design, build, and deploy custom autonomous AI agents across voice telephony, WhatsApp, and CRM webhooks that respond in under 60 seconds, triage qualified leads, answer complex clinical or product questions, and write clean data straight into your core software.
              </p>
              <p>
                From deploying 72-hour automated WhatsApp booking systems for clinics in Lahore to architecting multi-location voice receptionists for med spas in Austin, Texas, and running digital acquisition for US packaging manufacturers, our mission is unwavering: eliminate operational drag and engineer companies into high-margin, scalable revenue engines.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <ShieldCheck className="h-8 w-8 text-[var(--brand-red)]" />
                <h4 className="mt-4 font-display text-lg font-bold text-foreground">Zero Vanity Metrics</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  We measure success in bookings confirmed, hours restored to staff, and incremental revenue generated.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <Building2 className="h-8 w-8 text-[var(--brand-blue)]" />
                <h4 className="mt-4 font-display text-lg font-bold text-foreground">Tested Deployments</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every AI agent undergoes rigorous sandbox testing, edge-case guardrails, and human-in-the-loop escalation rules.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <Award className="h-8 w-8 text-[var(--brand-green)]" />
                <h4 className="mt-4 font-display text-lg font-bold text-foreground">Client Ownership</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  You retain complete ownership of your data, CRM integrations, and automations. No proprietary vendor lock-in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEADQUARTERS & VERIFIED CONTACT DETAILS */}
      <section className="border-t border-border bg-background py-20 md:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card/80 p-8 md:p-12 shadow-lg backdrop-blur-md">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <span className="pill mb-4 inline-block">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-green)]" />
                  Headquarters & Verified Entity
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                  The Vertex Technologies
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-md">
                  Operating globally from our technology headquarters in Lahore, serving North American, European, and regional enterprise clients.
                </p>
              </div>

              <div className="space-y-4 border-t border-border/80 pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[var(--brand-red)]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Office Address</p>
                    <p className="text-sm font-medium text-foreground">DHA Phase 8, Lahore, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[var(--brand-blue)]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Direct Business Phone</p>
                    <a href="tel:+923211456419" className="text-sm font-medium text-foreground hover:text-[var(--brand-blue)] transition-colors">
                      +92 321 1456419 (0321 1456419)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[var(--brand-orange)]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Official Inquiries</p>
                    <a href="mailto:thevertextechnologies@gmail.com" className="text-sm font-medium text-foreground hover:text-[var(--brand-orange)] transition-colors">
                      thevertextechnologies@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[var(--brand-green)]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Operating Hours</p>
                    <p className="text-sm font-medium text-foreground">
                      Mon – Sat: 9:00 AM – 6:00 PM PKT <span className="text-xs text-muted-foreground block">(AI Agent Systems Run 24/7/365)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK / VALUES */}
      <section className="bg-[var(--surface)] py-20">
        <div className="container-x">
          <SectionHeader
            align="center"
            eyebrow="How we work"
            title="What brings the team together."
          />
          <Stagger className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "ROI‑focused execution", c: "var(--brand-red)", d: "Every system we deploy must directly defend margin or drive measurable revenue." },
              { t: "Automation‑first mindset", c: "var(--brand-blue)", d: "Never do manually what an orchestrated AI agent can complete in seconds with zero errors." },
              { t: "Client‑centric partnerships", c: "var(--brand-orange)", d: "We treat your business as our own — transparent reporting, clear timelines, honest feasibility." },
              { t: "Systems that scale", c: "var(--brand-green)", d: "Architectures built to handle 10x lead volume without increasing operational chaos." },
            ].map((v) => (
              <StaggerItem
                key={v.t}
                className="rounded-2xl border border-border bg-card/60 p-6 shadow-[0_20px_40px_-32px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform hover:-translate-y-1"
              >
                <div className="h-2 w-12 rounded-full" style={{ background: v.c }} />
                <p className="mt-4 font-display text-lg font-bold leading-tight">{v.t}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{v.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection title="Build a future‑ready business powered by AI and automation." />
    </PageLayout>
  );
}
