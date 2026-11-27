# Master prompt: connect a website to the ERP (Page Creation + Page Editing)

Copy everything below the line into the AI coding agent (CLI) running in the website's repository.
Replace the placeholders first:

- `{{SITE_DOMAIN}}`: the website's domain without protocol or `www.`, e.g. `example.com`
- `{{ERP_API_URL}}`: the production ERP backend base URL, e.g. `https://apierp.clickmasters.pk`
- `{{ERP_ADMIN_ORIGINS}}`: the ERP dashboard address(es) that may show the live preview, comma-separated, e.g. `https://erp.clickmasters.pk,http://192.168.88.38:3000`
- `{{REFERENCE_REPO}}`: path to a site that already has this working, e.g. `D:\AI Automation` (delete the reference lines if the agent can't read it)

Before running it: the website must be registered and **active** in the ERP (Digital Experience → websites) with exactly `{{SITE_DOMAIN}}` as its domain.

---

## Goal

Connect this website to our ERP so that these ERP features work on it without code changes per page:

1. **Page Creation**: pages built in the ERP from sections (hero, text, features, FAQ…) are served by this website at their slug, e.g. `/blogs/my-post`, rendered with **this site's own components, theme, fonts, header and footer**.
2. **Live preview**: while a page is being edited in the ERP, the ERP shows this website rendering the unsaved draft, so editors see exactly what will be published.
3. **Page Editing**: existing pages of this website (code-owned or created) can be visually edited in the ERP. Changes are text, styles, and moving, removing or duplicating sections. The website applies them to the real page.
4. **SEO per URL**: title, meta description, keywords, canonical, Open Graph and JSON-LD schema set in the ERP are applied to that URL only.

Publishing in the ERP must show on the website **on the next page load**. No waiting for a cache, no second publish.

**Theme rule (most important):** the ERP sends **content**, the website owns **the look**. Map every ERP section to this site's existing components and design tokens. Never use the ERP's colors, fonts, spacing or `design` values to style the page; an ERP-created page must look like it was hand-built in this codebase. Only use `settings` as hints that map onto variants the site already has (e.g. `background: "dark" | "muted"` → the site's dark/muted section variant, `layout: "background"` on a hero → the site's full-bleed image hero). If the site has no matching variant, use its default.

Website domain: `{{SITE_DOMAIN}}`. ERP API: `{{ERP_API_URL}}`.
A working reference implementation (Next.js App Router) is in `{{REFERENCE_REPO}}`. Read these files before writing anything and follow the same design:
`lib/cms.ts`, `components/cms/CmsRoute.tsx`, `components/cms/CmsSectionRenderer.tsx`, `components/cms/cmsContent.ts`, `components/cms/CmsRichText.tsx`, `app/[...slug]/page.tsx`, `lib/erp-edits-shared.ts`, `lib/erp-edits.ts`, `components/cms/ErpPageEdits.tsx`, `app/api/erp-edits/route.ts`, `app/api/erp-revalidate/route.ts`, `app/layout.tsx`.
Don't copy them blindly: adapt names, styling and structure to this repo.

## Step 0: inspect before changing anything

1. Identify the framework, version and rendering mode (Next.js App/Pages Router, Nuxt, Astro, Remix, WordPress, plain HTML/SPA…). Read the installed framework's docs for caching and revalidation APIs (for Next.js check `node_modules/next` for the exact version: `revalidateTag` signatures differ between versions).
2. List the existing routes, the root layout, the design-system components (hero, section heading, cards, FAQ, CTA, buttons), how SEO metadata is set, the sitemap, the CSP headers, and the env-var conventions.
3. Call the ERP API and look at the real JSON before writing parsers:
   - `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/pages`
   - `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/pages/<a-slug-from-the-list>`
   - `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/edited-pages`
   If you get `404 Website not found`, stop and report it: the domain must first be registered (and active) in the ERP.
4. Compare the ERP slugs with this site's URL structure (e.g. the site's blog lives at `/blogs/…`, so ERP blog pages must use slugs `blogs/<post>`). Report any ERP page whose slug doesn't fit the site's routes; don't add redirects on your own.
5. Write a short plan (files to add/change, section-type mapping) and then implement it.

## ERP public API (read-only, no auth, CORS `*`, rate limit 120 req/min per IP)

All responses are `{ success, message, data }`. Only **published** content is returned. Drafts and unpublished pages are `404`.

| Endpoint | Returns |
|---|---|
| `GET /public/:domain` | `{ website, design, navigation }` |
| `GET /public/:domain/navigation` | navigation menus |
| `GET /public/:domain/pages` | `{ website, pages: [{ title, slug, pageType, publishedAt, noindex }] }`: published created pages |
| `GET /public/:domain/pages/:slug*` (home: `/public/:domain/page?slug=/`) | `{ website, page }`: one created page, see shape below |
| `GET /public/:domain/edited-pages` | `{ website, pages: [{ title, slug, pageType, publishedAt, version, noindex }] }`: pages with published visual edits |
| `GET /public/:domain/edited-pages/:slug*` (home: `/public/:domain/edited-page?slug=/`) | `{ website, page }`: one edited page, same shape, `sections` are edit instructions |
| `GET /public/:domain/preview/:token` | `{ website, page, preview: true }`: the page editor's unsaved draft (same page shape), only for the `/erp-preview` route (Part A step 7). Never cached; `404` when the token is unknown or expired (12 h) |
| `GET /public/:domain/page-edits.js` | ready-made browser loader script (fallback for non-JS-framework sites, see "Fallback" below) |

Page shape (created and edited pages):

```json
{
  "title": "…", "slug": "/blog/my-post", "pageType": "blog",
  "sections": [{ "id": "…", "type": "hero", "order": 0, "content": {}, "settings": {}, "styles": {} }],
  "design": { "sectionDefaults": { "<sectionType>": { } } },
  "context": { "posts": [{ "title": "", "url": "", "excerpt": "", "image": "", "publishedAt": "" }] },
  "seo": { "title": "", "metaDescription": "", "canonicalUrl": "", "robots": "", "ogTitle": "", "ogDescription": "", "ogImage": "", "focusKeyword": "", "keywords": ["…"], "schema": [{ "@context": "https://schema.org", "@type": "…" }] },
  "customCode": { "css": "", "html": "", "js": "" },
  "publishedAt": "…"
}
```

Slugs: lowercase, leading `/`, no trailing slash, home is `/`.

## Part A: Page Creation (render ERP-created pages)

1. **Server-only API client** (`lib/cms.ts` or the equivalent):
   - Env: `CMS_API_URL={{ERP_API_URL}}`, `CMS_SITE_DOMAIN={{SITE_DOMAIN}}`. Never expose them to the browser.
   - `getCmsPage(slug)`: validate the slug with a strict regex before putting it in a URL. Use a fetch timeout (~5 s). Return `null` on 404. Return `null` and log on network/5xx errors, so an ERP outage shows the normal 404 and never crashes a page or the build.
   - Cache with a tag, e.g. Next.js `unstable_cache(fn, ['cms-page', domain], { revalidate: 300, tags: ['cms-page'] })`. Use a cache that also caches 404s, but never caches thrown errors (so an outage keeps the last good copy). Skip the cache in development.
   - Parse defensively: the payload is untrusted. Copy only known fields with the right types, sort sections by `order`, and merge `design.sectionDefaults[type]` under each section's `settings`.
2. **Catch-all route** (e.g. `app/[...slug]/page.tsx`, plus the home page if the ERP may own `/`): code-owned routes always win. Any other path asks the ERP and renders the page, or calls `notFound()`. Existing dynamic routes (e.g. `/blogs/[slug]`) must fall back to the ERP page for slugs they don't own, so an ERP slug `blogs/my-post` renders at `/blogs/my-post` inside the site's normal blog layout. The URL on the site must be exactly the ERP slug: never serve one ERP page at two paths.
3. **Section renderer**: map each `section.type` to this site's own components. Content comes from the ERP; styling always comes from the site. Support at least: `hero`, `text`, `richText`/`customContent`, `features`/`services`/`benefits`/`process`/`cards`, `image`/`imageText`, `stats`, `testimonials`, `team`, `timeline`, `pricing`, `gallery`, `logos`, `video`, `contact`, `faq`, `cta`, `blogPosts`/`relatedPosts` (use `context.posts`, or `content.items` when `content.mode === "manual"`), `author`, `bento`. Skip `header`/`navbar`/`footer` (the site's own layout provides them) and any unknown type. Inspect real payloads for field names; the reference `CmsSectionRenderer.tsx` and `cmsContent.ts` (`pick`, `items`, `button`, `safeHref`, `safeImage`) show the fields in use. Blog pages (`pageType === "blog"`) render inside the site's existing article layout (breadcrumbs, typography, sidebar if any), with the hero as the article header.
4. **Security**: never inject ERP content as raw HTML or script. Rich text (`bodyHtml`) goes through an allow-list sanitizer (see `CmsRichText.tsx`). Links: only `http(s):`, `mailto:`, `tel:`, `/` or `#`. Images: only `http(s):` or `/`. Uploaded images come from `{{ERP_API_URL}}/uploads/…`: allow that host wherever images are restricted (Next.js `images.remotePatterns`, CSP `img-src`). Rich-text images stay plain `<img loading="lazy">` (they carry their own size); section images may use the site's image component. On `<img>` in rich text keep only these inline styles (the editor's image format and size): `width` (`NN%` or `NNNpx`), `max-width: 100%`, `height: auto`, `float: left|right`, `display: block`, `margin` (px/auto values); on small screens drop the float and show images full width, and give the rich-text wrapper `display: flow-root` so wrapped images stay inside it. Links in rich text: one underline, text and underline both in the site's primary color, including bold/underlined text inside the link (no extra `border-bottom` or second underline). Keep `target` and `rel` exactly as sent: the ERP already sends same-site links without them (same tab, followed) and other-site links with `target="_blank" rel="noopener noreferrer"`; only add `rel="noopener noreferrer"` to a `_blank` link that lacks it. Never add `nofollow` to links to this site. Style the rich text (headings, lists, quotes, tables, links) with the site's article/prose styles. Ignore `customCode` unless the site owner explicitly asks for it.
5. **SEO**: build metadata from `seo`: `<title>` from `seo.title` (fallback `page.title`), `<meta name="description">` from `seo.metaDescription`, `<meta name="keywords">` from `seo.keywords.join(", ")` (omit when empty), robots, canonical (fall back to the page slug), Open Graph, `article` for `pageType === "blog"`. These replace the site's default title/description on that URL; don't append the site's template twice (the ERP title is final).
   **Page schema**: `seo.schema` is an array of JSON-LD objects for **this URL only**. Render one `<script type="application/ld+json">` per object in the page (server-rendered, inside the page component, not the root layout, so it never leaks onto other pages). Serialize with `JSON.stringify(obj).replace(/</g, "\\u003c")` so the content can't close the script tag. Skip entries that are not plain objects. Keep the site's own site-wide schema (Organization/WebSite) as it is; the page schema is added beside it. Same for the `/erp-preview` route.
6. **Blog index**: if the site has a blog listing (e.g. `/blogs`), add published ERP pages with `pageType === "blog"` (from `GET /public/:domain/pages`, newest first by `publishedAt`) to it with the same card component as the site's own posts, linking to their slug. Use `featuredImage` (fallback `seo.ogImage`) and `seo.metaDescription` as the card image and excerpt (fetch the page for these if the list lacks them, cached with the `cms-page` tag).
7. **Live editor preview** (the ERP page editor shows the page exactly as this site will render it, before publishing):
   - `GET /api/erp-preview` → `200 { "erpPreview": true }`. The ERP calls this to detect support; no auth, no other data.
   - Route `/erp-preview?token=<48 hex chars>`: validate the token with `^[a-f0-9]{48}$`, fetch `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/preview/<token>` **without any cache** (`cache: "no-store"`, dynamic rendering), parse it with the same parser as published pages (`data.page`, same shape), and render it with the **same layout, header, footer and section renderer** as a real ERP page. Invalid/expired token → a small "Preview expired, reopen it from the ERP" message (not the site 404). Metadata: `robots: noindex, nofollow`. Never add it to the sitemap.
   - The ERP shows this route in an iframe: for this route only, allow framing by the ERP admin origins (env `ERP_ADMIN_ORIGINS={{ERP_ADMIN_ORIGINS}}`) with `Content-Security-Policy: frame-ancestors 'self' <origins>` and no `X-Frame-Options: DENY/SAMEORIGIN` on it. Keep the site's normal framing policy everywhere else.
   - Live refresh: a small client component on the preview page listens for `message` events whose `event.origin` is in `ERP_ADMIN_ORIGINS` (expose the list to it as a prop, not a secret) and `event.data.type === "erp-preview:refresh"`. It re-fetches the draft (Next.js: `router.refresh()`) and then posts `{ type: "erp-preview:refreshed" }` back to `event.source` with `event.origin` as target. On first load post `{ type: "erp-preview:ready" }` to `window.parent` for each allowed origin. If the ERP gets no answer within 3 s it reloads the frame, so this is an optimization, not a requirement.
   - The preview payload is as untrusted as published pages: same sanitizing rules apply.
8. **Sitemap**: include published ERP pages from `GET /public/:domain/pages`, skipping `noindex`. Merge them with the site's existing sitemap without duplicates.

## Part B: Page Editing (apply ERP visual edits)

How it works: the ERP downloads this site's **server-rendered HTML** for a URL, the user edits it in a visual editor, and the ERP stores the edits as instructions that use CSS selectors against that original HTML. The website must apply them in the browser after the page renders.

Edit sections (`page.sections` of `/edited-pages/:slug`), applied in `order`, skipping `hidden: true`:

| `type` | fields | effect |
|---|---|---|
| `elementEdit` | `content.selector`, optional `content.text`, `styles` (CSS property → value) | set `textContent` (never `innerHTML`) and inline styles |
| `sectionMove` | `content.selector`, `content.target`, `content.position` (`before`/`after`) | move the element next to the target |
| `sectionRemove` | `content.selector` | hide it (`display: none`), don't delete the node |
| `sectionDuplicate` | `content.selector`, `content.id` | insert a copy after it with `data-erp-clone="<id>"`. Later selectors may start with `[data-erp-clone="<id>"]` and only resolve after the copy exists |

Implement:

1. **Shared parser** (`lib/erp-edits-shared.ts`, no server-only imports): `normalizeEditPath(path)` (decode, lowercase, collapse `//`, strip trailing `/`, home `/`), and `parseErpSections(raw)` → safe edit list. Style allow-list only: `color, font-size, font-weight, font-style, font-family, text-align, text-transform, text-decoration, line-height, letter-spacing, background-color, padding, margin, border, border-width, border-style, border-color, border-radius, width, max-width, opacity`. Reject values containing `url(`, `expression`, `javascript`, `@import` or characters outside `[\w\s#(),.%'"+\-/]`. Copy ids must match `^[A-Za-z0-9-]{1,64}$`. Cap selector length (2000) and text length (20000).
2. **Server client** (`lib/erp-edits.ts`): `getEditedPaths()` and `getEditedPage(path)` (check the list first so unedited pages never hit the per-page endpoint). Both take a `{ fresh }` option:
   - `fresh: true` fetches straight from the ERP with no cache (used by the browser endpoint below).
   - default: cached with tag `erp-edited-pages` (used only for server-rendered SEO metadata, so pages stay static).
   - After a failed list fetch, back off ~30 s and return empty results. Never throw to the page.
3. **Same-origin proxy** `GET /api/erp-edits` (list) and `GET /api/erp-edits?path=/a/b` (edits for a path). Always 200 with an empty result when there's nothing, `Cache-Control: no-store`, `dynamic = 'force-dynamic'`, `fresh: true`. The browser never calls the ERP directly (keeps `CMS_API_URL` private and the CSP unchanged).
4. **Client applier** (`components/cms/ErpPageEdits.tsx`), mounted once in the root layout, rendering nothing:
   - On first load **and on every client-side navigation** (watch the pathname), fetch the list, and if the current path is in it, fetch and apply its edits. Fetch with `cache: 'no-store'`. Only share a request that's still in flight; never reuse a finished result, so a publish shows on the next navigation.
   - Resolve every selector against the original DOM **before** changing anything, then apply in order. Wait briefly (≤1.5 s, e.g. MutationObserver) for the route's content to appear.
   - Anti-flicker: hide only the edited page's main content until the edits are applied, for at most 1.5 s.
   - Record every change and **revert it in the effect cleanup** (restore text and styles, move nodes back to their original parent/sibling, remove copies, unhide). With React this must be a layout-effect cleanup, so the DOM matches what React expects before it patches the next route.
   - Never execute or inject HTML from edits.
5. **SEO overlay**: in `generateMetadata` (or equivalent) of edited routes, overlay the edited page's `seo` fields that are set (title, description, robots, canonical, Open Graph) on the route's own metadata (`withEditedPageSeo(path, metadata)`).
6. **Stable markup**: selectors are generated against the server HTML, so the page must be server-rendered (SSR/SSG). Pages rendered only in the browser can't be edited reliably. Report any such routes. Don't add random ids/classes per render to editable content.

## Part C: instant updates on publish

The ERP calls the website right after a page is published, unpublished or deleted (created pages and edited pages):

```
POST https://{{SITE_DOMAIN}}/api/erp-revalidate
Authorization: Bearer <ERP_REVALIDATE_SECRET>
Content-Type: application/json
{ "path": "/services/some-page" }
```

Implement this route:

- Compare the bearer token to `process.env.ERP_REVALIDATE_SECRET` with a constant-time comparison. Return 401 if it's missing or wrong, and 401 if the env var isn't set.
- Expire the caches **immediately**, not stale-while-revalidate: tags `erp-edited-pages` and `cms-page` (Next.js 16: `revalidateTag(tag, { expire: 0 })`; older versions: `revalidateTag(tag)`). Also `revalidatePath(normalizedPath)` after validating the path with a strict regex.
- Respond `{ ok: true, path }` with `Cache-Control: no-store`.
- The same secret must be set as `ERP_REVALIDATE_SECRET` in the ERP backend's environment.

## Fallback for sites without a JS framework (WordPress, static HTML, PHP)

Skip Parts B/C and add once, before `</body>`:

```html
<script src="{{ERP_API_URL}}/public/{{SITE_DOMAIN}}/page-edits.js"></script>
```

It fetches the latest published edits on every page view (uncached) and applies them, with built-in anti-flicker (`data-anti-flicker="off"` disables it). If the site has a CSP, allow `{{ERP_API_URL}}` in `script-src` and `connect-src`. Created pages (Part A) need a server-side template on such sites. Report what's possible instead of guessing.

## Environment variables

```
CMS_API_URL={{ERP_API_URL}}
CMS_SITE_DOMAIN={{SITE_DOMAIN}}
ERP_REVALIDATE_SECRET=<same long random value as in the ERP backend>
ERP_ADMIN_ORIGINS={{ERP_ADMIN_ORIGINS}}
```

Add them to `.env.example` with comments (no real secret values). Don't commit real `.env` files.

## Non-negotiables

- ERP data is untrusted: allow-lists, type checks, no raw HTML or script.
- The site must work normally when the ERP is down or slow (timeouts, empty results, no crashes, builds still pass).
- Code-owned pages are never replaced by ERP-created pages. Edits only modify them.
- ERP-created pages use the site's theme and components only (see the theme rule).
- Don't change existing page designs, routes or SEO beyond what's described here.
- Type-check, lint and build must pass.

## Acceptance checks (run them and report the results)

1. A page published in ERP Page Creation appears at its slug on the next refresh, with the site's own header, footer, fonts and section styling (compare it side by side with a hand-built page). After unpublishing, it's a 404 on the next refresh.
2. View source of that page: `<title>`, `meta description`, `meta keywords`, canonical and OG tags come from the ERP; each `seo.schema` object is one `application/ld+json` script on this URL and on no other URL; Google's Rich Results Test parses it.
3. Rich text in that page: an image set to "Wrap left, 50%" in the ERP floats left at half width on desktop and is full width on mobile; images load from `{{ERP_API_URL}}/uploads/…`; internal links have no `target`/`nofollow` and show one underline in the primary color; external links open in a new tab.
4. Live preview: `GET /api/erp-preview` → `{ "erpPreview": true }`. Open a page in the ERP editor: the preview pane shows this site rendering the draft; typing in the ERP updates it within a few seconds without publishing; `/erp-preview` with a bad token shows the "expired" message; the preview page has `noindex` and can't be framed by other origins.
5. Edit an existing page in ERP Page Editing (change a heading's text and color, move a section, delete one, duplicate one) and click **Publish once**: all changes are visible on the next refresh, the original never flashes for more than a moment, and navigating to another page and back leaves no leftovers.
6. Change it again and click **Update live site**: the new version shows on the next refresh.
7. Unpublish: the original page shows on the next refresh.
8. `POST /api/erp-revalidate` without the secret → 401. With it → 200.
9. With `CMS_API_URL` pointing to an unreachable host, every existing page still renders and the build succeeds.
10. `GET /api/erp-edits` responds with `Cache-Control: no-store`.

Finish with a summary: files added/changed, the section type → component mapping (and types skipped), ERP slugs that don't fit the site's routes, env vars to set in production (and that `ERP_REVALIDATE_SECRET` must also be set in the ERP backend), and anything that couldn't be done (e.g. client-rendered routes).
