/**
 * seo-check.mjs — acceptance test. Run: node scripts/seo-check.mjs
 * Optionally against a preview build: node scripts/seo-check.mjs https://<preview>.vercel.app
 */
const base = process.argv[2]?.replace(/\/$/, "") || "https://www.thevertextechnologies.com";

const paths = [
    "/",
    "/blog/what-is-agentic-ai",
    "/blog/ai-voice-agents-healthcare-clinics",
    "/blog/ai-booking-automation-aesthetics-clinics-case-study",
];

const MIN_WORDS_BLOG = 1000;

let failed = 0;

for (const p of paths) {
    const url = base + p;
    let html;
    try {
        html = await fetch(url).then((r) => r.text());
    } catch (e) {
        console.log("ERROR".padEnd(6), p, "-", e.message);
        failed++;
        continue;
    }

    const text = html
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/<style[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const words = text.split(" ").length;
    const h2 = (html.match(/<h2[\s>]/gi) || []).length;
    const canonical = (html.match(/rel=["']canonical["']/gi) || []).length;
    const isBlog = p.startsWith("/blog/");
    const ok = canonical === 1 && (!isBlog || (words >= MIN_WORDS_BLOG && h2 >= 5));

    if (!ok) failed++;

    console.log(
        (ok ? "PASS" : "FAIL").padEnd(6),
        "words:", String(words).padStart(5),
        " h2:", String(h2).padStart(3),
        " canonical:", canonical,
        " ", p
    );
}

console.log(failed === 0 ? "\nAll checks passed." : `\n${failed} check(s) failed.`);
process.exitCode = failed === 0 ? 0 : 1;