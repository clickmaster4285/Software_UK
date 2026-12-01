// app/sitemap-erp.xml/route.js
// Sitemap of pages published in the ERP (Page Creation), listed in the
// sitemap index written by scripts/generate-sitemaps.js. Every published,
// indexable ERP page is listed here and in no other sitemap: the category
// sitemaps (sitemap-main.xml, sitemap-services.xml, sitemap-<category>.xml)
// are static files written after the build from code-owned data only, so they
// can't list ERP pages that are published later.
// Left out: noindex pages, invalid slugs, slugs owned by the site's own
// service pages (already in the static sitemaps, and they always render the
// code-owned page), redirect sources and pages deleted through ERP Page
// Delete Requests (they answer 410, see proxy.js).
import { absoluteUrl, getCmsPages, isCmsSlug } from "@/lib/cms";
import { getDeletedPaths } from "@/lib/erp-deleted-pages";
import { getServiceData } from "@/data/main-services";
import { getServicePage } from "@/data/sub-services";
import { industrySlugRedirects } from "@/data/industry-slug-redirects";

// Safety net only: ERP publishes expire it via /api/erp-revalidate.
export const revalidate = 300;

const escapeXml = (s) =>
  s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);

// Redirect sources from next.config.mjs (exact paths only).
const REDIRECT_SOURCES = new Set(
  [
    "/contact-us",
    "/software-solutions",
    "/cloud-devops",
    "/testing-qa",
    "/blockchain-web3",
    "/support-outsourcing",
    ...industrySlugRedirects.map((r) => r.source),
  ].map((s) => s.toLowerCase()),
);
const REDIRECT_PREFIXES = ["/cloud-devops/", "/testing-qa/", "/blockchain-web3/", "/support-outsourcing/"];

function codeOwned(slug) {
  const [first, second, ...rest] = slug.split("/").filter(Boolean);
  if (rest.length) return false;
  if (!second) return !!getServiceData(first);
  return getServicePage(second)?.categorySlug === first;
}

const isRedirect = (slug) => REDIRECT_SOURCES.has(slug) || REDIRECT_PREFIXES.some((p) => slug.startsWith(p));

/** "YYYY-MM-DD" from updatedAt, else publishedAt, else "" (no <lastmod>). */
function lastmod(page) {
  for (const value of [page.updatedAt, page.publishedAt]) {
    const time = Date.parse(value);
    if (!Number.isNaN(time)) return new Date(time).toISOString().slice(0, 10);
  }
  return "";
}

export async function GET() {
  const [pages, deleted] = await Promise.all([getCmsPages(), getDeletedPaths()]);
  const seen = new Set();
  const urls = pages
    .filter((p) => !p.noindex && isCmsSlug(p.slug) && !codeOwned(p.slug) && !isRedirect(p.slug) && !deleted.has(p.slug))
    .filter((p) => (seen.has(p.slug) ? false : seen.add(p.slug)))
    .map((p) => {
      const date = lastmod(p);
      return `  <url>\n    <loc>${escapeXml(absoluteUrl(p.slug))}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ""}\n  </url>`;
    });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
