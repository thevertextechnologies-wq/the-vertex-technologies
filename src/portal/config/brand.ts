/**
 * Vertex Workspace brand system — single source of truth for names, colours and copy.
 * Colours are mirrored as CSS tokens in src/portal/portal.css (@theme).
 */
export const brand = {
  product: "Vertex Workspace",
  shortName: "Vertex",
  assistant: "Vertex AI",
  tagline: "The AI operating system for your workforce.",
  heroLine: "Every team. Every branch. One smart system.",
  company: "The Vertex Technologies",
  companyShort: "Vertex",
  motto: "AI · Automation · Growth",
  contact: { phone: "+92 321 1456419", email: "thevertextechnologies@gmail.com" },
  logo: "/brand/vertex-icon.png",
  colors: {
    navy: "#1a1f29", // Vertex charcoal — primary ink (token name kept from the ported design system)
    navyDeep: "#0f131a",
    gold: "#da4838", // Vertex brand red — accent / interactive
    goldSoft: "#fbe9e6",
    success: "#6da643", // Vertex green
    danger: "#da4838",
  },
} as const;

/** The six core modules + AI layer, with their brand names (proposal p.8). */
export const modules = {
  shifts: { name: "Vertex Shifts", label: "Scheduler & Attendance" },
  people: { name: "Vertex People", label: "HR Management" },
  insights: { name: "Vertex Insights", label: "Analytics" },
  academy: { name: "Vertex Academy", label: "eLearning" },
  connect: { name: "Vertex Connect", label: "News & Communication" },
  pulse: { name: "Vertex Pulse", label: "Feedback & Reviews" },
} as const;

export type ModuleKey = keyof typeof modules;
