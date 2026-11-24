// app/sitemap-erp.xml/route.js
// Sitemap of pages published in the ERP (Page Creation), listed in the
// sitemap index written by scripts/generate-sitemaps.js. Pages marked noindex
// and slugs owned by the site's own service pages are left out (those URLs are
// already in the other sitemaps and always render the code-owned page).
import { absoluteUrl, getCmsPages, isCmsSlug } from "@/lib/cms";
import { getServiceData } from "@/data/main-services";
import { getServicePage } from "@/data/sub-services";

// Safety net only: ERP publishes expire it via /api/erp-revalidate.
export const revalidate = 300;

const escapeXml = (s) =>
  s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);

function codeOwned(slug) {
  const [first, second, ...rest] = slug.split("/").filter(Boolean);
  if (rest.length) return false;
  if (!second) return !!getServiceData(first);
  return getServicePage(second)?.categorySlug === first;
}

export async function GET() {
  const seen = new Set();
  const urls = (await getCmsPages())
    .filter((p) => !p.noindex && isCmsSlug(p.slug) && !codeOwned(p.slug))
    .filter((p) => (seen.has(p.slug) ? false : seen.add(p.slug)))
    .map((p) => {
      const lastmod = Number.isNaN(Date.parse(p.publishedAt)) ? "" : `\n    <lastmod>${new Date(p.publishedAt).toISOString()}</lastmod>`;
      return `  <url>\n    <loc>${escapeXml(absoluteUrl(p.slug))}</loc>${lastmod}\n  </url>`;
    });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
