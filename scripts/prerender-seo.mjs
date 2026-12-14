import { mkdir, readFile, writeFile } from "node:fs/promises";
import { buildBlogRouteEntries } from "./render-blog-content.mjs";
import {
  loadCountryData,
  renderCountryHubHtml,
  renderCountryServiceHtml,
} from "./render-country-content.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const SITE = "https://www.thevertextechnologies.com";
const OG_IMAGE = `${SITE}/og-image.jpg`;

const PUBLISHER = {
  "@type": "Organization",
  name: "The Vertex Technologies",
  url: SITE,
  logo: { "@type": "ImageObject", url: OG_IMAGE },
  address: {
    "@type": "PostalAddress",
    streetAddress: "DHA Phase 8",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  telephone: "+923211456419",
  email: "thevertextechnologies@gmail.com",
};

const AUTHOR_OSAMA = {
  "@type": "Person",
  name: "Osama Mahmood",
  jobTitle: "Founder & CEO",
  url: "https://www.linkedin.com/in/iosamarajput/",
  sameAs: ["https://www.linkedin.com/in/iosamarajput/"],
};

// ---------------------------------------------------------------------------
// Structured data (JSON-LD) injected statically into prerendered HTML
// ---------------------------------------------------------------------------

const blogPostUrl = `${SITE}/blog/ai-booking-automation-aesthetics-clinics-case-study`;
const voiceAgentsBlogPostUrl = `${SITE}/blog/ai-voice-agents-healthcare-clinics`;
const agenticAiBlogPostUrl = `${SITE}/blog/what-is-agentic-ai`;
const caseStudyUrl = `${SITE}/case-studies/dha-lahore-aesthetics-clinic`;
const radianceCaseStudyUrl = `${SITE}/case-studies/ai-reception-aesthetic-clinic`;

const agenticAiBlogPostFaqs = [
  [
    "What is agentic AI in simple terms?",
    "Agentic AI is software that pursues a goal on its own — it plans the steps, uses your business tools to carry them out, checks the result, and adjusts, instead of waiting for a person to instruct it at each step. A chatbot answers a question; an agent completes a task.",
  ],
  [
    "What's the difference between agentic AI and a chatbot?",
    "A chatbot responds to messages and takes no action in your systems. An agent pursues a goal across multiple steps and actually does things such as booking an appointment, updating the CRM, or sending an invoice. The defining difference is action.",
  ],
  [
    "Why do so many agentic AI projects fail?",
    "Gartner predicts more than 40% will be cancelled by the end of 2027 because of unclear business value, underestimated costs, and missing governance — not because the technology fails.",
  ],
  [
    "What is agent washing?",
    "Agent washing is vendors rebranding chatbots, RPA bots, and assistants as AI agents without the underlying capability. If a demo never shows the system taking a real action in a real system, it is likely washed.",
  ],
  [
    "How much does agentic AI cost for a small business?",
    "Cost has three layers: one-time build and integration, monthly subscription, and variable usage. Integration complexity drives most of the build cost.",
  ],
  [
    "Do I still need humans if I use AI agents?",
    "Yes, by design. Keep a human on the loop for routine work and in the loop for consequential work. Vendors promising no humans from day one are a red flag.",
  ],
];

const agenticAiBlogPostJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "What Is Agentic AI? A Business Owner's Guide for 2026",
    description:
      "Agentic AI explained for business owners: what it means, where it makes money, why 40% of projects fail, and how to deploy one that works.",
    image: OG_IMAGE,
    datePublished: "2026-07-23",
    dateModified: "2026-11-28",
    author: AUTHOR_OSAMA,
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": agenticAiBlogPostUrl },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: "What Is Agentic AI?",
        item: agenticAiBlogPostUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: agenticAiBlogPostFaqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const voiceAgentsBlogPostFaqs = [
  [
    "Is an AI voice agent HIPAA compliant?",
    "Not inherently. If the agent handles protected health information, the vendor is a business associate under HHS rules and a signed Business Associate Agreement is required, along with appropriate safeguards, breach notification, and flow-down obligations to subcontractors. Because a voice stack typically involves several vendors, the critical question is which subprocessors the BAA covers.",
  ],
  [
    "How much does an AI voice agent cost?",
    "Setup and integration typically range from $3,000 to $12,000 depending on EHR/CRM complexity, plus $0.15 to $0.35 per call minute for the voice and telephony infrastructure.",
  ],
  [
    "How long does it take to deploy an AI voice agent?",
    "A standard clinic rollout runs on a 90-day phased plan: 30 days for workflow mapping and telephony sandbox testing, 30 days for shadowed pilot calls with staff review, and 30 days for full live patient intake with monitoring.",
  ],
  [
    "Can the AI voice agent integrate with my existing EHR/EMR?",
    "Yes. Modern voice agents connect to scheduling software (AthenaHealth, Epic, Kareo, NextGen, SimplePractice, Jane App) via direct REST APIs, HL7/FHIR interfaces, or secure webhook bridges.",
  ],
  [
    "What happens when a caller has a medical emergency or complex question?",
    "Clinical emergencies and diagnostic questions trigger immediate automated live transfer to clinic staff or emergency services (911/crisis line) based on strict triage protocol rules.",
  ],
];

const voiceAgentsBlogPostJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "AI Voice Agents for Healthcare Clinics: The Complete 2026 Implementation Guide",
    description:
      "How US clinics deploy AI voice agents that book appointments and cut no-shows — with real costs, HIPAA and TCPA rules, ROI math, and the 90-day rollout plan.",
    image: OG_IMAGE,
    datePublished: "2026-07-23",
    dateModified: "2026-11-28",
    author: AUTHOR_OSAMA,
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": voiceAgentsBlogPostUrl },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: "AI Voice Agents for Healthcare Clinics",
        item: voiceAgentsBlogPostUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: voiceAgentsBlogPostFaqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const blogPostFaqs = [
  [
    "How does the AI know when appointments are available?",
    "The agent connects directly to your calendar or booking software via API or webhook, checking real-time availability before offering slots.",
  ],
  [
    "Can it handle cancellations and rescheduling?",
    "Yes. Patients can request changes and the agent will offer alternative slots and update your calendar automatically.",
  ],
  [
    "What happens if a patient asks something the AI doesn't know?",
    "It gracefully escalates to a human team member with the full chat history, so the patient never has to repeat themselves.",
  ],
];

const blogPostJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline:
      "AI Booking Automation for Aesthetics Clinics: How One Clinic Got More Walk-Ins and Zero Missed Bookings in 72 Hours",
    description:
      "See how AI booking automation helped an aesthetics clinic capture after-hours leads, boost walk-ins, and hit zero missed bookings in just 72 hours.",
    image: OG_IMAGE,
    datePublished: "2026-07-11",
    dateModified: "2026-11-28",
    author: AUTHOR_OSAMA,
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": blogPostUrl },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: "AI Booking Automation for Aesthetics Clinics",
        item: blogPostUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: blogPostFaqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const radianceFaqs = [
  [
    "Does the AI replace front-desk staff?",
    "No. It handles the repeatable first interaction and data entry so staff can focus on patients in the clinic. Complex and sensitive cases are escalated to a human.",
  ],
  [
    "Is the system HIPAA-compliant?",
    "The system is designed around minimum-necessary data handling. It is not a diagnostic or medical decision-making system. Compliance and BAA status must be verified against the production environment before any such claim is made.",
  ],
  [
    "What happens if the AI can't handle a request?",
    "It escalates to staff with context — medical questions, complaints, and complex treatment questions always route to a human.",
  ],
  [
    "What channels does it cover?",
    "Inbound voice and WhatsApp, with confirmations and reminders via WhatsApp where configured.",
  ],
];

const radianceCaseStudyJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "AI Voice + WhatsApp Reception and Speed-Booking Automation",
    description:
      "How a multi-location Austin aesthetic clinic replaced slow, manual lead intake with an always-on AI reception and speed-booking system across voice and WhatsApp.",
    image: OG_IMAGE,
    datePublished: "2026-08-18",
    dateModified: "2026-11-28",
    author: AUTHOR_OSAMA,
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": radianceCaseStudyUrl },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${SITE}/case-studies` },
      {
        "@type": "ListItem",
        position: 3,
        name: "AI Reception for Aesthetic Clinic",
        item: radianceCaseStudyUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: radianceFaqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const caseStudyJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How a DHA Lahore Aesthetics Clinic Got More Walk-ins in 72 Hours",
    description:
      "Case study: how The Vertex Technologies deployed a WhatsApp AI Agent in 72 hours for a DHA Lahore aesthetics clinic — more walk-ins, zero after-hours missed bookings.",
    image: OG_IMAGE,
    datePublished: "2026-07-11",
    dateModified: "2026-11-28",
    author: AUTHOR_OSAMA,
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": caseStudyUrl },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${SITE}/case-studies` },
      {
        "@type": "ListItem",
        position: 3,
        name: "DHA Lahore Aesthetics Clinic",
        item: caseStudyUrl,
      },
    ],
  },
];

const aboutPageJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About The Vertex Technologies",
    description:
      "The Vertex Technologies is an AI automation and growth engineering agency headquartered in DHA Phase 8 Lahore, building custom AI agents, automated workflow pipelines, and predictable revenue systems.",
    publisher: PUBLISHER,
    mainEntity: [
      {
        "@type": "Person",
        name: "Osama Mahmood",
        jobTitle: "Founder & CEO",
        description:
          "9+ years scaling conversion systems, digital marketing, and custom AI agents across aesthetics clinics, medical practices, and fast-growth businesses.",
        sameAs: ["https://www.linkedin.com/in/iosamarajput/"],
      },
      {
        "@type": "Person",
        name: "Moeed Rizwan",
        jobTitle: "Co-Founder & CTO",
        description:
          "Full-stack AI and cloud infrastructure architect specializing in autonomous multi-agent pipelines, telephony & messaging bots, and real-time webhook routing.",
        sameAs: ["https://www.linkedin.com/in/moeed-rizwan-126b21392/"],
      },
      {
        "@type": "Person",
        name: "Bilal Ahmad",
        jobTitle: "Team Lead",
        description:
          "Leads technical sprint execution, API integrations, and workflow quality assurance across client automation pipelines.",
      },
    ],
  },
];

const aiSolutionsJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom AI Agents & Intelligent Automation",
    provider: PUBLISHER,
    description:
      "Bespoke AI agents for inbound telephony, WhatsApp booking, CRM workflows, and automated customer support that run 24/7 without headcount expansion.",
    areaServed: ["US", "PK", "UK", "CA", "AE"],
    serviceType: "AI Automation & Autonomous Agents",
  },
];

const marketingSystemsJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Digital Marketing Systems & Funnel Engineering",
    provider: PUBLISHER,
    description:
      "High-intent search acquisition, conversion rate optimization, and automated multi-touch lead nurturing pipelines that turn traffic into predictable pipeline.",
    areaServed: ["US", "PK", "UK", "CA", "AE"],
    serviceType: "Performance Marketing Systems",
  },
];

const growthConsultingJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI-Driven Growth Consulting",
    provider: PUBLISHER,
    description:
      "Strategic operations restructuring, revenue gap analysis, and SOP automation to help established businesses scale without complexity.",
    areaServed: ["Global"],
    serviceType: "Business Growth Consulting",
  },
];

const entrepreneurshipConsultingJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Entrepreneurship Consulting & Startup Advisory",
    provider: PUBLISHER,
    description:
      "Startup launch blueprints, business model validation, founder productivity frameworks, and go-to-market execution for ambitious founders.",
    areaServed: ["Global"],
    serviceType: "Startup Advisory & Entrepreneurship Consulting",
  },
];

const realEstateCrmDubaiJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Real Estate CRM Integration for Dubai Brokerages",
    provider: PUBLISHER,
    description:
      "CRM integration for Dubai brokerages: Property Finder, Bayut and Dubizzle feeds, Trakheesi permit control, WhatsApp logging, off-plan payment plans and commission structures.",
    areaServed: ["AE"],
    serviceType: "Real Estate CRM Integration & Automation",
  },
];

const routes = [
  {
    path: "/",
    title: "AI Automation & Growth Agency | The Vertex Technologies",
    description:
      "The Vertex Technologies engineers AI agents, automation and marketing systems that remove bottlenecks and turn companies into scalable revenue engines.",
    url: "https://www.thevertextechnologies.com/",
    heading: "Engineered for Growth. Powered by AI.",
    summary:
      "The Vertex Technologies designs, builds, and deploys custom AI agents, automated workflow pipelines, and performance marketing systems that convert visitors into revenue 24/7.",
  },
  {
    path: "/ae",
    title: "AI Automation & Growth Systems in Dubai, UAE | The Vertex Technologies",
    description:
      "AI automation, real estate CRM integration, performance marketing and growth consulting for Dubai and UAE businesses.",
    url: "https://www.thevertextechnologies.com/ae",
    heading: "Growth Systems Built for Dubai and the UAE",
    summary:
      "AI automation, real estate CRM integration and performance marketing for Dubai brokerages, tourism operators and advisory businesses.",
  },
  {
    path: "/ca",
    title: "AI Automation & Growth Systems in Canada | The Vertex Technologies",
    description:
      "Practical AI automation, marketing systems and growth consulting for Canadian businesses navigating regional markets, rising acquisition costs and lean teams.",
    url: "https://www.thevertextechnologies.com/ca",
    heading: "Growth Systems Built for Canada",
    summary:
      "AI automation, customer acquisition and operating systems designed for Canadian businesses, regional audiences and lean teams.",
  },
  {
    path: "/us",
    title: "AI Automation & Performance Marketing for US Service Businesses | The Vertex Technologies",
    description:
      "AI automation and performance marketing for US service businesses that need faster lead response, more qualified bookings and dependable customer follow-up.",
    url: "https://www.thevertextechnologies.com/us",
    heading: "AI Automation and Performance Marketing for US Service Businesses",
    summary:
      "AI-powered lead response and measurable performance marketing to help US service businesses generate qualified calls and bookings.",
  },
  {
    path: "/about",
    title: "Meet the Team | The Vertex Technologies",
    description:
      "Meet the leadership and engineering team behind The Vertex Technologies — the architects building custom AI agents, automation workflows, and predictable revenue engines.",
    url: "https://www.thevertextechnologies.com/about",
    jsonLd: aboutPageJsonLd,
    heading: "The engineers and strategists scaling your revenue.",
    summary:
      "Headquartered in DHA Phase 8, Lahore, The Vertex Technologies brings 9+ years of execution across AI automation, healthcare clinic booking, real estate, and digital marketing systems.",
  },
  {
    path: "/ai-solutions",
    title: "Custom AI Agents & Automation | The Vertex Technologies",
    description:
      "The Vertex Technologies builds custom AI agents for sales, support and operations that run 24/7, cut manual workload and scale your business intelligently.",
    url: "https://www.thevertextechnologies.com/ai-solutions",
    jsonLd: aiSolutionsJsonLd,
    heading: "Custom AI Agents & Intelligent Automation",
    summary:
      "Autonomous systems for voice intake, WhatsApp appointment booking, CRM data synchronization, and operational workflows that eliminate response delays.",
  },
  {
    path: "/services",
    title: "AI, Automation & Growth Services | The Vertex Technologies",
    description:
      "The Vertex Technologies delivers full-stack AI, automation, performance marketing and growth consulting to help companies scale operations and revenue.",
    url: "https://www.thevertextechnologies.com/services",
    heading: "AI, Automation & Growth Services",
    summary:
      "Our four core pillars: AI Automation & Intelligent Agents, Digital Marketing Systems, Entrepreneurship Consulting, and Business Growth Consulting.",
  },
  {
    path: "/marketing-systems",
    title: "Performance Marketing Systems | The Vertex Technologies",
    description:
      "The Vertex Technologies engineers performance marketing systems that attract, nurture and convert qualified leads into predictable pipeline and revenue.",
    url: "https://www.thevertextechnologies.com/marketing-systems",
    jsonLd: marketingSystemsJsonLd,
    heading: "Performance Marketing Systems",
    summary:
      "Predictable customer acquisition engines combining high-intent organic search capture, paid attribution modeling, and automated speed-to-lead follow-ups.",
  },
  {
    path: "/growth-consulting",
    title: "AI-Driven Growth Consulting | The Vertex Technologies",
    description:
      "The Vertex Technologies offers AI-driven growth consulting that turns messy operations into scalable systems, with expert roadmaps for long-term results.",
    url: "https://www.thevertextechnologies.com/growth-consulting",
    jsonLd: growthConsultingJsonLd,
    heading: "AI-Driven Growth Consulting",
    summary:
      "Process restructuring, revenue gap analysis, and system architecture to transform manual bottlenecks into scalable, profitable execution.",
  },
  {
    path: "/entrepreneurship-consulting",
    title: "Entrepreneurship Consulting & Startup Advisory | The Vertex Technologies",
    description:
      "Strategic entrepreneurship consulting for founders and startups — business model validation, launch frameworks, founder productivity, and go-to-market execution.",
    url: "https://www.thevertextechnologies.com/entrepreneurship-consulting",
    jsonLd: entrepreneurshipConsultingJsonLd,
    heading: "Entrepreneurship Consulting & Startup Advisory",
    summary:
      "Strategic advisory helping founders validate business models fast, engineer early cash flow, and deploy lean AI operations from day one.",
  },
  {
    path: "/real-estate-crm-dubai",
    title: "Real Estate CRM for Dubai Brokerages | The Vertex Technologies",
    description:
      "CRM integration for Dubai brokerages — Property Finder, Bayut and Dubizzle feeds, Trakheesi permit control, WhatsApp logging and off-plan payment plans.",
    url: "https://www.thevertextechnologies.com/real-estate-crm-dubai",
    jsonLd: realEstateCrmDubaiJsonLd,
    heading: "Real Estate CRM for Dubai Brokerages",
    summary:
      "CRM integration for Dubai brokerages: Property Finder, Bayut and Dubizzle feeds, Trakheesi permit control, WhatsApp logging and commission structures.",
  },
  {
    path: "/case-studies",
    title: "AI Automation Case Studies | The Vertex Technologies",
    description:
      "See how The Vertex Technologies uses AI agents, automation and marketing systems to cut manual work, grow pipeline and deliver measurable client results.",
    url: "https://www.thevertextechnologies.com/case-studies",
    heading: "Real results across AI, marketing and growth.",
    summary:
      "Documented client case studies across aesthetic clinics, US packaging e-commerce, real estate developments, and high-ticket travel services.",
  },
  {
    path: "/case-studies/dha-lahore-aesthetics-clinic",
    title: "DHA Lahore Aesthetics Clinic WhatsApp AI Agent | The Vertex Technologies",
    description:
      "Case study: how The Vertex Technologies deployed a WhatsApp AI Agent in 72 hours for a DHA Lahore aesthetics clinic — more walk-ins, zero after-hours missed bookings.",
    url: "https://www.thevertextechnologies.com/case-studies/dha-lahore-aesthetics-clinic",
    type: "article",
    jsonLd: caseStudyJsonLd,
    heading: "DHA Lahore Aesthetics Clinic: 72-Hour WhatsApp AI Deployment",
    summary:
      "How a DHA Lahore aesthetics clinic captured 100% of after-hours patient inquiries, reduced response time to <60s, and eliminated missed walk-in bookings in 72 hours.",
  },
  {
    path: "/case-studies/ai-reception-aesthetic-clinic",
    title:
      "AI Voice + WhatsApp Reception for a U.S. Aesthetic Clinic — Case Study | The Vertex Technologies",
    description:
      "How a multi-location Austin aesthetic clinic replaced slow, manual lead intake with an always-on AI reception and speed-booking system across voice and WhatsApp.",
    url: "https://www.thevertextechnologies.com/case-studies/ai-reception-aesthetic-clinic",
    type: "article",
    jsonLd: radianceCaseStudyJsonLd,
    heading: "AI Voice + WhatsApp Reception and Speed-Booking for a Multi-Location Med Spa",
    summary:
      "Radiance Aesthetics Group in Austin, Texas replaced manual spreadsheet intake with an always-on agentic reception layer across voice telephony and WhatsApp.",
  },
  {
    path: "/portfolio",
    title: "AI & Automation Portfolio | The Vertex Technologies",
    description:
      "Explore The Vertex Technologies portfolio of AI, automation and marketing projects engineered to help ambitious companies scale and grow revenue faster.",
    url: "https://www.thevertextechnologies.com/portfolio",
    heading: "Projects We've Delivered",
    summary:
      "Explore the 12+ enterprise brands and clinics we've transformed with AI automation, digital marketing funnels, and revenue systems.",
  },
  {
    path: "/resources",
    title: "AI & Automation Playbooks | The Vertex Technologies",
    description:
      "Practical, expert-authored playbooks, guides and research from The Vertex Technologies to help you put AI, automation and growth systems to work.",
    url: "https://www.thevertextechnologies.com/resources",
    heading: "Expert insights, tools and guides for business growth.",
    summary:
      "Actionable frameworks, AI readiness assessments, and implementation blueprints for founders and marketing leaders ready to automate operations.",
  },
  {
    path: "/the-vertex-institute",
    title: "AI & Automation Training | The Vertex Technologies",
    description:
      "The Vertex Institute, by The Vertex Technologies, equips founders and teams with expert AI, automation and growth training, frameworks and research.",
    url: "https://www.thevertextechnologies.com/the-vertex-institute",
    heading: "The Vertex Institute",
    summary:
      "Advanced training, research frameworks, and hands-on workshops in agentic AI, workflow automation, and modern growth engineering.",
  },
  {
    path: "/contact",
    title: "Contact The Vertex Technologies | Get Your Roadmap",
    description:
      "Tell The Vertex Technologies your goals and get a tailored AI and automation roadmap within 24 hours. Partner with a team engineered for measurable growth.",
    url: "https://www.thevertextechnologies.com/contact",
    heading: "Get Your Custom AI & Automation Roadmap",
    summary:
      "Connect with our engineering and growth team in DHA Phase 8 Lahore or schedule a strategy audit for your business operations.",
  },
  {
    path: "/book-a-call",
    title: "Book a Free AI Strategy Call | The Vertex Technologies",
    description:
      "Book a free strategy call with The Vertex Technologies and get a tailored AI and automation roadmap within 24 hours. Pick a time and start scaling today.",
    url: "https://www.thevertextechnologies.com/book-a-call",
    heading: "Book a Free AI Strategy Call",
    summary:
      "Direct 1-on-1 strategy call with our leadership to map your lead intake, identify automation bottlenecks, and calculate ROI.",
  },
  {
    path: "/blog",
    title: "Blog | AI, Automation & Growth Insights | The Vertex Technologies",
    description:
      "Practical articles on AI agents, automation, marketing systems and business growth from The Vertex Technologies — actionable insights you can apply today.",
    url: "https://www.thevertextechnologies.com/blog",
    heading: "AI, Automation & Growth Insights",
    summary:
      "Field-tested guides, architectural teardowns, and strategic analysis on deploying AI voice agents, WhatsApp automation, and conversion funnels.",
  },
  {
    path: "/blog/ai-voice-agents-healthcare-clinics",
    title: "AI Voice Agents for Healthcare Clinics: 2026 Guide | The Vertex Technologies",
    description:
      "How US clinics deploy AI voice agents that book appointments and cut no-shows — with real costs, HIPAA and TCPA rules, ROI math, and the 90-day rollout plan.",
    url: "https://www.thevertextechnologies.com/blog/ai-voice-agents-healthcare-clinics",
    type: "article",
    jsonLd: voiceAgentsBlogPostJsonLd,
    heading: "AI Voice Agents for Healthcare Clinics: The Complete 2026 Implementation Guide",
    summary:
      "Comprehensive 4,893-word guide authored by Osama Mahmood on implementing compliant, EHR-integrated AI voice receptionists for US healthcare practices.",
  },
  {
    path: "/blog/what-is-agentic-ai",
    title: "What Is Agentic AI? A Business Owner's Guide 2026 | The Vertex Technologies",
    description:
      "Agentic AI explained for business owners: what \"agentic\" really means, where it makes money, why 40% of projects fail, and how to deploy one that works.",
    url: "https://www.thevertextechnologies.com/blog/what-is-agentic-ai",
    type: "article",
    jsonLd: agenticAiBlogPostJsonLd,
    heading: "What Is Agentic AI? A Business Owner's Guide for 2026",
    summary:
      "Detailed strategic guide explaining autonomous multi-step agents vs. simple chatbots, integration hurdles, and practical business ROI.",
  },
  {
    path: "/blog/ai-booking-automation-aesthetics-clinics-case-study",
    title: "AI Booking Automation for Aesthetics Clinics | The Vertex Technologies",
    description:
      "See how AI booking automation helped an aesthetics clinic capture after-hours leads, boost walk-ins, and hit zero missed bookings in just 72 hours.",
    url: "https://www.thevertextechnologies.com/blog/ai-booking-automation-aesthetics-clinics-case-study",
    type: "article",
    jsonLd: blogPostJsonLd,
    heading: "AI Booking Automation for Aesthetics Clinics: How One Clinic Got More Walk-Ins in 72 Hours",
    summary:
      "Engineering narrative documenting how WhatsApp AI agents triage patient inquiries, answer pricing questions, and automate calendar slot bookings around the clock.",
  },
];

function replaceOrAppend(html, pattern, replacement) {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace("</head>", `${replacement}\n  </head>`);
}

function generateSemanticSsrBody(route) {
  return `
    <header style="padding: 2rem 1.5rem; max-width: 1200px; margin: 0 auto; border-bottom: 1px solid rgba(255,255,255,0.1);">
      <a href="/" style="font-weight: 800; text-decoration: none; font-size: 1.25rem;">The Vertex Technologies</a>
      <nav style="margin-top: 1rem; display: flex; gap: 1rem; flex-wrap: wrap;">
        <a href="/services">Services</a>
        <a href="/ai-solutions">AI Solutions</a>
        <a href="/marketing-systems">Marketing Systems</a>
        <a href="/growth-consulting">Growth Consulting</a>
        <a href="/entrepreneurship-consulting">Entrepreneurship</a>
        <a href="/case-studies">Case Studies</a>
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
    </header>

    <main style="max-width: 900px; margin: 3rem auto; padding: 0 1.5rem;">
      <h1 style="font-size: 2.5rem; line-height: 1.2; font-weight: 800; margin-bottom: 1.5rem;">${route.heading ?? route.title}</h1>
      <p style="font-size: 1.25rem; line-height: 1.6; color: #a1a1aa; margin-bottom: 2rem;">${route.summary ?? route.description}</p>
      
      <section style="margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 2rem;">
        <p style="line-height: 1.7; color: #d4d4d8;">${route.description}</p>
        <div style="margin-top: 2rem;">
          <a href="/contact" style="display: inline-block; padding: 0.75rem 1.5rem; background: #da4838; color: #fff; text-decoration: none; border-radius: 9999px; font-weight: 700;">Connect with The Vertex Technologies</a>
          <a href="/book-a-call" style="display: inline-block; margin-left: 1rem; padding: 0.75rem 1.5rem; border: 1px solid rgba(255,255,255,0.2); color: #fff; text-decoration: none; border-radius: 9999px;">Book a Strategy Call</a>
        </div>
      </section>
    </main>

    <footer style="margin-top: 5rem; padding: 3rem 1.5rem; border-top: 1px solid rgba(255,255,255,0.1); text-align: center; color: #71717a; font-size: 0.875rem;">
      <p>The Vertex Technologies — DHA Phase 8, Lahore, Pakistan | Direct: +92 321 1456419 | thevertextechnologies@gmail.com</p>
      <p style="margin-top: 0.5rem;">&copy; ${new Date().getFullYear()} The Vertex Technologies. All rights reserved.</p>
    </footer>
  `;
}

function generate404Html(template) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>404 - Page Not Found | The Vertex Technologies</title>`);
  html = replaceOrAppend(
    html,
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="The page you are looking for does not exist or has been moved. Visit The Vertex Technologies homepage." />`
  );
  html = replaceOrAppend(
    html,
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="noindex, nofollow" />`
  );

  const body404 = `
    <div style="display: flex; min-height: 100vh; align-items: center; justify-content: center; text-align: center; padding: 2rem; font-family: sans-serif; background: #0b0b0f; color: #fff;">
      <div>
        <h1 style="font-size: 6rem; font-weight: 900; color: #da4838; margin: 0;">404</h1>
        <h2 style="font-size: 2rem; margin: 1rem 0; font-weight: 700;">Page Not Found</h2>
        <p style="color: #a1a1aa; max-width: 480px; margin: 0 auto 2rem; line-height: 1.6;">
          The link you followed may be broken or the page may have been moved.
        </p>
        <a href="/" style="display: inline-block; padding: 0.75rem 2rem; background: #da4838; color: #fff; text-decoration: none; border-radius: 9999px; font-weight: 700;">Return to Homepage</a>
      </div>
    </div>
  `;

  html = html.replace('<div id="root"></div>', `<div id="root">${body404}</div>`);
  return html;
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  const template = await readFile(templatePath, "utf8");

  // Blog routes are generated from src/data/blog.ts so a new post needs no
  // change here. If the data cannot be loaded, buildBlogRouteEntries returns []
  // and the hand-written entries below are used exactly as before.
  const blogRoutes = await buildBlogRouteEntries({
    site: SITE,
    ogImage: OG_IMAGE,
    publisher: PUBLISHER,
    author: AUTHOR_OSAMA,
  });
  const generatedPaths = new Set(blogRoutes.map((r) => r.path));

  const { countryHubs, countryServicePages } = await loadCountryData();

  const countryServiceRoutes = countryServicePages.map((page) => ({
    path: page.path,
    title: page.metaTitle,
    description: page.metaDescription,
    url: `${SITE}${page.path}`,
    bodyHtml: renderCountryServiceHtml(page),
    hreflang: {
      "en-ae": `${SITE}/ae/${page.serviceSlug}`,
      "en-ca": `${SITE}/ca/${page.serviceSlug}`,
      "en-us": `${SITE}/us/${page.serviceSlug}`,
      "x-default": `${SITE}/${page.serviceSlug}`,
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: page.h1,
        description: page.metaDescription,
        provider: PUBLISHER,
        areaServed: page.areaServed,
        url: `${SITE}${page.path}`,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: page.hubLabel, item: `${SITE}${page.hubPath}` },
          { "@type": "ListItem", position: 3, name: page.eyebrow, item: `${SITE}${page.path}` },
        ],
      },
    ],
  }));

  const countryServicePaths = new Set(countryServiceRoutes.map((r) => r.path));

  const enrichedRoutes = routes
    .filter((r) => !generatedPaths.has(r.path) && !countryServicePaths.has(r.path))
    .map((r) => {
      const code = r.path.slice(1);
      const hub = countryHubs[code];
      if (!hub) return r;
      return {
        ...r,
        title: hub.metaTitle,
        description: hub.metaDescription,
        bodyHtml: renderCountryHubHtml(hub),
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: hub.h1,
            description: hub.metaDescription,
            provider: PUBLISHER,
            areaServed: hub.areaServed,
            url: `${SITE}${hub.path}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: hub.name, item: `${SITE}${hub.path}` },
            ],
          },
        ],
      };
    });

  const allRoutes = [...enrichedRoutes, ...blogRoutes, ...countryServiceRoutes];

  console.log(
    `[prerender] ${blogRoutes.length} blog route(s) rendered from blog data, ` +
    `${allRoutes.length} route(s) total.`
  );

  // 1. Prerender all valid routes
  for (const route of allRoutes) {
    const routeDir = route.path === "/" ? distDir : path.join(distDir, route.path.replace(/^\//, ""));
    await mkdir(routeDir, { recursive: true });

    let html = template;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`);
    html = replaceOrAppend(
      html,
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${route.description}" />`
    );
    html = replaceOrAppend(
      html,
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${route.title}" />`
    );
    html = replaceOrAppend(
      html,
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${route.description}" />`
    );
    html = replaceOrAppend(
      html,
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${route.url}" />`
    );
    html = replaceOrAppend(
      html,
      /<meta property="og:type" content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${route.type ?? "website"}" />`
    );
    html = replaceOrAppend(
      html,
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${route.title}" />`
    );
    html = replaceOrAppend(
      html,
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${route.description}" />`
    );
    html = replaceOrAppend(
      html,
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${route.url}" />`
    );

    if (route.hreflang) {
      const hreflangLinks = Object.entries(route.hreflang)
        .map(
          ([language, url]) =>
            `<link rel="alternate" hreflang="${language}" href="${url}" />`
        )
        .join("\n");
      html = html.replace("</head>", `${hreflangLinks}\n  </head>`);
    } else if (["/", "/ae", "/ca", "/us"].includes(route.path)) {
      const hreflangLinks = [
        ["en-ae", `${SITE}/ae`],
        ["en-ca", `${SITE}/ca`],
        ["en-us", `${SITE}/us`],
        ["x-default", `${SITE}/`],
      ]
        .map(
          ([language, url]) =>
            `<link rel="alternate" hreflang="${language}" href="${url}" />`
        )
        .join("\n");
      html = html.replace("</head>", `${hreflangLinks}\n  </head>`);
    }

    if (Array.isArray(route.jsonLd) && route.jsonLd.length > 0) {
      const scripts = route.jsonLd
        .map(
          (obj) =>
            `    <script type="application/ld+json">${JSON.stringify(obj)}</script>`
        )
        .join("\n");
      html = html.replace("</head>", `${scripts}\n  </head>`);
    }

    // Inject crawlable content inside #root for AI crawlers & non-JS bots.
    // Blog routes carry the REAL article body; other routes keep the summary.
    const ssrFallback = route.bodyHtml ?? generateSemanticSsrBody(route);
    html = html.replace('<div id="root"></div>', `<div id="root">${ssrFallback}</div>`);

    const outputPath = route.path === "/" ? templatePath : path.join(routeDir, "index.html");
    await writeFile(outputPath, html, "utf8");
  }

  // 2. Generate dist/404.html
  const html404 = generate404Html(template);
  await writeFile(path.join(distDir, "404.html"), html404, "utf8");

  console.log(`✅ Generated prerendered SEO HTML for ${allRoutes.length} routes with SSR fallback & JSON-LD.`);
  console.log(`✅ Generated dist/404.html for hard HTTP 404 responses.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});