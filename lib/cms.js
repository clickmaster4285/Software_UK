// lib/cms.js
// Server-only client for the ClickMasters ERP CMS public (read-only) API:
// pages *created* in the ERP Page Creation module. Edits to existing pages
// (ERP Page Editing) live in lib/erp-edits.js.
//
// The public API only ever returns the *published* snapshot of a page, so
// drafts / unpublished pages come back as 404 and are never rendered here.
import "server-only";
import { unstable_cache } from "next/cache";
import { siteConfig } from "@/app/metadata-config";
import { getDeletedPaths } from "@/lib/erp-deleted-pages";
/** ERP backend base URL (server-only; never a NEXT_PUBLIC_ variable). */
// Public read-only API, so it defaults to the production ERP everywhere (as in
// next.config.mjs, which allows its /uploads images); set it to point elsewhere.
export const CMS_API_URL = (process.env.CMS_API_URL || "https://apierp.clickmasters.pk").replace(/\/+$/, "");
/** The domain this site is registered under in the ERP. */
export const CMS_SITE_DOMAIN = (process.env.CMS_SITE_DOMAIN ?? "clickmasterssoftwaredevelopmentcompany.co.uk")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");
/** Cache tag expired by /api/erp-revalidate when the ERP publishes. */
export const CMS_CACHE_TAG = "cms-page";
// Safety net only: publishes expire the cache immediately through
// /api/erp-revalidate. This bounds staleness if that webhook is not configured.
export const CMS_REVALIDATE_SECONDS = 300;
const CMS_TIMEOUT_MS = 5000;
// Same format the ERP stores (validSlug): "/segment" or "/nested/segment".
const SLUG_REGEX = /^(\/[a-z0-9_-]+)+$/;
const MAX_SLUG_LENGTH = 512;
export const isCmsSlug = (slug) => slug.length <= MAX_SLUG_LENGTH && SLUG_REGEX.test(slug);
export const cmsBaseUrl = () => `${CMS_API_URL}/public/${encodeURIComponent(CMS_SITE_DOMAIN)}`;
/**
 * Fetches one published page by slug (e.g. "/winter-packages").
 * Returns null when the page doesn't exist / isn't published, or when the
 * ERP is unreachable — callers show the normal not-found page in both cases,
 * so an ERP outage never crashes the site (or a build).
 */
export async function getCmsPage(slug) {
    if (!isCmsSlug(slug))
        return null;
    if (!CMS_API_URL) {
        console.error("[cms] CMS_API_URL is not set");
        return null;
    }
    try {
        return await fetchCmsPageCached(slug);
    }
    catch (error) {
        console.error(`[cms] failed to fetch page ${slug}:`, error instanceof Error ? error.message : error);
        return null;
    }
}
async function fetchCmsPage(slug) {
    // slug is validated by SLUG_REGEX, so it is safe to append as a path.
    const url = `${cmsBaseUrl()}/pages${slug}`;
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(CMS_TIMEOUT_MS) });
    if (res.status === 404) {
        // "Website not found" is a configuration problem, not a missing page:
        // throw so it is logged and never cached as a legitimate 404.
        const body = (await res.json().catch(() => null));
        if (body?.message === "Website not found")
            throw new Error(`${CMS_SITE_DOMAIN} is not registered/active in the ERP`);
        return null;
    }
    if (!res.ok)
        throw new Error(`${url} responded ${res.status}`);
    const json = (await res.json());
    const page = parsePage(json?.data?.page);
    if (!page)
        throw new Error(`${url} returned an invalid page payload`);
    return page;
}
// unstable_cache (not fetch's own cache) so that a 404 is cached too:
// fetch only caches 200s, which would keep serving an unpublished page from
// the stale cache forever. Outages throw instead of returning, so they are
// never cached and a revalidation during an outage keeps the last good copy.
const fetchCmsPageCached = process.env.NODE_ENV === "development"
    ? fetchCmsPage
    : unstable_cache(fetchCmsPage, ["cms-page", CMS_SITE_DOMAIN], {
        revalidate: CMS_REVALIDATE_SECONDS,
        tags: [CMS_CACHE_TAG],
    });
async function fetchCmsPages() {
    const url = `${cmsBaseUrl()}/pages`;
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(CMS_TIMEOUT_MS) });
    if (!res.ok)
        throw new Error(`${url} responded ${res.status}`);
    const json = (await res.json());
    const pages = json?.data?.pages;
    if (!Array.isArray(pages))
        return [];
    return pages.map(obj).map((p) => ({
        title: str(p.title),
        slug: str(p.slug),
        pageType: str(p.pageType),
        publishedAt: str(p.publishedAt),
        updatedAt: str(p.updatedAt),
        noindex: p.noindex === true,
    }));
}
const fetchCmsPagesCached = process.env.NODE_ENV === "development"
    ? fetchCmsPages
    : unstable_cache(fetchCmsPages, ["cms-pages", CMS_SITE_DOMAIN], {
        revalidate: CMS_REVALIDATE_SECONDS,
        tags: [CMS_CACHE_TAG],
    });
/** All published ERP pages (for the sitemap). Empty on any error. */
export async function getCmsPages() {
    if (!CMS_API_URL)
        return [];
    try {
        return await fetchCmsPagesCached();
    }
    catch (error) {
        console.error("[cms] failed to list pages:", error instanceof Error ? error.message : error);
        return [];
    }
}
/* ---------------------------- live preview ---------------------------- */
// The ERP page editor's unsaved draft, shown by /erp-preview inside the ERP.
const PREVIEW_TOKEN_REGEX = /^[a-f0-9]{48}$/;
export const isPreviewToken = (token) => typeof token === "string" && PREVIEW_TOKEN_REGEX.test(token);
/**
 * Draft page for a preview token, never cached. null when the token is
 * invalid, unknown or expired, or when the ERP is unreachable.
 */
export async function getCmsPreview(token) {
    if (!isPreviewToken(token) || !CMS_API_URL)
        return null;
    const url = `${cmsBaseUrl()}/preview/${token}`;
    try {
        const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(CMS_TIMEOUT_MS) });
        if (!res.ok)
            return null;
        const json = await res.json();
        return parsePage(json?.data?.page);
    }
    catch (error) {
        console.error("[cms] failed to fetch preview:", error instanceof Error ? error.message : error);
        return null;
    }
}
/* ------------------------------ blog index ----------------------------- */
const BLOG_TYPES = new Set(["blog", "article", "post", "news"]);
/**
 * Published ERP blog pages as cards for the site's blog listing, newest
 * first. Card image/excerpt come from each page (cached with the cms-page tag).
 */
export async function getCmsBlogCards() {
    // Pages deleted through ERP Page Delete Requests answer 410: never list them.
    const deleted = await getDeletedPaths();
    const pages = (await getCmsPages())
        .filter((p) => BLOG_TYPES.has(p.pageType.toLowerCase()) && !p.noindex && isCmsSlug(p.slug) && !deleted.has(p.slug.toLowerCase()))
        .sort((a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0))
        .slice(0, 60);
    const full = await Promise.all(pages.map((p) => getCmsPage(p.slug)));
    return full.filter(Boolean).map((page) => {
        const hero = page.sections.find((s) => s.type === "hero")?.content ?? {};
        const image = [page.featuredImage, page.seo.ogImage, str(hero.image), str(hero.backgroundImage)].find((v) => isHttpUrl(v) || (v.startsWith("/") && !v.startsWith("//"))) ?? "";
        return {
            title: page.title || page.seo.title,
            slug: page.slug,
            excerpt: page.seo.metaDescription || fallbackDescription(page),
            image,
            publishedAt: page.publishedAt,
        };
    });
}
/* ------------------------------ metadata ------------------------------ */
const isHttpUrl = (v) => /^https?:\/\//i.test(v);
/** This site's origin, e.g. "https://clickmasterssoftwaredevelopmentcompany.co.uk". */
export const getSiteOrigin = () => siteConfig.url.replace(/\/+$/, "");
/** Absolute URL on this site for a path ("/" → origin without trailing slash). */
export function absoluteUrl(path) {
    if (isHttpUrl(path))
        return path;
    return path === "/" || !path ? getSiteOrigin() : `${getSiteOrigin()}${path.startsWith("/") ? path : `/${path}`}`;
}
/** Page metadata in the same shape as app/metadata-config.js (metadataConfig.serviceDetail). */
function createPageMetadata({ title, description, canonicalPath, keywords, ogImage, ogType, publishedTime, noindex }) {
    const url = absoluteUrl(canonicalPath);
    const images = ogImage ? [absoluteUrl(ogImage)] : undefined;
    return {
        // The ERP title is final: no " | Clickmasters" suffix is added.
        title: { absolute: title },
        description,
        // null: no keywords tag at all, instead of inheriting the site-wide ones.
        keywords: keywords?.length ? keywords.join(", ") : null,
        alternates: { canonical: url },
        robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
        openGraph: {
            title,
            description,
            url,
            siteName: siteConfig.name,
            locale: "en_GB",
            type: ogType,
            ...(publishedTime ? { publishedTime } : {}),
            ...(images ? { images } : {}),
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            ...(images ? { images } : {}),
        },
    };
}
/** Canonical path from the ERP value, only when it points at this site. */
function canonicalPath(value, fallback) {
    if (!value)
        return fallback;
    if (value.startsWith("/") && !value.startsWith("//"))
        return isCmsSlug(value) || value === "/" ? value : fallback;
    try {
        const url = new URL(value);
        const site = new URL(getSiteOrigin());
        const host = url.hostname.replace(/^www\./, "");
        return host === site.hostname && (url.protocol === "https:" || url.protocol === "http:") ? url.pathname : fallback;
    }
    catch {
        return fallback;
    }
}
/** First hero/text copy on the page, trimmed to a meta-description length. */
function fallbackDescription(page) {
    for (const section of page.sections) {
        const c = section.content;
        const text = [c.description, c.body, c.bodyHtml]
            .map((v) => (typeof v === "string" ? v.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : ""))
            .find((v) => v.length >= 40);
        if (text)
            return text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, "")}…`;
    }
    return "";
}
/** Next.js metadata built from the page's ERP SEO fields, in the site's SEO format. */
export function buildCmsMetadata(page) {
    if (!page)
        return { title: "Page Not Found", robots: { index: false, follow: true } };
    const { seo } = page;
    const title = seo.title || page.title;
    // Never inherit the site-wide default description (duplicate across pages):
    // fall back to the page's own opening copy.
    const description = seo.metaDescription || fallbackDescription(page);
    const heroImage = page.sections.find((s) => s.type === "hero")?.content;
    const ogImageSource = [seo.ogImage, page.featuredImage, str(heroImage?.image), str(heroImage?.backgroundImage)].find((v) => isHttpUrl(v) || (v.startsWith("/") && !v.startsWith("//")));
    const isArticle = page.pageType === "blog";
    const noindex = /noindex/i.test(seo.robots);
    const metadata = createPageMetadata({
        title,
        description,
        path: page.slug,
        canonicalPath: canonicalPath(seo.canonicalUrl, page.slug),
        keywords: pageKeywords(page),
        ogImage: ogImageSource,
        ogType: isArticle ? "article" : "website",
        publishedTime: isArticle ? page.publishedAt || undefined : undefined,
        noindex,
    });
    if (!description)
        delete metadata.description;
    const ogTitle = seo.ogTitle || title;
    const ogDescription = seo.ogDescription || description || undefined;
    metadata.openGraph = { ...metadata.openGraph, title: ogTitle, description: ogDescription };
    metadata.twitter = {
        ...metadata.twitter,
        title: ogTitle,
        description: ogDescription,
        ...(/^@?\w{1,15}$/.test(seo.twitterHandle)
            ? { site: seo.twitterHandle.startsWith("@") ? seo.twitterHandle : `@${seo.twitterHandle}` }
            : {}),
    };
    if (!noindex && /nofollow/i.test(seo.robots))
        metadata.robots = { index: true, follow: false };
    return metadata;
}
/* ------------------------- defensive parsing ------------------------- */
// ERP content is untrusted data: only copy known fields of the right type.
const str = (v) => (typeof v === "string" ? v.trim() : "");
const obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
const SECTION_TYPE_REGEX = /^[A-Za-z][A-Za-z0-9_-]{0,40}$/;
function parseKeywords(raw) {
    const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(",") : [];
    return [...new Set(list.map(str).filter((k) => k && k.length <= 100))].slice(0, 30);
}
const MAX_SCHEMA_BYTES = 100_000;
/** JSON-LD objects (a single object or an array of them); anything else is dropped. */
function parseSchema(raw) {
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    return list
        .filter((s) => !!s && typeof s === "object" && !Array.isArray(s))
        .filter((s) => ("@type" in s || "@graph" in s) && JSON.stringify(s).length <= MAX_SCHEMA_BYTES)
        .slice(0, 10);
}
/** Keywords for <meta name="keywords">: ERP keywords, else focus keyword, else the schema's own keywords. */
function pageKeywords(page) {
    if (page.seo.keywords.length)
        return page.seo.keywords;
    if (page.seo.focusKeyword)
        return [page.seo.focusKeyword];
    const nodes = page.seo.schema.flatMap((s) => (Array.isArray(s["@graph"]) ? s["@graph"] : [s]));
    for (const node of nodes) {
        const k = parseKeywords(obj(node).keywords);
        if (k.length)
            return k;
    }
    return undefined;
}
function parsePage(raw) {
    const p = obj(raw);
    const slug = str(p.slug);
    if (!slug || !Array.isArray(p.sections))
        return null;
    const seo = obj(p.seo);
    const posts = obj(p.context).posts;
    // The ERP resolves the page's template (plus website/page overrides) into
    // `design`; its per-section-type defaults apply under each section's settings.
    // Brand tokens (colors, fonts) are intentionally not applied: the
    // Clickmasters design system styles every ERP page.
    const sectionDefaults = obj(obj(p.design).sectionDefaults);
    return {
        title: str(p.title),
        slug,
        pageType: str(p.pageType),
        featuredImage: str(p.featuredImage),
        publishedAt: str(p.publishedAt),
        sections: p.sections
            .map(obj)
            .filter((s) => SECTION_TYPE_REGEX.test(str(s.type)) && s.hidden !== true)
            .map((s, i) => ({
            id: str(s.id) || `section-${i}`,
            type: str(s.type),
            order: typeof s.order === "number" && Number.isFinite(s.order) ? s.order : i,
            content: obj(s.content),
            settings: { ...obj(sectionDefaults[str(s.type)]), ...obj(s.settings) },
        }))
            .sort((a, b) => a.order - b.order),
        seo: {
            title: str(seo.title),
            metaDescription: str(seo.metaDescription),
            canonicalUrl: str(seo.canonicalUrl),
            robots: str(seo.robots),
            ogTitle: str(seo.ogTitle),
            ogDescription: str(seo.ogDescription),
            ogImage: str(seo.ogImage),
            focusKeyword: str(seo.focusKeyword),
            keywords: parseKeywords(seo.keywords),
            schema: parseSchema(seo.schema),
            twitterHandle: str(seo.twitterHandle),
        },
        posts: (Array.isArray(posts) ? posts : []).map(obj).map((post) => ({
            title: str(post.title),
            url: str(post.url),
            pageType: str(post.pageType),
            excerpt: str(post.excerpt),
            image: str(post.image),
            publishedAt: str(post.publishedAt),
        })),
    };
}
