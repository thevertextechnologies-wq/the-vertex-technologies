import { createFileRoute, Link } from "@tanstack/react-router";
import {
    ArrowRight,
    BadgeCheck,
    Building2,
    CalendarClock,
    FileCheck2,
    MessageSquare,
    Percent,
    Share2,
    ShieldAlert,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageBanner from "@/components/PageBanner";
import bannerCrm from "@/assets/banner-services.jpg";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { buildSeoHead } from "@/seo/metadata";

export const Route = createFileRoute("/real-estate-crm-dubai")({
    head: () =>
        buildSeoHead({
            title: "Real Estate CRM for Dubai Brokerages | The Vertex Technologies",
            description:
                "CRM integration for Dubai brokerages — Property Finder, Bayut and Dubizzle feeds, Trakheesi permit control, WhatsApp logging and off-plan payment plans.",
            url: "https://www.thevertextechnologies.com/real-estate-crm-dubai",
        }),
    component: RealEstateCrmDubaiPage,
});

type Requirement = {
    icon: LucideIcon;
    title: string;
    body: string;
};

const requirements: Requirement[] = [
    {
        icon: FileCheck2,
        title: "Trakheesi permit control",
        body: "Every property advertisement in Dubai needs a valid Land Department permit. The number belongs on the listing record with an expiry warning, and publishing should be blocked without it.",
    },
    {
        icon: Share2,
        title: "Two-way portal sync",
        body: "Property Finder, Bayut, Dubizzle and Houza. Listings push out, enquiries come back in. Most Dubai leads arrive here, not through your own website.",
    },
    {
        icon: BadgeCheck,
        title: "DLD and RERA paperwork",
        body: "Form F, MoU, Ejari for tenancy, Oqood for off-plan, the 4% transfer fee, and BRN and ORN numbers carried onto documents.",
    },
    {
        icon: CalendarClock,
        title: "Off-plan payment plans",
        body: "Payment schedules, post-handover plans and escrow milestones modelled as data, not stored as notes on a deal.",
    },
    {
        icon: MessageSquare,
        title: "WhatsApp on the record",
        body: "If the CRM does not capture the conversation, the brokerage has no record of the deal and no continuity when an agent leaves.",
    },
    {
        icon: Percent,
        title: "Your commission structure",
        body: "Splits differ between every brokerage. A structure the system cannot express is the most common reason a CRM gets abandoned in month three.",
    },
];

const problems = [
    {
        title: "Three portals, three inboxes",
        body: "Enquiries land in Property Finder, Bayut and Dubizzle separately. Nobody can say which portal produced which deal, so spend is allocated on instinct.",
    },
    {
        title: "Permits in a spreadsheet",
        body: "Trakheesi numbers and expiry dates live outside the listing record, so an expired permit gets found by the portal before it gets found by you.",
    },
    {
        title: "The deal is on WhatsApp",
        body: "Every real conversation happens on an agent's phone. When the agent leaves, the client relationship leaves with them.",
    },
];

type Tier = {
    tag: string;
    title: string;
    body: string;
    price: string;
    featured?: boolean;
};

const tiers: Tier[] = [
    {
        tag: "Most common",
        title: "Connect what you have",
        body: "Portal feeds, Trakheesi fields, WhatsApp logging and reporting wired into the CRM you already pay for.",
        price: "From [YOUR PRICE] AED",
        featured: true,
    },
    {
        tag: "Add-on",
        title: "Automation layer",
        body: "Instant first response on portal enquiries, qualification, routing to the right agent, and follow-up that does not depend on memory.",
        price: "From [YOUR PRICE] AED",
    },
    {
        tag: "When nothing fits",
        title: "Custom build",
        body: "A system built around your workflow. Longest route, highest cost, and the right answer for a minority of brokerages.",
        price: "Quoted per project",
    },
];

const process = [
    { step: "01", title: "Audit", body: "30 minutes. We map where enquiries arrive, where they stop, and what your CRM is not connected to." },
    { step: "02", title: "Scope", body: "A written scope with a fixed price and a date. If connecting what you have is enough, we say so." },
    { step: "03", title: "Build", body: "Portal feeds, permit fields, WhatsApp logging and routing, tested against your real listings." },
    { step: "04", title: "Handover", body: "Your team trained on it, with baseline numbers recorded so the change is measurable." },
];

const faqs = [
    {
        q: "Which CRMs do you work with?",
        a: "The platforms Dubai brokerages already run, plus the general CRMs that need configuring for this market. We will tell you in the audit whether yours can do the job or whether moving is cheaper than fixing.",
    },
    {
        q: "Do you integrate Property Finder and Bayut directly?",
        a: "Yes, in both directions where the platform and your portal agreements allow it. Listings out, enquiries in, with the source recorded against the lead.",
    },
    {
        q: "Who is responsible for the Trakheesi permit?",
        a: "You are. We build the controls that hold the permit against the listing, warn before expiry and block publication without one. Obtaining and renewing permits stays with your brokerage.",
    },
    {
        q: "Where are you based?",
        a: "[YOUR AGREED LINE — for example: Lahore-based, serving Dubai clients, with representation in the UAE.]",
    },
    {
        q: "How long does it take?",
        a: "Connecting an existing CRM is typically [YOUR RANGE] weeks. A custom build is longer, and we will not quote one without the audit first.",
    },
];

function RealEstateCrmDubaiPage() {
    return (
        <PageLayout>
            <PageBanner
                eyebrow="Dubai and the UAE"
                title="Real Estate CRM for Dubai Brokerages"
                intro="We connect the systems a Dubai brokerage already runs on — Property Finder, Bayut, Dubizzle, Trakheesi permits and WhatsApp — into one pipeline your managers can actually see."
                image={bannerCrm}
            />

            {/* Positioning */}
            <section className="py-20 md:py-28">
                <div className="container-x">
                    <SectionHeader
                        eyebrow="The honest version"
                        title="Most brokerages do not need a new CRM"
                        intro="They need the one they already pay for to be connected properly, and an automation layer on top of it. That is cheaper, faster, and it is where we start."
                    />
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link to="/contact" className="btn-accent">
                            Book a 30-minute CRM audit
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link to="/case-studies" className="btn-outline">
                            See delivered work
                        </Link>
                    </div>
                </div>
            </section>

            {/* Problems */}
            <section className="py-20 md:py-28 bg-[var(--surface)]">
                <div className="container-x">
                    <SectionHeader
                        eyebrow="What we find"
                        title="If any of this sounds familiar, it is a connection problem"
                        intro="Not a CRM problem. These are the three we find in almost every brokerage audit."
                    />
                    <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
                        {problems.map((p) => (
                            <StaggerItem key={p.title}>
                                <div className="card-tile bg-card h-full p-8">
                                    <h3 className="text-xl font-bold">{p.title}</h3>
                                    <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* Requirements */}
            <section className="py-20 md:py-28">
                <div className="container-x">
                    <SectionHeader
                        eyebrow="Dubai specifics"
                        title="What a CRM has to do here that a generic CRM does not"
                        intro="A platform that cannot do the first two is not a Dubai CRM, whatever its brochure says."
                    />
                    <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {requirements.map((r) => {
                            const Icon = r.icon;
                            return (
                                <StaggerItem key={r.title}>
                                    <div className="card-tile bg-card h-full p-8">
                                        <Icon className="h-6 w-6" style={{ color: "var(--brand-orange)" }} />
                                        <h3 className="mt-5 text-lg font-bold">{r.title}</h3>
                                        <p className="mt-3 text-muted-foreground leading-relaxed">{r.body}</p>
                                    </div>
                                </StaggerItem>
                            );
                        })}
                    </Stagger>
                </div>
            </section>

            {/* Tiers */}
            <section className="py-20 md:py-28 bg-[var(--surface)]">
                <div className="container-x">
                    <SectionHeader
                        eyebrow="How we work"
                        title="Three ways in, in the order most brokerages need them"
                        intro="We will tell you which one you need in the audit, and it is usually the first."
                    />
                    <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
                        {tiers.map((t) => (
                            <StaggerItem key={t.title}>
                                <div
                                    className="card-tile bg-card h-full p-8"
                                    style={
                                        t.featured
                                            ? { borderColor: "var(--brand-orange)", borderWidth: 2 }
                                            : undefined
                                    }
                                >
                                    <span className="pill">{t.tag}</span>
                                    <h3 className="mt-5 text-2xl font-bold">{t.title}</h3>
                                    <p className="mt-3 text-muted-foreground leading-relaxed">{t.body}</p>
                                    <p className="mt-6 font-bold" style={{ color: "var(--brand-orange)" }}>
                                        {t.price}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* Boundary */}
            <section className="py-20 md:py-28">
                <div className="container-x">
                    <Reveal>
                        <div
                            className="card-tile bg-card p-8 md:p-10"
                            style={{ borderLeftColor: "var(--brand-orange)", borderLeftWidth: 4 }}
                        >
                            <ShieldAlert className="h-6 w-6" style={{ color: "var(--brand-orange)" }} />
                            <h2 className="mt-5 text-2xl font-bold">What we do not do</h2>
                            <p className="mt-4 text-muted-foreground leading-relaxed">
                                We do not give regulatory or legal advice on DLD and RERA requirements.
                            </p>
                            <p className="mt-3 text-muted-foreground leading-relaxed">
                                Responsibility for holding valid Trakheesi permits stays with your brokerage.
                                We build the system that stops an expired one going live — we do not obtain
                                them for you.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 md:py-28 bg-[var(--surface)]">
                <div className="container-x">
                    <SectionHeader eyebrow="Process" title="How an engagement runs" />
                    <Stagger className="mt-12 grid gap-8 md:grid-cols-4">
                        {process.map((p) => (
                            <StaggerItem key={p.step}>
                                <div>
                                    <span className="text-sm font-bold" style={{ color: "var(--brand-orange)" }}>
                                        {p.step}
                                    </span>
                                    <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                                    <p className="mt-2 text-muted-foreground leading-relaxed">{p.body}</p>
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 md:py-28">
                <div className="container-x">
                    <SectionHeader eyebrow="FAQ" title="Questions brokerages ask us" />
                    <div className="mt-12 max-w-3xl space-y-8">
                        {faqs.map((f) => (
                            <Reveal key={f.q}>
                                <div className="border-b border-[var(--border)] pb-6">
                                    <h3 className="text-lg font-bold">{f.q}</h3>
                                    <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                eyebrow="Dubai brokerages"
                title="Book a 30-minute CRM audit"
                body="We map your enquiry flow and tell you what is broken. No charge, no obligation, and if you do not need us we will say that too."
            />
        </PageLayout>
    );
}