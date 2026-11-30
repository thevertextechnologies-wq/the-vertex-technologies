import osamaCeo from "@/assets/Team  Images/Osama CEO.webp";
import moeedCto from "@/assets/Team  Images/MoeedCTO.webp";
import bilalLead from "@/assets/Team  Images/Bilal Team Lead.webp";

export type TeamMember = {
  name: string;
  role: string;
  accent: string;
  initials: string;
  image?: string;
  linkedin?: string;
  experience: string;
  specialties: string[];
  bio: string;
};

// Order below = display order (Vertex brand color per member).
export const teamMembers: TeamMember[] = [
  {
    name: "Osama Mahmood",
    role: "Founder & CEO",
    accent: "var(--brand-red)",
    initials: "OM",
    image: osamaCeo,
    linkedin: "https://www.linkedin.com/in/iosamarajput/",
    experience: "9+ Years Growth & AI Strategy",
    specialties: ["AI Systems Architecture", "Performance Marketing", "Clinic Growth Systems", "Enterprise Funnels"],
    bio: "9+ years leading digital marketing, AI automation systems, and business growth engines — with six years in executive head-of-department roles. Osama has architected conversion funnels and automated operations across aesthetics and medical clinics, high-volume real estate, packaging e-commerce, and logistics.",
  },
  {
    name: "Moeed Rizwan",
    role: "Co-Founder & CTO",
    accent: "var(--brand-blue)",
    initials: "MR",
    image: moeedCto,
    linkedin: "https://www.linkedin.com/in/moeed-rizwan-126b21392/",
    experience: "Full-Stack AI & Cloud Infrastructure",
    specialties: ["Autonomous Agents", "LLM Orchestration", "API Integration", "High-Availability Systems"],
    bio: "Systems architect and engineering lead at The Vertex Technologies. Moeed specializes in autonomous multi-agent pipelines, telephony & messaging bots (WhatsApp/Voice), real-time webhook routing, and resilient cloud backends that execute mission-critical business logic without downtime.",
  },
  {
    name: "Bilal Ahmad",
    role: "Team Lead",
    accent: "var(--brand-green)",
    initials: "BA",
    image: bilalLead,
    linkedin: "#",
    experience: "Technical Delivery & Sprint Execution",
    specialties: ["Workflow Engineering", "CRM Integration", "Quality Assurance", "Rapid Prototyping"],
    bio: "Leads technical sprint execution and integration testing across client deployments. Bilal oversees end-to-end reliability for custom automation pipelines, ensuring data accuracy, speed-to-lead execution, and seamless interoperability with client CRMs and scheduling software.",
  },
];
