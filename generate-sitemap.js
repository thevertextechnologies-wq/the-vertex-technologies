import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const HOSTNAME = "https://www.thevertextechnologies.com";

const SITEMAP_ROUTES = [
  { url: "/", priority: "1.0", changefreq: "weekly" },
  { url: "/ae", priority: "0.8", changefreq: "weekly" },
  { url: "/ca", priority: "0.8", changefreq: "weekly" },
  { url: "/us", priority: "0.8", changefreq: "weekly" },
  { url: "/services", priority: "0.9", changefreq: "weekly" },
  { url: "/ai-solutions", priority: "0.9", changefreq: "weekly" },
  { url: "/marketing-systems", priority: "0.8", changefreq: "weekly" },
  { url: "/growth-consulting", priority: "0.8", changefreq: "weekly" },
  { url: "/entrepreneurship-consulting", priority: "0.8", changefreq: "weekly" },
  { url: "/case-studies", priority: "0.8", changefreq: "weekly" },
  { url: "/case-studies/ai-reception-aesthetic-clinic", priority: "0.8", changefreq: "monthly" },
  { url: "/case-studies/dha-lahore-aesthetics-clinic", priority: "0.8", changefreq: "monthly" },
  { url: "/portfolio", priority: "0.8", changefreq: "weekly" },
  { url: "/blog", priority: "0.8", changefreq: "weekly" },
  { url: "/blog/ai-voice-agents-healthcare-clinics", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/what-is-agentic-ai", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/ai-booking-automation-aesthetics-clinics-case-study", priority: "0.8", changefreq: "monthly" },
  { url: "/about", priority: "0.8", changefreq: "monthly" },
  { url: "/the-vertex-institute", priority: "0.8", changefreq: "weekly" },
  { url: "/resources", priority: "0.7", changefreq: "weekly" },
  { url: "/contact", priority: "0.8", changefreq: "monthly" },
  { url: "/book-a-call", priority: "0.8", changefreq: "monthly" },
  { url: "/ae", priority: "0.9", changefreq: "weekly" },
  { url: "/ae/ai-solutions", priority: "0.8", changefreq: "weekly" },
  { url: "/ae/marketing-systems", priority: "0.8", changefreq: "weekly" },
  { url: "/ae/growth-consulting", priority: "0.8", changefreq: "weekly" },
  { url: "/ae/entrepreneurship-consulting", priority: "0.8", changefreq: "weekly" },
  { url: "/real-estate-crm-dubai", priority: "0.9", changefreq: "weekly" },
  { url: "/ca", priority: "0.9", changefreq: "weekly" },
  { url: "/ca/ai-solutions", priority: "0.8", changefreq: "weekly" },
  { url: "/ca/marketing-systems", priority: "0.8", changefreq: "weekly" },
  { url: "/ca/growth-consulting", priority: "0.8", changefreq: "weekly" },
  { url: "/ca/entrepreneurship-consulting", priority: "0.8", changefreq: "weekly" },
  { url: "/us", priority: "0.9", changefreq: "weekly" },
  { url: "/us/ai-solutions", priority: "0.8", changefreq: "weekly" },
  { url: "/us/marketing-systems", priority: "0.8", changefreq: "weekly" },
  { url: "/us/growth-consulting", priority: "0.8", changefreq: "weekly" },
  { url: "/us/entrepreneurship-consulting", priority: "0.8", changefreq: "weekly" },
];

function generateSitemapXml(urls) {
  const today = new Date().toISOString().split("T")[0];

  const urlEntries = urls
    .map(({ url, priority, changefreq }) => {
      return `  <url>
    <loc>${HOSTNAME}${url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq ?? "weekly"}</changefreq>
    <priority>${priority ?? "0.8"}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
}

function main() {
  const xml = generateSitemapXml(SITEMAP_ROUTES);
  const outPath = join(__dirname, "public/sitemap.xml");
  writeFileSync(outPath, xml, "utf-8");

  console.log(`✅ Sitemap successfully generated at public/sitemap.xml with live lastmod.`);
  console.log(`   ${SITEMAP_ROUTES.length} URLs indexed.`);
}

main();
