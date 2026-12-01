// proxy.js (Next.js 16 "proxy", formerly middleware; runs on the Node.js runtime)
// ERP Page Delete Requests: a URL deleted in the ERP answers 410 Gone before
// any page renders. This covers code-owned, ERP-created and ERP-edited pages
// alike. Deleted pages are blocked, never removed from the repo: moving the
// request away from "Done" in the ERP brings the page back without a redeploy.
// The list is cached for 30 s (lib/erp-deleted-pages.js) and cleared by
// /api/erp-revalidate, which runs in the same Node.js process.
import { NextResponse } from "next/server";
import { isDeletedPath } from "@/lib/erp-deleted-pages";

// Small self-contained page in the site's look (Sora/DM Sans, primary and
// accent tokens). No client JS; inline CSS is allowed by the site's CSP.
const GONE_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>This page has been removed | Clickmasters</title>
<style>
  :root{--primary:#2b313b;--accent:#a43fbf;--body:#525a66;--surface:#f3f5f8}
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;
    background:var(--surface);color:var(--body);font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  main{max-width:560px;text-align:center;background:#fff;border:1px solid #e3e6eb;border-radius:24px;padding:48px 32px;
    box-shadow:0 20px 25px -5px rgba(0,0,0,.06)}
  p.code{margin:0 0 12px;color:var(--accent);font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:.8rem}
  h1{margin:0 0 16px;color:var(--primary);font-family:Sora,"DM Sans",system-ui,sans-serif;font-size:2rem;line-height:1.2}
  p{margin:0 0 28px;line-height:1.7}
  a{display:inline-block;padding:14px 28px;border-radius:999px;background:var(--accent);color:#fff;font-weight:600;text-decoration:none}
  a:hover{opacity:.9}
</style>
</head>
<body>
<main>
  <p class="code">410 &middot; Gone</p>
  <h1>This page has been removed</h1>
  <p>The page you are looking for is no longer available. You can find our software development services, case studies and insights on the home page.</p>
  <a href="/">Back to the home page</a>
</main>
</body>
</html>`;

export async function proxy(request) {
  if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next();
  const { pathname } = request.nextUrl;
  if (pathname === "/") return NextResponse.next();

  // Never throws; fails open with the last good list.
  if (!(await isDeletedPath(pathname))) return NextResponse.next();

  return new NextResponse(request.method === "HEAD" ? null : GONE_HTML, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

export const config = {
  // Page requests only: not Next.js internals, API routes, files with an
  // extension (robots.txt, sitemap*.xml, favicons, images…) or the ERP preview.
  matcher: ["/((?!_next/|api/|erp-preview(?:/|$)|.*\\.[^/]+$).*)"],
};
