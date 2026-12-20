// Builds robots.txt and sitemaps from the request origin. Used by api/seo.js (Vercel) and vite.config.js (dev).
import { REGIONS, regionById } from "../src/regions.js";

const XML = '<?xml version="1.0" encoding="UTF-8"?>';
const SITEMAP_NS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
const LAST_MOD = new Date().toISOString().slice(0, 10);

const regionPath = (id, path) => (path === "/" ? `/${id}/` : `/${id}${path}`);

function robots(origin) {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    ...REGIONS.map((r) => `Sitemap: ${origin}/${r.id}/sitemap.xml`),
    `Sitemap: ${origin}/global-sitemap.xml`,
    "",
  ].join("\n");
}

function sitemapIndex(origin) {
  const entries = [
    ...REGIONS.map(
      (r) =>
        `  <sitemap>\n    <loc>${origin}/${r.id}/sitemap.xml</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n  </sitemap>`,
    ),
    `  <sitemap>\n    <loc>${origin}/global-sitemap.xml</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n  </sitemap>`,
  ];
  return `${XML}\n<sitemapindex ${SITEMAP_NS}>\n${entries.join("\n")}\n</sitemapindex>\n`;
}

// Each region lists its own pages; content differs per region, so no hreflang alternates.
function regionSitemap(origin, region) {
  const urls = region.pages.map((page) => {
    const isHome = page.path === "/";
    const isAuth = page.slug === "login" || page.slug === "register";
    const priority = isHome ? "1.0" : isAuth ? "0.4" : "0.8";
    const changefreq = isHome || page.slug === "blog" ? "weekly" : "monthly";
    return [
      "  <url>",
      `    <loc>${origin}${regionPath(region.id, page.path)}</loc>`,
      `    <lastmod>${LAST_MOD}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      "  </url>",
    ].join("\n");
  });
  return `${XML}\n<urlset ${SITEMAP_NS}>\n${urls.join("\n")}\n</urlset>\n`;
}

function globalSitemap(origin) {
  return `${XML}\n<urlset ${SITEMAP_NS}>\n  <url>\n    <loc>${origin}/global</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>\n`;
}

// kind: "robots" | "index" | "global" | "region". Returns null for an unknown region.
export function render({ kind, region, origin }) {
  const xml = (body) => ({ type: "application/xml; charset=utf-8", body });
  if (kind === "robots") return { type: "text/plain; charset=utf-8", body: robots(origin) };
  if (kind === "index") return xml(sitemapIndex(origin));
  if (kind === "global") return xml(globalSitemap(origin));
  const match = regionById(region);
  return match ? xml(regionSitemap(origin, match)) : null;
}
