// Replaces Next's app/sitemap.ts + app/robots.ts. Runs after `vite build`
// and reads the same route lists that drive the nav/footer, so the sitemap
// can't drift from the UI. Needs Node 22.18+ (native TypeScript stripping).
import { writeFileSync } from "node:fs";
import { navLinks, legalLinks } from "../src/lib/content/company.ts";

const siteUrl = (process.env.VITE_SITE_URL || "https://www.example.com").replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);
const paths = [...new Set([...navLinks, ...legalLinks].map((l) => l.href))];

const urls = paths
  .map(
    (p) => `  <url>
    <loc>${siteUrl}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${p === "/" ? "1.0" : "0.6"}</priority>
  </url>`,
  )
  .join("\n");

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`sitemap.xml (${paths.length} URLs) and robots.txt written for ${siteUrl}`);
