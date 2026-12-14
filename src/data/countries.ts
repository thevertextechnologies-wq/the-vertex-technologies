export type CountryCode = "ae" | "ca" | "us";

export type CountryProblem = {
  title: string;
  body: string;
};

export type CountryServiceCard = {
  title: string;
  desc: string;
  to: string;
};

export type CountryProofItem = {
  client: string;
  industry: string;
  summary: string;
};

export type CountryFaq = {
  q: string;
  a: string;
};

export type CountryHubData = {
  code: CountryCode;
  path: `/${CountryCode}`;
  name: string;
  hreflang: string;
  areaServed: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroBody: string;
  trustPoints: string[];
  problemHeading: string;
  problemIntro: string;
  problems: CountryProblem[];
  servicesHeading: string;
  servicesIntro: string;
  services: CountryServiceCard[];
  proofHeading: string;
  proofItems: CountryProofItem[];
  faqHeading: string;
  faqs: CountryFaq[];
  ctaHeading: string;
  ctaBody: string;
};

export type CountryServicePageData = {
  code: CountryCode;
  serviceSlug: "ai-solutions" | "marketing-systems" | "growth-consulting" | "entrepreneurship-consulting";
  path: `/${CountryCode}/${string}`;
  hubPath: `/${CountryCode}`;
  hubLabel: string;
  hreflang: string;
  areaServed: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroIntro: string;
  problemHeading: string;
  problemIntro: string;
  problems: CountryProblem[];
  solutionHeading: string;
  solutionIntro: string;
  deliverables: { title: string; body: string }[];
  boundariesHeading: string;
  boundaries: string[];
  faqs: CountryFaq[];
  ctaTitle: string;
  ctaBody: string;
};

export const countryHubs: Record<CountryCode, CountryHubData> = {
  ae: {
    code: "ae",
    path: "/ae",
    name: "United Arab Emirates",
    hreflang: "en-ae",
    areaServed: "AE",
    metaTitle: "AI Automation & Growth Systems in Dubai, UAE | The Vertex Technologies",
    metaDescription:
      "AI automation, real estate CRM integration, performance marketing and growth consulting for Dubai and UAE businesses.",
    eyebrow: "United Arab Emirates",
    h1: "AI Automation and Growth Systems for Dubai & UAE Businesses",
    heroBody:
      "In the UAE, buyers enquire across WhatsApp, Property Finder, Bayut, and Dubizzle at all hours. Most companies lose deals in the gap between an enquiry arriving and a team member responding. We connect your portals, automate first response, and build attribution that reaches closed revenue.",
    trustPoints: [
      "Dubai clients across real estate, tourism and investment advisory",
      "Lahore-based team coordinating one hour behind Gulf Standard Time",
      "Property Finder, Bayut and Dubizzle lead workflows",
      "Campaigns and customer journeys built for the UAE market",
    ],
    problemHeading: "Portals generate enquiries. Disconnected systems lose the deal.",
    problemIntro:
      "Four operational gaps appear in almost every audit we run for Dubai and UAE service businesses.",
    problems: [
      {
        title: "Leads scattered across Property Finder, Bayut and Dubizzle",
        body: "Each portal creates another inbox and another partial view of the pipeline. Without connected lead records, teams lose context and cannot reliably compare which source produces qualified deals.",
      },
      {
        title: "Slow WhatsApp response after hours",
        body: "Prospects message in the evening or on weekends and expect an immediate answer. Waiting until the next morning means they have already spoken to three competing brokerages.",
      },
      {
        title: "No visibility from ad spend to closed commission",
        body: "Marketing reports show clicks and form fills, while sales teams work in separate spreadsheets. Nobody can prove which campaign actually produced a viewing or transaction.",
      },
      {
        title: "Manual follow-up that drops on busy days",
        body: "Agents prioritize hot leads and forget mid-funnel prospects. Automated reminders, viewing confirmations, and multi-touch check-ins recover revenue without adding headcount.",
      },
    ],
    servicesHeading: "Five connected engines for the UAE market",
    servicesIntro:
      "We build the systems you need and tell you honestly when you do not need all five.",
    services: [
      {
        title: "Real Estate CRM (Dubai)",
        desc: "Connect Property Finder, Bayut, Dubizzle and WhatsApp into one automated pipeline.",
        to: "/real-estate-crm-dubai",
      },
      {
        title: "AI Automation & Agents",
        desc: "24/7 WhatsApp and voice agents that qualify enquiries and book viewings or consultations.",
        to: "/ae/ai-solutions",
      },
      {
        title: "Performance Marketing Systems",
        desc: "Search and paid social campaigns measured against qualified pipeline, not vanity clicks.",
        to: "/ae/marketing-systems",
      },
      {
        title: "Business Growth Consulting",
        desc: "Standardize sales SOPs, SLA tracking, and reporting across teams.",
        to: "/ae/growth-consulting",
      },
      {
        title: "Entrepreneurship Consulting",
        desc: "Launch frameworks and lean automation for founders entering the UAE market.",
        to: "/ae/entrepreneurship-consulting",
      },
    ],
    proofHeading: "UAE & Regional Client Experience",
    proofItems: [
      {
        client: "La Vista",
        industry: "Real Estate · Dubai",
        summary: "CRM workflow architecture and automated portal lead routing.",
      },
      {
        client: "Elite Horizon Tourism",
        industry: "Travel & Hospitality · UAE",
        summary: "High-intent search acquisition and rapid WhatsApp inquiry capture.",
      },
      {
        client: "Citi Housing",
        industry: "Real Estate · Regional & UK",
        summary: "Multi-market lead pipeline and automated CRM distribution.",
      },
    ],
    faqHeading: "Questions from UAE teams",
    faqs: [
      {
        q: "How do you coordinate with Dubai working hours?",
        a: "Our engineering and strategy team operates one hour behind Gulf Standard Time, giving you full same-day overlap for sprints, reviews, and live support.",
      },
      {
        q: "Do you integrate directly with Property Finder, Bayut, and Dubizzle?",
        a: "Yes. We route portal leads via webhook and email parsers directly into your CRM and trigger instant WhatsApp qualification.",
      },
      {
        q: "Do we own the CRM and automation workflows?",
        a: "Yes. Everything is deployed inside your own accounts and infrastructure with zero proprietary lock-in.",
      },
    ],
    ctaHeading: "Audit your UAE lead-to-booking pipeline.",
    ctaBody:
      "Book a 30-minute call. We will map where portal or WhatsApp leads are dropping off and give you a clear implementation plan.",
  },

  ca: {
    code: "ca",
    path: "/ca",
    name: "Canada",
    hreflang: "en-ca",
    areaServed: "CA",
    metaTitle: "AI Automation & Growth Systems for Canadian Business | Vertex",
    metaDescription:
      "AI agents, CASL-compliant marketing and growth systems for Canadian service businesses — built to work across provinces, not just one city.",
    eyebrow: "Canada",
    h1: "Growth Systems for Canadian Businesses",
    heroBody:
      "Canadian businesses rarely fail for want of demand. They stall because the lead waits until Monday, because the system that works in Ontario was never set up for Alberta, and because nobody is sure which parts of the marketing are even legal to send. We build the connected version.",
    trustPoints: [
      "Serving Canadian service businesses, clinics and e-commerce brands",
      "CASL-aware by default — consent handled properly, not assumed",
      "Built to work across provinces, not tuned to one city",
      "Fixed scope and fixed price agreed before work starts",
    ],
    problemHeading: "Canadian businesses have room to grow. Disconnected systems get in the way.",
    problemIntro: "Four patterns come up in almost every audit we run here.",
    problems: [
      {
        title: "Leads wait while the team catches up",
        body: "An enquiry arrives Friday evening. The first reply goes out Monday morning. By then the customer has booked with whoever answered.",
      },
      {
        title: "What works in one province does not travel",
        body: "The playbook built for Toronto gets copied to Calgary and quietly stops working, and nobody can say which part broke.",
      },
      {
        title: "Nobody is certain what they may send",
        body: "CASL makes commercial email consent-based. Most lists we inherit cannot show where consent came from, so the safest-seeming choice is to send nothing and lose the channel.",
      },
      {
        title: "Small teams carry too much admin",
        body: "Three people doing the work of six, with the routine follow-ups eating the hours that should go to customers.",
      },
    ],
    servicesHeading: "Four engines built for Canadian operations",
    servicesIntro:
      "We fit the ones you need and say so when you do not need all four.",
    services: [
      {
        title: "AI Automation & Agents",
        desc: "Answer enquiries the moment they arrive, qualify them, and route them to the right person.",
        to: "/ca/ai-solutions",
      },
      {
        title: "Digital Marketing Systems",
        desc: "Search, paid and content run as one pipeline, with consent and attribution handled properly.",
        to: "/ca/marketing-systems",
      },
      {
        title: "Business Growth Consulting",
        desc: "The operating layer a lean team needs before it adds headcount.",
        to: "/ca/growth-consulting",
      },
      {
        title: "Entrepreneurship Consulting",
        desc: "For founders: validate the offer, build one funnel that works, keep the burn low.",
        to: "/ca/entrepreneurship-consulting",
      },
    ],
    proofHeading: "Businesses we work with in Canada",
    proofItems: [
      {
        client: "Custom Boxes Canada",
        industry: "Packaging · Canada",
        summary: "Website and ongoing digital marketing for B2B buyers across provinces.",
      },
    ],
    faqHeading: "Questions from Canadian businesses",
    faqs: [
      {
        q: "How do you handle CASL compliance in marketing automation?",
        a: "We build explicit consent capture, timestamp logging, and clear unsubscribe mechanisms into every form and CRM workflow from day one.",
      },
      {
        q: "Can you structure campaigns across multiple Canadian provinces?",
        a: "Yes. We separate reporting, ad sets, and landing pages by province or metro area so you can see where your offer actually converts.",
      },
      {
        q: "Do we need a large internal team to run these systems?",
        a: "No. Our systems are designed specifically for lean Canadian teams so automation handles the repetitive follow-up.",
      },
    ],
    ctaHeading: "Map your Canadian growth & automation roadmap.",
    ctaBody:
      "Book a 30-minute audit. We will review your lead response, CASL consent flow, and regional attribution.",
  },

  us: {
    code: "us",
    path: "/us",
    name: "United States",
    hreflang: "en-us",
    areaServed: "US",
    metaTitle: "AI Automation & Performance Marketing, USA | Vertex",
    metaDescription:
      "AI agents and performance marketing for US service businesses — faster lead response, more booked appointments, and reporting that reaches revenue.",
    eyebrow: "United States",
    h1: "AI Automation and Performance Marketing for US Service Businesses",
    heroBody:
      "In the US the business that answers first usually wins the booking. Not the cheapest, not the closest — the fastest. Most service businesses already spend enough on marketing; what they lose is the twenty minutes between an enquiry arriving and someone responding to it. We close that gap and then prove what it was worth.",
    trustPoints: [
      "Serving US clinics, med spas, multi-location practices and service companies",
      "Independent — we implement, we do not resell one vendor",
      "Inbound first. We do not run unsolicited calling or texting",
      "Reporting that reaches booked revenue, not cost per lead",
    ],
    problemHeading: "Customers expect a quick answer. Disconnected systems lose the booking.",
    problemIntro: "Four patterns come up in almost every audit we run in this market.",
    problems: [
      {
        title: "Calls and form leads go unanswered",
        body: "The front desk is with a patient, or the enquiry lands at eight in the evening. The caller does not wait; they call the next practice on the list.",
      },
      {
        title: "Ad spend brings activity, not bookings",
        body: "Leads go up, bookings do not. Nothing in the reporting shows where between the click and the calendar it breaks.",
      },
      {
        title: "Each location runs its own intake",
        body: "Three locations, three ways of qualifying and booking. Performance differences look like market differences when they are process differences.",
      },
      {
        title: "Staff chase routine follow-ups",
        body: "Confirmations, reminders and second touches eat the hours that should go to patients, and they are the first thing dropped on a busy day.",
      },
    ],
    servicesHeading: "Four engines built for US service businesses",
    servicesIntro:
      "We fit the ones you need and say so when you do not need all four.",
    services: [
      {
        title: "AI Automation & Agents",
        desc: "Answer and qualify every enquiry, then put a booked appointment in the calendar.",
        to: "/us/ai-solutions",
      },
      {
        title: "Performance Marketing Systems",
        desc: "Spend measured against booked revenue, not clicks.",
        to: "/us/marketing-systems",
      },
      {
        title: "Business Growth Consulting",
        desc: "One intake process across every location, and the numbers to manage it.",
        to: "/us/growth-consulting",
      },
      {
        title: "Entrepreneurship Consulting",
        desc: "For founders: validate the offer and build one funnel that works.",
        to: "/us/entrepreneurship-consulting",
      },
    ],
    proofHeading: "Businesses we work with in the US",
    proofItems: [
      {
        client: "Radiance Aesthetics Group",
        industry: "Aesthetics · Austin, TX (3 Locations)",
        summary: "Always-on AI voice and WhatsApp reception for multi-location patient intake.",
      },
      {
        client: "Premium Packaging America",
        industry: "B2B Packaging · USA",
        summary: "High-intent search acquisition and custom quote workflow.",
      },
    ],
    faqHeading: "Questions from US practices & service businesses",
    faqs: [
      {
        q: "Are you tied to one AI voice or chatbot vendor?",
        a: "No. We are independent implementers. We select and integrate the stack that fits your EHR/CRM, compliance posture, and call volume.",
      },
      {
        q: "Can you support clinics with multiple locations?",
        a: "Yes. We standardize qualification and booking rules while keeping location-specific providers, hours, and state AI disclosure requirements intact.",
      },
      {
        q: "Do you run cold outbound AI calling or texting?",
        a: "No. We build inbound-first systems that respond to prospects who actively called, messaged, or submitted a form.",
      },
    ],
    ctaHeading: "Audit your US lead-to-booking pipeline.",
    ctaBody:
      "Book a 30-minute call. We will map where inbound calls or form leads are leaking and show you how to close the gap.",
  },
};

export const countryServicePages: CountryServicePageData[] = [
  // ---------------- UAE ----------------
  {
    code: "ae",
    serviceSlug: "ai-solutions",
    path: "/ae/ai-solutions",
    hubPath: "/ae",
    hubLabel: "UAE Home",
    hreflang: "en-ae",
    areaServed: "AE",
    metaTitle: "AI Automation & Agents in Dubai, UAE | The Vertex Technologies",
    metaDescription:
      "Custom WhatsApp and voice AI agents for Dubai brokerages, tourism operators and advisory firms — instant qualification and 24/7 booking.",
    eyebrow: "UAE · AI Automation & Agents",
    h1: "AI Automation and Custom Agents for Dubai & UAE Businesses",
    heroIntro:
      "Deploy 24/7 WhatsApp and voice AI agents tailored for UAE buyer behaviour — instant bilingual-ready triage, portal lead qualification, and direct calendar booking.",
    problemHeading: "Why manual intake fails in the UAE market",
    problemIntro: "High-intent buyers in Dubai do not wait for next-day callbacks.",
    problems: [
      {
        title: "After-hours WhatsApp drop-off",
        body: "Enquiries arriving after 6 PM GST sit unanswered until morning, losing high-value deals to faster competitors.",
      },
      {
        title: "Unqualified leads reaching senior advisors",
        body: "Sales teams waste hours manually asking budget, timeline, and location preferences before knowing if a lead is serious.",
      },
    ],
    solutionHeading: "What we build for UAE teams",
    solutionIntro: "Production-tested agentic workflows integrated into your existing CRM and WhatsApp Business API.",
    deliverables: [
      {
        title: "24/7 WhatsApp AI Qualification",
        body: "Engages every Property Finder, Bayut, Dubizzle, and ad lead in under 60 seconds, captures requirements, and routes hot prospects.",
      },
      {
        title: "Automated Viewing & Call Booking",
        body: "Checks real-time agent availability and confirms calendar slots with automated reminders.",
      },
    ],
    boundariesHeading: "Clear operational boundaries",
    boundaries: [
      "We do not run unsolicited cold WhatsApp blasts.",
      "Every agent includes human-in-the-loop escalation for complex negotiations.",
      "You retain 100% ownership of your WhatsApp Business number and CRM data.",
    ],
    faqs: [
      {
        q: "How fast can a WhatsApp AI agent go live?",
        a: "Standard qualification and booking agents deploy within 72 hours to 2 weeks depending on CRM complexity.",
      },
    ],
    ctaTitle: "Automate your UAE lead intake.",
    ctaBody: "Book a 30-minute architecture call to map your WhatsApp and CRM workflow.",
  },
  {
    code: "ae",
    serviceSlug: "marketing-systems",
    path: "/ae/marketing-systems",
    hubPath: "/ae",
    hubLabel: "UAE Home",
    hreflang: "en-ae",
    areaServed: "AE",
    metaTitle: "Performance Marketing Systems, UAE | The Vertex Technologies",
    metaDescription:
      "Search, paid social and conversion funnels for UAE businesses — measured against qualified pipeline and closed revenue, not vanity clicks.",
    eyebrow: "UAE · Performance Marketing",
    h1: "Performance Marketing Systems for Dubai & UAE Businesses",
    heroIntro:
      "Connect Google Search, Meta ads, and high-converting landing pages directly to your CRM so every dirham spent is tracked to booked meetings and closed deals.",
    problemHeading: "The gap in UAE performance marketing",
    problemIntro: "High CPCs in Dubai punish disconnected landing pages and slow follow-up.",
    problems: [
      {
        title: "Optimizing for cheap leads instead of qualified buyers",
        body: "Campaigns generate high form volume with low intent, overwhelming your sales team.",
      },
      {
        title: "Broken attribution between ads and CRM",
        body: "Without offline conversion tracking, ad platforms cannot learn which clicks actually turned into revenue.",
      },
    ],
    solutionHeading: "Connected acquisition & attribution",
    solutionIntro: "Full-funnel marketing engineered for high-ticket UAE services.",
    deliverables: [
      {
        title: "High-Intent Search & Paid Social",
        body: "Targeted campaigns structured around commercial buyer intent in Dubai and Abu Dhabi.",
      },
      {
        title: "Closed-Loop CRM Attribution",
        body: "Syncs qualified pipeline stages back to Google and Meta so algorithms optimize for real buyers.",
      },
    ],
    boundariesHeading: "What we do not do",
    boundaries: [
      "We do not report vanity impressions or raw click counts as success.",
      "We require CRM access or webhook integration to track real lead quality.",
    ],
    faqs: [
      {
        q: "Can you work alongside our in-house sales team?",
        a: "Yes. We connect our campaigns directly to your sales team's CRM and WhatsApp workflows.",
      },
    ],
    ctaTitle: "Turn UAE ad spend into predictable pipeline.",
    ctaBody: "Book a 30-minute audit of your current campaigns and conversion funnel.",
  },
  {
    code: "ae",
    serviceSlug: "growth-consulting",
    path: "/ae/growth-consulting",
    hubPath: "/ae",
    hubLabel: "UAE Home",
    hreflang: "en-ae",
    areaServed: "AE",
    metaTitle: "Business Growth Consulting, UAE | The Vertex Technologies",
    metaDescription:
      "Operational SOPs, SLA tracking and revenue systems for scaling Dubai and UAE service companies without adding operational chaos.",
    eyebrow: "UAE · Growth Consulting",
    h1: "Business Growth Consulting for Scaling UAE Companies",
    heroIntro:
      "Replace ad-hoc spreadsheets and founder bottlenecks with standardized sales SOPs, response-time SLAs, and executive dashboards.",
    problemHeading: "Why growth stalls in fast-moving UAE teams",
    problemIntro: "Adding headcount without systems multiplies operational drag.",
    problems: [
      {
        title: "Inconsistent follow-up across agents",
        body: "Every team member handles leads differently, making conversion rates unpredictable.",
      },
    ],
    solutionHeading: "Systems, SOPs & SLA accountability",
    solutionIntro: "Practical operational architecture built for UAE teams.",
    deliverables: [
      {
        title: "Sales & Intake SOP Design",
        body: "Clear stage definitions, response SLAs, and automated escalation rules.",
      },
      {
        title: "Executive Revenue Dashboards",
        body: "Real-time visibility into lead velocity, conversion rates, and team capacity.",
      },
    ],
    boundariesHeading: "How we work",
    boundaries: [
      "We deliver working systems and SOPs, not 80-page slide decks.",
    ],
    faqs: [
      {
        q: "How long does a growth consulting engagement take?",
        a: "Initial operational audits and core SOPs are typically completed within 2 to 4 weeks.",
      },
    ],
    ctaTitle: "Scale your UAE operations without chaos.",
    ctaBody: "Book a 30-minute strategy call to review your current bottlenecks.",
  },
  {
    code: "ae",
    serviceSlug: "entrepreneurship-consulting",
    path: "/ae/entrepreneurship-consulting",
    hubPath: "/ae",
    hubLabel: "UAE Home",
    hreflang: "en-ae",
    areaServed: "AE",
    metaTitle: "Entrepreneurship Consulting, UAE | The Vertex Technologies",
    metaDescription:
      "Startup launch frameworks, offer validation and lean AI operations for founders launching or expanding in Dubai and the UAE.",
    eyebrow: "UAE · Entrepreneurship Consulting",
    h1: "Entrepreneurship Consulting for Founders in Dubai & the UAE",
    heroIntro:
      "Validate your offer, structure unit economics, and launch with lean AI-automated operations from day one.",
    problemHeading: "Where new UAE ventures burn capital",
    problemIntro: "High setup and marketing costs leave little room for unvalidated assumptions.",
    problems: [
      {
        title: "Scaling before offer-market fit",
        body: "Spending heavily on ads and office overhead before proving repeatable customer acquisition.",
      },
    ],
    solutionHeading: "Lean launch & validation frameworks",
    solutionIntro: "Built by operators who ship production systems.",
    deliverables: [
      {
        title: "Offer & Pricing Validation",
        body: "Stress-test your positioning and unit economics before committing major capital.",
      },
      {
        title: "Day-One Lean Automation",
        body: "Automated lead capture and follow-up so a small founding team operates at enterprise speed.",
      },
    ],
    boundariesHeading: "Our focus",
    boundaries: [
      "We focus on commercial traction, unit economics, and automated execution.",
    ],
    faqs: [
      {
        q: "Do you work with international founders expanding to Dubai?",
        a: "Yes. We help both local and incoming founders build their digital acquisition and CRM foundation.",
      },
    ],
    ctaTitle: "Launch your UAE venture with clarity.",
    ctaBody: "Book a 30-minute founder advisory call.",
  },

  // ---------------- CANADA ----------------
  {
    code: "ca",
    serviceSlug: "ai-solutions",
    path: "/ca/ai-solutions",
    hubPath: "/ca",
    hubLabel: "Canada Home",
    hreflang: "en-ca",
    areaServed: "CA",
    metaTitle: "AI Automation & Agents, Canada | The Vertex Technologies",
    metaDescription:
      "CASL-aware AI agents and workflow automation for Canadian service businesses — instant lead response, qualification, and calendar booking.",
    eyebrow: "Canada · AI Automation & Agents",
    h1: "AI Automation and Custom Agents for Canadian Businesses",
    heroIntro:
      "Answer enquiries the moment they arrive — evenings, weekends, and across time zones — qualify them with CASL-aware consent, and route them to the right person.",
    problemHeading: "Why Canadian teams lose inbound demand",
    problemIntro: "Lean teams cannot staff phones and inboxes 24/7 across multiple time zones.",
    problems: [
      {
        title: "Friday evening to Monday morning gap",
        body: "Prospects who enquire outside business hours book with the first competitor who responds.",
      },
      {
        title: "Admin overload on small teams",
        body: "Staff spend hours on repetitive qualification and scheduling instead of serving customers.",
      },
    ],
    solutionHeading: "What we build for Canadian businesses",
    solutionIntro: "Reliable, consent-first AI agents integrated with your CRM and calendar.",
    deliverables: [
      {
        title: "Instant Web, SMS & Voice Intake",
        body: "Responds in under 60 seconds, answers common questions, and books qualified appointments.",
      },
      {
        title: "CASL-Compliant Consent Capture",
        body: "Explicit opt-in logging with timestamp and source stored directly in your CRM.",
      },
    ],
    boundariesHeading: "Clear boundaries",
    boundaries: [
      "No unsolicited outbound texting or calling.",
      "Full human handoff for complex or sensitive enquiries.",
    ],
    faqs: [
      {
        q: "Does the AI handle multiple Canadian time zones?",
        a: "Yes. Scheduling logic automatically adapts to the caller's or branch's local time zone.",
      },
    ],
    ctaTitle: "Automate your Canadian lead response.",
    ctaBody: "Book a 30-minute audit to map your intake workflow.",
  },
  {
    code: "ca",
    serviceSlug: "marketing-systems",
    path: "/ca/marketing-systems",
    hubPath: "/ca",
    hubLabel: "Canada Home",
    hreflang: "en-ca",
    areaServed: "CA",
    metaTitle: "Digital Marketing Systems, Canada | The Vertex Technologies",
    metaDescription:
      "CASL-compliant search, paid media and content pipelines built to work across Canadian provinces with clear revenue attribution.",
    eyebrow: "Canada · Digital Marketing Systems",
    h1: "CASL-Compliant Digital Marketing Systems for Canada",
    heroIntro:
      "Search, paid media, and content run as one connected pipeline — with explicit CASL consent and province-level attribution handled properly.",
    problemHeading: "Why Canadian marketing campaigns underperform",
    problemIntro: "Copy-pasting one city's playbook across provinces rarely works.",
    problems: [
      {
        title: "Unclear CASL consent records",
        body: "Teams hesitate to run email nurture because they cannot prove when or how consent was captured.",
      },
      {
        title: "No provincial performance visibility",
        body: "Blended reporting hides which regions are profitable and which are burning budget.",
      },
    ],
    solutionHeading: "Connected, compliant acquisition",
    solutionIntro: "Built for regional nuance and measurable ROI.",
    deliverables: [
      {
        title: "Province-Segmented Search & Paid",
        body: "Tailored messaging and landing pages for Ontario, Alberta, BC, and beyond.",
      },
      {
        title: "CASL-Ready Nurture Pipelines",
        body: "Timestamped consent, automated follow-ups, and clean CRM attribution.",
      },
    ],
    boundariesHeading: "What we do not do",
    boundaries: [
      "We do not purchase or import unconsented email lists.",
    ],
    faqs: [
      {
        q: "Can you adapt campaigns for Quebec?",
        a: "If Quebec becomes a target, we build dedicated French URLs with proper fr-ca hreflang rather than auto-translating on the same URL.",
      },
    ],
    ctaTitle: "Build a compliant Canadian marketing engine.",
    ctaBody: "Book a 30-minute audit of your acquisition and CASL setup.",
  },
  {
    code: "ca",
    serviceSlug: "growth-consulting",
    path: "/ca/growth-consulting",
    hubPath: "/ca",
    hubLabel: "Canada Home",
    hreflang: "en-ca",
    areaServed: "CA",
    metaTitle: "Business Growth Consulting, Canada | The Vertex Technologies",
    metaDescription:
      "The operating layer a lean Canadian team needs before adding headcount — SOPs, CRM workflows, and revenue reporting.",
    eyebrow: "Canada · Growth Consulting",
    h1: "Business Growth Consulting for Lean Canadian Teams",
    heroIntro:
      "Install the operating layer your team needs before adding headcount — standardized intake, clear SOPs, and reporting that connects activity to margin.",
    problemHeading: "The lean-team bottleneck",
    problemIntro: "Three people doing the work of six eventually breaks.",
    problems: [
      {
        title: "Processes living in people's heads",
        body: "When one person is away, follow-ups stall and reporting stops.",
      },
    ],
    solutionHeading: "Repeatable operating systems",
    solutionIntro: "Practical frameworks that free up leadership time.",
    deliverables: [
      {
        title: "CRM & Pipeline Standardization",
        body: "One clear process from first enquiry to closed customer.",
      },
      {
        title: "SOPs & Automation Playbooks",
        body: "Documented workflows backed by automated reminders and handoffs.",
      },
    ],
    boundariesHeading: "Our approach",
    boundaries: [
      "Fixed scope and fixed price agreed before work starts.",
    ],
    faqs: [
      {
        q: "Do we need to replace our existing software?",
        a: "Usually no. We optimize and connect the tools you already pay for.",
      },
    ],
    ctaTitle: "Scale your Canadian team without burnout.",
    ctaBody: "Book a 30-minute operational audit.",
  },
  {
    code: "ca",
    serviceSlug: "entrepreneurship-consulting",
    path: "/ca/entrepreneurship-consulting",
    hubPath: "/ca",
    hubLabel: "Canada Home",
    hreflang: "en-ca",
    areaServed: "CA",
    metaTitle: "Entrepreneurship Consulting, Canada | The Vertex Technologies",
    metaDescription:
      "For Canadian founders: validate your offer, build one funnel that works, and keep burn low with lean automation.",
    eyebrow: "Canada · Entrepreneurship Consulting",
    h1: "Entrepreneurship Consulting for Canadian Founders",
    heroIntro:
      "Validate the offer, build one repeatable acquisition funnel, and keep operational burn low.",
    problemHeading: "Where early-stage Canadian ventures stall",
    problemIntro: "Spending months building before proving customer demand.",
    problems: [
      {
        title: "Over-engineering before first revenue",
        body: "Complex tech stacks and premature hiring drain runway before unit economics are proven.",
      },
    ],
    solutionHeading: "Focused validation & lean execution",
    solutionIntro: "One working funnel before scaling.",
    deliverables: [
      {
        title: "Offer & Unit Economics Validation",
        body: "Test pricing and messaging with real buyers quickly.",
      },
      {
        title: "Lean Automated Funnel",
        body: "Capture, qualify, and book early customers without manual admin.",
      },
    ],
    boundariesHeading: "What we focus on",
    boundaries: [
      "Measurable traction and capital efficiency.",
    ],
    faqs: [
      {
        q: "Is this suited for bootstrapped founders?",
        a: "Yes. Keeping burn low while proving demand is the core of our approach.",
      },
    ],
    ctaTitle: "Validate and scale your Canadian venture.",
    ctaBody: "Book a 30-minute founder strategy call.",
  },

  // ---------------- USA ----------------
  {
    code: "us",
    serviceSlug: "ai-solutions",
    path: "/us/ai-solutions",
    hubPath: "/us",
    hubLabel: "USA Home",
    hreflang: "en-us",
    areaServed: "US",
    metaTitle: "AI Automation & Voice Agents, USA | The Vertex Technologies",
    metaDescription:
      "Independent AI voice and messaging reception for US clinics, med spas and service businesses — faster response, more booked appointments.",
    eyebrow: "USA · AI Automation & Agents",
    h1: "AI Automation and Voice Agents for US Service Businesses",
    heroIntro:
      "Independent implementation of AI voice and messaging reception. We answer and qualify every inbound enquiry in seconds and book directly into your calendar.",
    problemHeading: "The 20-minute gap costing US practices bookings",
    problemIntro: "In the US, the first business to answer usually wins the patient or client.",
    problems: [
      {
        title: "Missed calls during peak hours & evenings",
        body: "Front-desk staff are with in-clinic patients while new callers hang up and dial the next practice.",
      },
      {
        title: "Vendor lock-in and unclear compliance",
        body: "Every SaaS vendor pitches its own tool. Practices need an independent implementer who fits the right stack.",
      },
    ],
    solutionHeading: "What we build for US practices",
    solutionIntro: "Inbound-first AI reception integrated with your PMS/EHR or CRM.",
    deliverables: [
      {
        title: "24/7 AI Voice & SMS/WhatsApp Reception",
        body: "Handles FAQs, qualifies intent, and books appointments directly into your scheduling software.",
      },
      {
        title: "Multi-Location Routing & Disclosures",
        body: "Configurable per-location hours, providers, and state-specific AI disclosure rules.",
      },
    ],
    boundariesHeading: "Compliance & operational boundaries",
    boundaries: [
      "Inbound first. We do not run unsolicited outbound AI calling or texting.",
      "Where systems touch protected health information (PHI), BAA requirements are settled before build.",
      "Clinical emergencies and medical questions always route immediately to human staff.",
    ],
    faqs: [
      {
        q: "Are you tied to one AI voice platform?",
        a: "No. We are independent implementers and select the stack that fits your PMS, compliance needs, and call volume.",
      },
    ],
    ctaTitle: "Stop losing inbound US calls.",
    ctaBody: "Book a 30-minute audit of your current call and form intake.",
  },
  {
    code: "us",
    serviceSlug: "marketing-systems",
    path: "/us/marketing-systems",
    hubPath: "/us",
    hubLabel: "USA Home",
    hreflang: "en-us",
    areaServed: "US",
    metaTitle: "Performance Marketing Systems, USA | The Vertex Technologies",
    metaDescription:
      "US performance marketing measured against booked appointments and closed revenue — not cost per lead or vanity clicks.",
    eyebrow: "USA · Performance Marketing",
    h1: "Performance Marketing Systems for US Service Businesses",
    heroIntro:
      "Most US service businesses already spend enough on ads. We connect your campaigns to your calendar and CRM so spend is measured against booked revenue.",
    problemHeading: "Why US ad spend brings activity without bookings",
    problemIntro: "Reporting stops at the form fill, hiding where revenue leaks.",
    problems: [
      {
        title: "Optimizing for cheap CPL",
        body: "Low-cost leads that never show up for consultations waste both ad budget and front-desk hours.",
      },
    ],
    solutionHeading: "Revenue-linked acquisition",
    solutionIntro: "Full-funnel tracking from click to booked appointment.",
    deliverables: [
      {
        title: "High-Intent Search & Local Campaigns",
        body: "Structured by location and service margin.",
      },
      {
        title: "Calendar-to-Ad Attribution",
        body: "Tracks which keywords and ads produce actual kept appointments.",
      },
    ],
    boundariesHeading: "What we do not do",
    boundaries: [
      "We do not hide behind impressions or raw click-through rates.",
    ],
    faqs: [
      {
        q: "Can you track ROI across multiple US locations?",
        a: "Yes. Every location gets its own attribution and booking-rate reporting.",
      },
    ],
    ctaTitle: "Measure US ad spend against booked revenue.",
    ctaBody: "Book a 30-minute marketing and attribution audit.",
  },
  {
    code: "us",
    serviceSlug: "growth-consulting",
    path: "/us/growth-consulting",
    hubPath: "/us",
    hubLabel: "USA Home",
    hreflang: "en-us",
    areaServed: "US",
    metaTitle: "Business Growth Consulting, USA | The Vertex Technologies",
    metaDescription:
      "Standardize intake, follow-up and reporting across every US location so performance is predictable and scalable.",
    eyebrow: "USA · Growth Consulting",
    h1: "Business Growth Consulting for Multi-Location US Teams",
    heroIntro:
      "One standardized intake process across every location, backed by the operational numbers needed to manage it.",
    problemHeading: "When every location runs its own process",
    problemIntro: "Process differences masquerade as market differences.",
    problems: [
      {
        title: "Inconsistent qualification across branches",
        body: "Three locations following three different scripts produce wildly different booking rates.",
      },
    ],
    solutionHeading: "Standardized multi-location operations",
    solutionIntro: "Clear SOPs, shared CRM architecture, and unified KPIs.",
    deliverables: [
      {
        title: "Unified Intake & Follow-Up SOPs",
        body: "Consistent speed-to-lead and confirmation sequences across every branch.",
      },
      {
        title: "Location-Level Performance Scorecards",
        body: "Compare answer rates, booking rates, and show rates side by side.",
      },
    ],
    boundariesHeading: "How we work",
    boundaries: [
      "We implement working workflows alongside your team.",
    ],
    faqs: [
      {
        q: "How do you roll out changes across multiple locations?",
        a: "We pilot in one location, validate the metrics, and then replicate across the group.",
      },
    ],
    ctaTitle: "Standardize your US operations.",
    ctaBody: "Book a 30-minute multi-location systems audit.",
  },
  {
    code: "us",
    serviceSlug: "entrepreneurship-consulting",
    path: "/us/entrepreneurship-consulting",
    hubPath: "/us",
    hubLabel: "USA Home",
    hreflang: "en-us",
    areaServed: "US",
    metaTitle: "Entrepreneurship Consulting, USA | The Vertex Technologies",
    metaDescription:
      "For US founders: validate your offer, build one high-converting funnel, and automate intake from day one.",
    eyebrow: "USA · Entrepreneurship Consulting",
    h1: "Entrepreneurship Consulting for US Founders",
    heroIntro:
      "Validate your offer fast, build one funnel that converts, and automate follow-up so you can focus on closing and delivery.",
    problemHeading: "Where US startups lose momentum",
    problemIntro: "Spreading effort across five channels before one works.",
    problems: [
      {
        title: "Unvalidated positioning in crowded markets",
        body: "Generic messaging gets ignored in competitive US verticals.",
      },
    ],
    solutionHeading: "Focused go-to-market & lean automation",
    solutionIntro: "One proven funnel, then scale.",
    deliverables: [
      {
        title: "Offer & Positioning Sharpening",
        body: "Clear differentiation and pricing structure.",
      },
      {
        title: "Automated Speed-to-Lead Funnel",
        body: "Capture and book prospects without manual chasing.",
      },
    ],
    boundariesHeading: "Our focus",
    boundaries: [
      "Real customer traction and unit economics.",
    ],
    faqs: [
      {
        q: "Who is this best suited for?",
        a: "US service founders and early-stage B2B teams building their first repeatable acquisition engine.",
      },
    ],
    ctaTitle: "Build one US funnel that works.",
    ctaBody: "Book a 30-minute founder advisory call.",
  },
];

export function getCountryServicePage(
  code: CountryCode,
  serviceSlug: CountryServicePageData["serviceSlug"],
): CountryServicePageData {
  const found = countryServicePages.find(
    (p) => p.code === code && p.serviceSlug === serviceSlug,
  );
  if (!found) {
    throw new Error(`Missing country service page data for /${code}/${serviceSlug}`);
  }
  return found;
}
