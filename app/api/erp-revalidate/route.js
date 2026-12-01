// app/api/erp-revalidate/route.js
// Called by the ERP right after a created or edited page is published,
// updated, unpublished, deleted or renamed, and for every URL of a Page Delete
// Request moved to or away from Done, so the change shows on the next page load.
//   POST /api/erp-revalidate   { "path": "/some-page" }
//   Header: Authorization: Bearer <ERP_REVALIDATE_SECRET>
import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CMS_CACHE_TAG } from "@/lib/cms";
import { EDITS_CACHE_TAG, EDIT_PATH_REGEX } from "@/lib/erp-edits";
import { normalizeEditPath } from "@/lib/erp-edits-shared";
import { clearDeletedPathsCache } from "@/lib/erp-deleted-pages";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "no-store" };

function authorized(request) {
  const secret = process.env.ERP_REVALIDATE_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match) return false;
  const given = Buffer.from(match[1].trim());
  const expected = Buffer.from(secret);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function POST(request) {
  if (!authorized(request)) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401, headers: noStore });
  }

  let path = "/";
  try {
    const body = await request.json();
    if (typeof body?.path === "string") path = body.path;
  } catch {
    // No/invalid body: refresh the ERP caches only.
  }
  const slug = path.length <= 1024 ? normalizeEditPath(path) : "";
  if (!slug || !EDIT_PATH_REGEX.test(slug) || slug.split("/").some((s) => s === ".." || s === ".")) {
    return NextResponse.json({ ok: false, message: "Invalid path" }, { status: 400, headers: noStore });
  }

  // Expire now (not stale-while-revalidate): the next request refetches.
  // Both ERP modules: Page Editing (edits) and Page Creation (lib/cms.js).
  revalidateTag(EDITS_CACHE_TAG, { expire: 0 });
  revalidateTag(CMS_CACHE_TAG, { expire: 0 });
  revalidateTag("erp-deleted-pages", { expire: 0 });
  // Page Delete Requests: proxy.js asks the ERP again on the next request
  // (same Node.js process; otherwise the 30 s TTL is the upper bound).
  clearDeletedPathsCache();
  // Page HTML (ERP page content, SEO metadata) is cached by ISR too.
  revalidatePath(slug);
  // ERP blog pages are listed on /blog, and every ERP page is in the sitemap.
  revalidatePath("/blog");
  revalidatePath("/sitemap-erp.xml");

  return NextResponse.json({ ok: true, path: slug }, { headers: noStore });
}
