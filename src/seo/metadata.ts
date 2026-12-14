export type SeoMeta = {
  title: string;
  description: string;
  url: string;
};

export const SITE_URL = "https://www.thevertextechnologies.com";
export const SITE_NAME = "The Vertex Technologies";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

type MetaTag =
  | { name: string; content: string }
  | { property: string; content: string };

export type SeoHeadInput = {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
};

/**
 * Single source of truth for a route's <head>. Guarantees every page ships a
 * consistent, complete set of technical-SEO tags: description, robots,
 * canonical, Open Graph and Twitter cards.
 */
export function buildSeoHead(input: SeoHeadInput) {
  const {
    title,
    description,
    url,
    image = DEFAULT_OG_IMAGE,
    type = "website",
    publishedTime,
    modifiedTime,
    author,
  } = input;

  const meta: MetaTag[] = [
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];

  if (type === "article") {
    if (publishedTime) meta.push({ property: "article:published_time", content: publishedTime });
    if (modifiedTime) meta.push({ property: "article:modified_time", content: modifiedTime });
    if (author) meta.push({ property: "article:author", content: author });
  }

  return {
    title,
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

export const ROUTE_META: Record<string, SeoMeta> = {
  "/": {
    title: "AI Automation & Growth Agency | The Vertex Technologies",
    description:
      "The Vertex Technologies engineers AI agents, automation and marketing systems that remove bottlenecks and turn companies into scalable revenue engines.",
    url: `${SITE_URL}/`,
  },
  "/ae": {
    title: "AI Automation & Growth Systems in Dubai, UAE | The Vertex Technologies",
    description:
      "AI automation, real estate CRM integration, performance marketing and growth consulting for Dubai and UAE businesses.",
    url: `${SITE_URL}/ae`,
  },
  "/ca": {
    title: "AI Automation & Growth Systems in Canada | The Vertex Technologies",
    description:
      "Practical AI automation, marketing systems and growth consulting for Canadian businesses navigating regional markets, rising acquisition costs and lean teams.",
    url: `${SITE_URL}/ca`,
  },
  "/us": {
    title: "AI Automation & Performance Marketing, USA | Vertex",
    description:
      "AI agents and performance marketing for US service businesses — faster lead response, more booked appointments, and reporting that reaches revenue.",
    url: `${SITE_URL}/us`,
  },
  "/ae/ai-solutions": {
    title: "AI Automation & Agents in Dubai, UAE | The Vertex Technologies",
    description:
      "Custom WhatsApp and voice AI agents for Dubai brokerages, tourism operators and advisory firms — instant qualification and 24/7 booking.",
    url: `${SITE_URL}/ae/ai-solutions`,
  },
  "/ae/marketing-systems": {
    title: "Performance Marketing Systems, UAE | The Vertex Technologies",
    description:
      "Search, paid social and conversion funnels for UAE businesses — measured against qualified pipeline and closed revenue, not vanity clicks.",
    url: `${SITE_URL}/ae/marketing-systems`,
  },
  "/ae/growth-consulting": {
    title: "Business Growth Consulting, UAE | The Vertex Technologies",
    description:
      "Operational SOPs, SLA tracking and revenue systems for scaling Dubai and UAE service companies without adding operational chaos.",
    url: `${SITE_URL}/ae/growth-consulting`,
  },
  "/ae/entrepreneurship-consulting": {
    title: "Entrepreneurship Consulting, UAE | The Vertex Technologies",
    description:
      "Startup launch frameworks, offer validation and lean AI operations for founders launching or expanding in Dubai and the UAE.",
    url: `${SITE_URL}/ae/entrepreneurship-consulting`,
  },
  "/ca/ai-solutions": {
    title: "AI Automation & Agents, Canada | The Vertex Technologies",
    description:
      "CASL-aware AI agents and workflow automation for Canadian service businesses — instant lead response, qualification, and calendar booking.",
    url: `${SITE_URL}/ca/ai-solutions`,
  },
  "/ca/marketing-systems": {
    title: "Digital Marketing Systems, Canada | The Vertex Technologies",
    description:
      "CASL-compliant search, paid media and content pipelines built to work across Canadian provinces with clear revenue attribution.",
    url: `${SITE_URL}/ca/marketing-systems`,
  },
  "/ca/growth-consulting": {
    title: "Business Growth Consulting, Canada | The Vertex Technologies",
    description:
      "The operating layer a lean Canadian team needs before adding headcount — SOPs, CRM workflows, and revenue reporting.",
    url: `${SITE_URL}/ca/growth-consulting`,
  },
  "/ca/entrepreneurship-consulting": {
    title: "Entrepreneurship Consulting, Canada | The Vertex Technologies",
    description:
      "For Canadian founders: validate your offer, build one funnel that works, and keep burn low with lean automation.",
    url: `${SITE_URL}/ca/entrepreneurship-consulting`,
  },
  "/us/ai-solutions": {
    title: "AI Automation & Voice Agents, USA | The Vertex Technologies",
    description:
      "Independent AI voice and messaging reception for US clinics, med spas and service businesses — faster response, more booked appointments.",
    url: `${SITE_URL}/us/ai-solutions`,
  },
  "/us/marketing-systems": {
    title: "Performance Marketing Systems, USA | The Vertex Technologies",
    description:
      "US performance marketing measured against booked appointments and closed revenue — not cost per lead or vanity clicks.",
    url: `${SITE_URL}/us/marketing-systems`,
  },
  "/us/growth-consulting": {
    title: "Business Growth Consulting, USA | The Vertex Technologies",
    description:
      "Standardize intake, follow-up and reporting across every US location so performance is predictable and scalable.",
    url: `${SITE_URL}/us/growth-consulting`,
  },
  "/us/entrepreneurship-consulting": {
    title: "Entrepreneurship Consulting, USA | The Vertex Technologies",
    description:
      "For US founders: validate your offer, build one high-converting funnel, and automate intake from day one.",
    url: `${SITE_URL}/us/entrepreneurship-consulting`,
  },
  "/about": {
    title: "Meet the Team | The Vertex Technologies",
    description:
      "Meet the team behind The Vertex Technologies — the people engineering AI agents, automation and growth systems for ambitious businesses.",
    url: `${SITE_URL}/about`,
  },
  "/ai-solutions": {
    title: "Custom AI Agents & Automation | The Vertex Technologies",
    description:
      "The Vertex Technologies builds custom AI agents for sales, support and operations that run 24/7, cut manual workload and scale your business intelligently.",
    url: `${SITE_URL}/ai-solutions`,
  },
  "/services": {
    title: "AI, Automation & Growth Services | The Vertex Technologies",
    description:
      "The Vertex Technologies delivers full-stack AI, automation, performance marketing and growth consulting to help companies scale operations and revenue.",
    url: `${SITE_URL}/services`,
  },
  "/marketing-systems": {
    title: "Performance Marketing Systems | The Vertex Technologies",
    description:
      "The Vertex Technologies engineers performance marketing systems that attract, nurture and convert qualified leads into predictable pipeline and revenue.",
    url: `${SITE_URL}/marketing-systems`,
  },
  "/growth-consulting": {
    title: "AI-Driven Growth Consulting | The Vertex Technologies",
    description:
      "The Vertex Technologies offers AI-driven growth consulting that turns messy operations into scalable systems, with expert roadmaps for long-term results.",
    url: `${SITE_URL}/growth-consulting`,
  },
  "/entrepreneurship-consulting": {
    title: "Entrepreneurship Consulting & Startup Advisory | The Vertex Technologies",
    description:
      "Strategic entrepreneurship consulting for founders and startups — business model validation, launch frameworks, founder productivity, and go-to-market execution.",
    url: `${SITE_URL}/entrepreneurship-consulting`,
  },
  "/real-estate-crm-dubai": {
    title: "Real Estate CRM for Dubai Brokerages | The Vertex Technologies",
    description:
      "CRM integration for Dubai brokerages — Property Finder, Bayut and Dubizzle feeds, Trakheesi permit control, WhatsApp logging and off-plan payment plans.",
    url: `${SITE_URL}/real-estate-crm-dubai`,
  },
  "/case-studies": {
    title: "AI Automation Case Studies | The Vertex Technologies",
    description:
      "See how The Vertex Technologies uses AI agents, automation and marketing systems to cut manual work, grow pipeline and deliver measurable client results.",
    url: `${SITE_URL}/case-studies`,
  },
  "/case-studies/dha-lahore-aesthetics-clinic": {
    title: "DHA Lahore Aesthetics Clinic WhatsApp AI Agent | The Vertex Technologies",
    description:
      "Case study: how The Vertex Technologies deployed a WhatsApp AI Agent in 72 hours for a DHA Lahore aesthetics clinic — more walk-ins, zero after-hours missed bookings.",
    url: `${SITE_URL}/case-studies/dha-lahore-aesthetics-clinic`,
  },
  "/case-studies/ai-reception-aesthetic-clinic": {
    title:
      "AI Voice + WhatsApp Reception for a U.S. Aesthetic Clinic — Case Study | The Vertex Technologies",
    description:
      "How a multi-location Austin aesthetic clinic replaced slow, manual lead intake with an always-on AI reception and speed-booking system across voice and WhatsApp.",
    url: `${SITE_URL}/case-studies/ai-reception-aesthetic-clinic`,
  },
  "/portfolio": {
    title: "AI & Automation Portfolio | The Vertex Technologies",
    description:
      "Explore The Vertex Technologies portfolio of AI, automation and marketing projects engineered to help ambitious companies scale and grow revenue faster.",
    url: `${SITE_URL}/portfolio`,
  },
  "/resources": {
    title: "AI & Automation Playbooks | The Vertex Technologies",
    description:
      "Practical, expert-authored playbooks, guides and research from The Vertex Technologies to help you put AI, automation and growth systems to work.",
    url: `${SITE_URL}/resources`,
  },
  "/the-vertex-institute": {
    title: "AI & Automation Training | The Vertex Technologies",
    description:
      "The Vertex Institute, by The Vertex Technologies, equips founders and teams with expert AI, automation and growth training, frameworks and research.",
    url: `${SITE_URL}/the-vertex-institute`,
  },
  "/contact": {
    title: "Contact The Vertex Technologies | Get Your Roadmap",
    description:
      "Tell The Vertex Technologies your goals and get a tailored AI and automation roadmap within 24 hours. Partner with a team engineered for measurable growth.",
    url: `${SITE_URL}/contact`,
  },
  "/book-a-call": {
    title: "Book a Free AI Strategy Call | The Vertex Technologies",
    description:
      "Book a free strategy call with The Vertex Technologies and get a tailored AI and automation roadmap within 24 hours. Pick a time and start scaling today.",
    url: `${SITE_URL}/book-a-call`,
  },
  "/blog": {
    title: "Blog | AI, Automation & Growth Insights | The Vertex Technologies",
    description:
      "Practical articles on AI agents, automation, marketing systems and business growth from The Vertex Technologies — actionable insights you can apply today.",
    url: `${SITE_URL}/blog`,
  },
  "/blog/ai-voice-agents-healthcare-clinics": {
    title: "AI Voice Agents for Healthcare Clinics: 2026 Guide | The Vertex Technologies",
    description:
      "How US clinics deploy AI voice agents that book appointments and cut no-shows — with real costs, HIPAA and TCPA rules, ROI math, and the 90-day rollout plan.",
    url: `${SITE_URL}/blog/ai-voice-agents-healthcare-clinics`,
  },
  "/blog/what-is-agentic-ai": {
    title: "What Is Agentic AI? A Business Owner's Guide 2026 | The Vertex Technologies",
    description:
      "Agentic AI explained for business owners: what \"agentic\" really means, where it makes money, why 40% of projects fail, and how to deploy one that works.",
    url: `${SITE_URL}/blog/what-is-agentic-ai`,
  },
  "/blog/ai-booking-automation-aesthetics-clinics-case-study": {
    title: "AI Booking Automation for Aesthetics Clinics | The Vertex Technologies",
    description:
      "See how AI booking automation helped an aesthetics clinic capture after-hours leads, boost walk-ins, and hit zero missed bookings in just 72 hours.",
    url: `${SITE_URL}/blog/ai-booking-automation-aesthetics-clinics-case-study`,
  },
};

export function getRouteMeta(pathname: string): SeoMeta {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "") || "/";
  if (ROUTE_META[normalized]) {
    return ROUTE_META[normalized];
  }

  // Handle dynamic /blog/:slug if a post is added later
  const blogMatch = normalized.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    return {
      title: `${slug.replace(/-/g, " ")} | ${SITE_NAME}`,
      description: "Practical insights on AI agents, automation, and scalable growth systems from The Vertex Technologies.",
      url: `${SITE_URL}/blog/${slug}`,
    };
  }

  return ROUTE_META["/"];
}