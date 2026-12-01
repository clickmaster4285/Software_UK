// lib/erp-deleted-pages.js
// Server-side client for ERP Page Delete Requests: URLs a developer marked
// "Done" in the ERP. proxy.js answers them with 410 Gone, and the sitemaps and
// automatic listings leave them out. Moving a request away from Done in the
// ERP brings the page back without a redeploy. Page code is never removed.
//
//   GET {CMS_API_URL}/public/{CMS_SITE_DOMAIN}/deleted-pages
//   → { data: { pages: [{ path: "/a/b", deletedAt }] } }
//
// Read on every page request (from proxy.js), so it is cached in memory for
// DELETED_TTL_MS with one shared in-flight request. Fail open: on a network
// error, a 5xx or invalid JSON the last good set is kept (empty if none), so
// an ERP outage never takes pages offline nor brings deleted pages back.
//
// No "server-only" / next/cache imports: this module is also bundled into
// proxy.js. The cache lives on globalThis so the proxy bundle and the
// /api/erp-revalidate route share it inside one Node.js process (next start).
import { normalizeEditPath } from "./erp-edits-shared.js";

const DELETED_TTL_MS = 30_000;
const DELETED_TIMEOUT_MS = 5000;
const DELETED_PATH_REGEX = /^\/[^\s?#]{1,2047}$/;
const isDev = process.env.NODE_ENV === "development";

const apiUrl = () => (process.env.CMS_API_URL || "https://apierp.clickmasters.pk").replace(/\/+$/, "");
const siteDomain = () =>
  (process.env.CMS_SITE_DOMAIN ?? "clickmasterssoftwaredevelopmentcompany.co.uk")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");

const STORE_KEY = Symbol.for("clickmasters.erpDeletedPages");
/** @returns {{ value: Set<string> | null, at: number, inflight: Promise<Set<string>> | null, generation: number }} */
function store() {
  globalThis[STORE_KEY] ??= { value: null, at: 0, inflight: null, generation: 0 };
  return globalThis[STORE_KEY];
}

async function fetchDeletedPaths() {
  const domain = siteDomain();
  if (!domain) return new Set();
  const url = `${apiUrl()}/public/${encodeURIComponent(domain)}/deleted-pages`;
  const res = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(DELETED_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  const json = await res.json();
  const pages = json?.data?.pages;
  if (!Array.isArray(pages)) throw new Error(`${url}: unexpected response`);
  const paths = new Set();
  for (const page of pages) {
    const raw = page && typeof page === "object" ? page.path : null;
    if (typeof raw !== "string" || !DELETED_PATH_REGEX.test(raw)) continue;
    const path = normalizeEditPath(raw);
    if (path !== "/") paths.add(path);
  }
  return paths;
}

/**
 * Normalized paths ("/a/b") deleted in the ERP. Never throws: on any error it
 * returns the last good set (empty if there is none).
 */
export async function getDeletedPaths() {
  const cache = store();
  if (!isDev && cache.value && Date.now() - cache.at < DELETED_TTL_MS) return cache.value;
  if (cache.inflight) return cache.inflight;
  const generation = cache.generation;
  cache.inflight = fetchDeletedPaths()
    .then((paths) => {
      // A clear that happened while this request was running wins: the next
      // caller asks the ERP again instead of using a possibly stale answer.
      if (generation === cache.generation) {
        cache.value = paths;
        cache.at = Date.now();
      }
      return paths;
    })
    .catch((error) => {
      console.error("[erp-deleted-pages] using last good list:", error instanceof Error ? error.message : error);
      // Don't retry on every request while the ERP is down: keep the last good
      // copy for another TTL window.
      cache.at = Date.now();
      cache.value ??= new Set();
      return cache.value;
    })
    .finally(() => {
      cache.inflight = null;
    });
  return cache.inflight;
}

/** True when the URL path was deleted in the ERP. Never throws. */
export async function isDeletedPath(pathname) {
  const path = normalizeEditPath(pathname || "/");
  if (path === "/") return false;
  return (await getDeletedPaths()).has(path);
}

/**
 * Forget the cached list (called by /api/erp-revalidate), so the next request
 * asks the ERP. The last good copy is kept as the fallback for outages.
 */
export function clearDeletedPathsCache() {
  const cache = store();
  cache.at = 0;
  cache.inflight = null;
  cache.generation += 1;
}
