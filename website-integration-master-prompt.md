# Master prompt: connect a website to the ERP

One prompt for everything a website needs from the ERP: Page Creation, live preview, Page Editing (with copy & paste, multi-colour text and the icon library), SEO, instant updates on publish, deleted pages and sitemaps. It works for a new website and for one that is already connected: the agent checks what exists and only adds what is missing.

Copy everything below the line into the AI coding agent (CLI) running in the website's repository. Replace the placeholders first:

- `{{SITE_DOMAIN}}`: the website's domain without protocol or `www.`, e.g. `example.com`
- `{{ERP_API_URL}}`: the production ERP backend base URL, e.g. `https://apierp.clickmasters.pk`
- `{{ERP_ADMIN_ORIGINS}}`: the ERP dashboard address(es) that may show the live preview, comma-separated, e.g. `https://erp.clickmasters.pk,http://192.168.88.38:3000`
- `{{REFERENCE_REPO}}`: path to a site that already has this working, e.g. `D:\AI Automation` (delete the reference lines if the agent can't read it)

Before running it: the website must be registered and **active** in the ERP (Digital Experience → websites) with exactly `{{SITE_DOMAIN}}` as its domain.

---

## Goal

Connect this website to our ERP so these ERP features work on it without code changes per page. If the site is already connected, **extend the existing integration** and don't rebuild what works.

1. **Page Creation** (Part A): pages built in the ERP from sections (hero, text, features, FAQ, tables…) are served by this website at their slug, e.g. `/blogs/my-post`, rendered with **this site's own components, theme, fonts, header and footer**.
2. **Live preview** (Part A, step 8): while a page is edited in the ERP, the ERP shows this website rendering the unsaved draft.
3. **Page Editing** (Part B): existing pages of this website can be visually edited in the ERP. The website applies the edits to the real page:
   - text (including rich text with links and words or letters in different colours), images, background images and styles;
   - moving, removing and duplicating elements, and drag and drop;
   - new sections written in the ERP, including custom sections;
   - **copy & paste** of any element, on the same page or onto another page;
   - **icons** from the ERP's icon library, next to or inside any element.
4. **SEO per URL**: title, meta description, keywords, canonical, Open Graph and JSON-LD schema set in the ERP apply to that URL only.
5. **Instant updates** (Part C): publishing, unpublishing or deleting in the ERP shows on the website **on the next page load**. No waiting for a cache, no second publish.
6. **Deleted pages** (Part D): URLs deleted through ERP Page Delete Requests answer `410 Gone` and leave the sitemap. Restoring them in the ERP brings them back without a redeploy.
7. **Sitemaps** (Part E): every published ERP page is in exactly one of this site's sitemaps, the right one (blog pages in the blog sitemap, and so on).

**Theme rule (most important):** the ERP sends **content**, the website owns **the look**. Map every ERP section to this site's existing components and design tokens. Never use the ERP's colors, fonts, spacing or `design` values to style an ERP-created page; it must look as if it were hand-built in this codebase. Use `settings` only as hints that map onto variants the site already has (e.g. `background: "dark" | "muted"` → the site's dark/muted section variant, `layout: "background"` on a hero → the site's full-bleed image hero). If there's no matching variant, use the default. (Page Editing is different: there the user styles the real page on purpose, and those styles are applied as sent.)

Website domain: `{{SITE_DOMAIN}}`. ERP API: `{{ERP_API_URL}}`.

**References.**

- **Reference site:** a working implementation (Next.js App Router) is in `{{REFERENCE_REPO}}`. Read these files before writing anything and follow the same design, adapting names, styling and structure to this repo (don't copy them blindly):
  - `lib/cms.ts`
  - `components/cms/CmsRoute.tsx`, `components/cms/CmsSectionRenderer.tsx`, `components/cms/cmsContent.ts`, `components/cms/CmsRichText.tsx`
  - `app/[...slug]/page.tsx`, `app/layout.tsx`
  - `lib/erp-edits-shared.ts`, `lib/erp-edits.ts`, `components/cms/ErpPageEdits.tsx`
  - `app/api/erp-edits/route.ts`, `app/api/erp-revalidate/route.ts`
- **Source of truth for Page Editing:** the ERP serves its own browser applier at `{{ERP_API_URL}}/public/{{SITE_DOMAIN}}/page-edits.js` (function `applyErpPageEdits`). It defines how every edit is applied: order, CSS, image handling, added and pasted elements, growing fixed-height boxes. Mirror its behaviour in this site's applier instead of guessing. Where this prompt and that script disagree, follow the script and say so in your summary.

## Step 0: inspect before changing anything

1. **Framework.** Identify the framework, version and rendering mode (Next.js App/Pages Router, Nuxt, Astro, Remix, WordPress, plain HTML/SPA…). Read the installed version's docs for caching, revalidation and middleware. For Next.js, check `node_modules/next` for the exact version: `revalidateTag` signatures differ, and Next.js 16 uses `proxy.ts` instead of `middleware.ts`. Note where middleware runs (Edge or Node.js runtime).
2. **The site itself.** List:
   - the existing routes, the root layout and the design-system components (hero, section heading, cards, FAQ, CTA, buttons, comparison/pricing table);
   - how SEO metadata is set;
   - **every sitemap** the site serves and which sections each covers;
   - the CSP and framing headers (next.config `headers()`, middleware, `vercel.json`, nginx, security-header packages);
   - the env-var conventions.
3. **Existing ERP integration.** Look for: CMS client, section renderer, rich-text sanitizer, `/erp-preview`, the edits parser/applier/proxy, `/api/erp-revalidate`, deleted-pages handling, and ERP pages in sitemaps. Mark each item as done, partial or missing.
4. **Real payloads.** Call the ERP API and look at the JSON before writing parsers:
   - `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/pages` and one page from it
   - `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/edited-pages` and one edited page
   - `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/deleted-pages`

   If you get `404 Website not found`, stop and report it: the domain must first be registered (and active) in the ERP.
5. **Slugs.** Compare the ERP slugs with this site's URL structure (e.g. the site's blog lives at `/blogs/…`, so ERP blog pages must use slugs `blogs/<post>`). Report any ERP page whose slug doesn't fit the site's routes; don't add redirects on your own.
6. **Plan.** Write a short plan: what already works, files to add or change, the section-type mapping, and which sitemap each page type goes to. Then implement it.

## ERP public API (read-only, no auth, CORS `*`, rate limit 120 req/min per IP)

All responses are `{ success, message, data }`. Only **published** content is returned; drafts and unpublished pages are `404`.

| Endpoint | Returns |
|---|---|
| `GET /public/:domain` | `{ website, design, navigation }` |
| `GET /public/:domain/navigation` | navigation menus |
| `GET /public/:domain/pages` | `{ website, pages: [{ title, slug, pageType, publishedAt, updatedAt, noindex }] }`: published created pages |
| `GET /public/:domain/pages/:slug*` (home: `/public/:domain/page?slug=/`) | `{ website, page }`: one created page, see shape below |
| `GET /public/:domain/edited-pages` | `{ website, pages: [{ title, slug, pageType, publishedAt, version, noindex }] }`: pages with published visual edits |
| `GET /public/:domain/edited-pages/:slug*` (home: `/public/:domain/edited-page?slug=/`) | `{ website, page }`: one edited page, same shape, `sections` are edit instructions (Part B) |
| `GET /public/:domain/preview/:token` | `{ website, page, preview: true }`: the page editor's unsaved draft (same page shape), only for `/erp-preview` (Part A, step 8). Never cached; `404` when the token is unknown or expired (12 h) |
| `GET /public/:domain/deleted-pages` | `{ website, pages: [{ path, deletedAt }] }`: URLs deleted in the ERP (Part D) |
| `GET /public/:domain/page-edits.js` | the ready-made browser applier (reference, and the fallback for non-JS-framework sites) |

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

Slugs and paths: lowercase, leading `/`, no trailing slash, home is `/`.

## Part A: Page Creation (render ERP-created pages)

1. **Server-only API client** (`lib/cms.ts` or the equivalent):
   - Env: `CMS_API_URL={{ERP_API_URL}}`, `CMS_SITE_DOMAIN={{SITE_DOMAIN}}`. Never expose them to the browser.
   - `getCmsPage(slug)`:
     - Validate the slug with a strict regex before putting it in a URL.
     - Use a fetch timeout (~5 s).
     - Return `null` on 404. Return `null` and log on network/5xx errors, so an ERP outage shows the normal 404 and never crashes a page or the build.
   - **Cache** with a tag, e.g. Next.js `unstable_cache(fn, ['cms-page', domain], { revalidate: 300, tags: ['cms-page'] })`. The cache must also cache 404s but never cache thrown errors, so an outage keeps the last good copy. Skip the cache in development.
   - **Parse defensively:** the payload is untrusted. Copy only known fields with the right types, sort sections by `order`, and merge `design.sectionDefaults[type]` under each section's `settings`.
2. **Catch-all route** (e.g. `app/[...slug]/page.tsx`, plus the home page if the ERP may own `/`):
   - Code-owned routes always win. Any other path asks the ERP and renders the page, or calls `notFound()`.
   - Existing dynamic routes (e.g. `/blogs/[slug]`) fall back to the ERP page for slugs they don't own, so an ERP slug `blogs/my-post` renders at `/blogs/my-post` inside the site's normal blog layout.
   - The URL on the site must be exactly the ERP slug: never serve one ERP page at two paths.
3. **Section renderer:** map each `section.type` to this site's own components. Content comes from the ERP; styling always comes from the site.
   - Support at least: `hero`, `text`, `richText`/`customContent`, `features`/`services`/`benefits`/`process`/`cards`, `image`/`imageText`, `stats`, `testimonials`, `team`, `timeline`, `pricing`, `gallery`, `logos`, `video`, `contact`, `faq`, `cta`, `blogPosts`/`relatedPosts` (use `context.posts`, or `content.items` when `content.mode === "manual"`), `author`, `bento`.
   - Skip `header`/`navbar`/`footer` (the site's own layout provides them) and any unknown type.
   - Inspect real payloads for field names. The reference `CmsSectionRenderer.tsx` and `cmsContent.ts` (`pick`, `items`, `button`, `safeHref`, `safeImage`) show the fields in use.
   - Blog pages (`pageType === "blog"`) render inside the site's existing article layout (breadcrumbs, typography, sidebar if any), with the hero as the article header.
4. **Comparison and difference tables** arrive as `richText`:

   ```json
   {
     "type": "richText",
     "content": {
       "erpType": "comparisonTable",
       "heading": "Compare plans",
       "bodyHtml": "<p>Intro</p><table><thead><tr><th>Feature</th><th>Basic</th><th><strong>Pro</strong> <em>(Recommended)</em></th></tr></thead><tbody><tr><th>Integrations</th><td>✗</td><td><strong>✓</strong></td></tr></tbody></table><p>Note under the table</p>",
       "table": { "columns": ["Feature", "Basic", "Pro"], "rows": [["Integrations", "✗", "✓"]] },
       "highlight": "Pro",
       "highlightLabel": "Recommended",
       "note": "Note under the table"
     }
   }
   ```

   `erpType` is `comparisonTable` or `differenceTable` ("Option A vs Option B"). In rows, cell 0 is the row name.
   - Style rich-text tables with the site's design: header row, bold row-name column, borders or zebra rows, comfortable padding, ✓ in the site's success colour and ✗ muted.
   - **Wrap every rich-text table in a horizontally scrollable container** (`overflow-x: auto`) so wide tables never break the layout on phones.
   - Optional (recommended if the site has a comparison or pricing-table component): when `content.erpType` is set and `content.table` is valid (arrays of strings, at most 12 columns and 200 rows), render that component instead of `bodyHtml`. Highlight the column whose name matches `highlight` (case-insensitive, never column 0), show `highlightLabel` as a badge, `heading` above it and `note` below it.
5. **Security:** never inject ERP content as raw HTML or script.
   - **Sanitizer:** rich text (`bodyHtml`) goes through an allow-list sanitizer (see `CmsRichText.tsx`). It must allow:
     - `table, caption, thead, tbody, tfoot, tr, th, td` (`colspan`, `rowspan`), `strong` and `em`;
     - `span` with a `style` holding only `font-size` and/or `color` (Part B, "Multi-colour text").
   - **Links:** only `http(s):`, `mailto:`, `tel:`, `/` or `#`.
     - Keep `target` and `rel` exactly as sent. The ERP already sends same-site links without them (same tab, followed) and other-site links with `target="_blank" rel="noopener noreferrer"`.
     - Only add `rel="noopener noreferrer"` to a `_blank` link that lacks it. Never add `nofollow` to links to this site.
     - Style: one underline, with text and underline both in the site's primary color, including bold/underlined text inside the link (no extra `border-bottom` or second underline).
   - **Images:** only `http(s):` or `/`.
     - Uploaded images come from `{{ERP_API_URL}}/uploads/…`: allow that host wherever images are restricted (Next.js `images.remotePatterns`, CSP `img-src`).
     - Rich-text images stay plain `<img loading="lazy">` (they carry their own size); section images may use the site's image component.
     - On `<img>` in rich text keep only these inline styles (the editor's image format and size): `width` (`NN%` or `NNNpx`), `max-width: 100%`, `height: auto`, `float: left|right`, `display: block`, `margin` (px/auto values).
     - On small screens drop the float and show images full width. Give the rich-text wrapper `display: flow-root` so wrapped images stay inside it.
   - **Prose styles:** style the rich text (headings, lists, quotes, tables, links) with the site's article/prose styles.
   - **Custom code:** ignore `customCode` unless the site owner explicitly asks for it.
6. **SEO:** build metadata from `seo`. These replace the site's default title and description on that URL; don't append the site's title template a second time (the ERP title is final).
   - `<title>` from `seo.title` (fallback `page.title`).
   - `<meta name="description">` from `seo.metaDescription`.
   - `<meta name="keywords">` from `seo.keywords.join(", ")` (omit when empty).
   - Robots, canonical (fall back to the page slug), Open Graph, and `article` for `pageType === "blog"`.
   - **Page schema:** `seo.schema` is an array of JSON-LD objects for **this URL only**.
     - Render one `<script type="application/ld+json">` per object, server-rendered inside the page component (not the root layout, so it never leaks onto other pages).
     - Serialize with `JSON.stringify(obj).replace(/</g, "\\u003c")` so the content can't close the script tag.
     - Skip entries that are not plain objects.
     - Keep the site's own site-wide schema (Organization/WebSite) as it is; the page schema is added beside it. The same applies on `/erp-preview`.
7. **Blog index:** if the site has a blog listing (e.g. `/blogs`), add published ERP pages with `pageType === "blog"` to it (from `GET /public/:domain/pages`, newest first by `publishedAt`, minus deleted paths).
   - Use the same card component as the site's own posts, linking to their slug.
   - Card image: `featuredImage` (fallback `seo.ogImage`). Excerpt: `seo.metaDescription`. If the list lacks them, fetch the page, cached with the `cms-page` tag.
8. **Live editor preview** (the ERP page editor shows the draft exactly as this site will render it, before publishing; without it the ERP shows "This website doesn't support live preview yet"):
   - **Support check:** `GET /api/erp-preview` → `200 { "erpPreview": true }`, `Cache-Control: no-store`. No auth, no other data.
   - **Preview page** `/erp-preview?token=<token>`:
     - Validate the token with `^[a-f0-9]{48}$`.
     - Fetch `GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/preview/<token>` on the server with **no cache at all** (`cache: "no-store"`, dynamic rendering, no `unstable_cache`, no ISR).
     - Parse `data.page` with the **same parser** as published pages and render it with the **same layout, header, footer, section renderer and rich-text component** as a real ERP page (blog pages in the article layout). It must be pixel-identical to the published page.
     - Render the SEO the same way (schema included), but force `robots: noindex, nofollow`.
     - Invalid token, 404, expired or ERP unreachable → a small centred message in the site layout: "Preview expired. Reopen it from the ERP editor." (HTTP 200, not the site's 404 page).
     - Never add `/erp-preview` to the sitemap; disallow it in `robots.txt`.
   - **Framing, for this route only:** allow framing by the ERP admin origins (env `ERP_ADMIN_ORIGINS={{ERP_ADMIN_ORIGINS}}`) with `Content-Security-Policy: frame-ancestors 'self' <origins>`, and send no `X-Frame-Options` on it.
     - Check every place that sets these headers and exclude `/erp-preview` there.
     - If a site-wide CSP exists, keep its other directives on this route and only change `frame-ancestors`.
     - Keep the normal framing protection on every other route.
   - **Live refresh** (a small client component, only on the preview page; never let it throw):
     - Receive the allowed origins as a prop (they're not secret).
     - On mount, post `{ type: "erp-preview:ready" }` to `window.parent` for each allowed origin.
     - Ignore `message` events whose `event.origin` isn't allowed.
     - On `event.data.type === "erp-preview:refresh"`: re-fetch the draft in place, keeping the scroll position (Next.js: `router.refresh()`). Then reply `{ type: "erp-preview:refreshed" }` to `event.source`, with `event.origin` as the target.
     - If the ERP gets no reply within 3 s it reloads the frame, so this is an optimization.
   - **Safety:**
     - The draft is as untrusted as published content: same sanitizer, ignore `customCode`.
     - The token is the only access control: don't log it, and don't put it in links, canonical URLs or analytics events.
     - Exclude `/erp-preview` from analytics, cookie banners and popups that would cover it.

## Part B: Page Editing (apply ERP visual edits)

How it works: the ERP downloads this site's **server-rendered HTML** for a URL, the user edits it in a visual editor, and the ERP stores the edits as instructions that use CSS selectors against that original HTML. The website applies them in the browser after the page renders.

**If this site uses the loader script** (`<script src=".../page-edits.js">`, see "Fallback") instead of its own applier, Part B already works: only check the CSP notes below and continue with Part C.

### Edit types

`page.sections` of `GET /public/{{SITE_DOMAIN}}/edited-pages/:slug`, sorted by `order`, skipping `hidden: true`. Ignore `label`, `design` and unknown fields, and skip unknown types.

| `type` | `content` | Effect |
|---|---|---|
| `elementEdit` | `selector`, optional `text`, `html`, `image` `{ src?, alt? }`, `backgroundImage`; plus `styles` on the section | Change the element (below) |
| `sectionMove` | `selector`, `target`, `position` (`before`/`after`) | Move the element next to the target (also how drag and drop is saved) |
| `sectionRemove` | `selector` | Remove the element, or hide it with `display: none !important` |
| `sectionDuplicate` | `selector`, `id` | Insert a copy right after it, marked `data-erp-clone="<id>"` |
| `sectionInsert` | `selector`, `position` (`before`/`after`), `id`, `html`, optional `theme`, `layout`, `kind`, `css` | A new section written in the ERP (below) |
| `sectionPaste` | `selector`, `position` (`before`/`after`/`inside`/`start`), `id`, `html` | A copied element or an icon from the icon library (below) |

### Order of application

1. Resolve every selector that does **not** start with `[data-erp-clone="` against the original DOM, before changing anything. Wait briefly (≤1.5 s, e.g. MutationObserver) for the route's content to appear.
2. Apply the `elementEdit`s on those original elements.
3. Apply the layout steps (`sectionMove`, `sectionRemove`, `sectionDuplicate`, `sectionInsert`, `sectionPaste`) in order. A `selector` or `target` starting with `[data-erp-clone="` is looked up at that moment: it points to a copy, an added section or a pasted element made by an earlier step.
4. Apply the `elementEdit`s whose selector starts with `[data-erp-clone="` (edits inside copies, added sections and pasted elements).
5. Make it idempotent: if `[data-erp-clone="<id>"]` already exists, skip that duplicate, insert or paste.
6. Ids (`content.id`) must match `^[A-Za-z0-9-]{1,64}$`. Cap selector length (2000) and text length (20000).

### `elementEdit`

- **`html`** (wins over `text`): rich text. Replace the element's children with it, after an allow-list sanitizer:
  - `p, br, strong, b, em, i, u, s`;
  - `a`: `href` only `http(s):`, `mailto:`, `tel:`, `/` or `#`, plus `target` and `rel`;
  - `span` with only `data-erp-color` and a `style` holding `font-size: <number>(px|em|rem|%)` and/or `color` (see "Multi-colour text").

  Unwrap any other tag, keeping its text. Keep children that earlier steps added inside the element (`[data-erp-clone]`, e.g. an icon in a heading): see `sectionPaste`.
- **`text`**: plain text where `\n` is a line break. Build it with text nodes and `<br>`, never `innerHTML`. (When `html` is present the ERP also sends a plain `text` copy for older integrations: use `html`.)
- **`image`** on an `<img>`:
  - If `src` is a safe `http(s)` URL, set it and remove `srcset` and `sizes`.
  - Set the lazy-load source attributes the element has (`data-src`, `data-lazy-src`, `data-original`, `data-lazy`, `data-ll-src`, `data-orig-src`, …) to the same URL.
  - Remove `data-srcset`-style attributes and the `<source>` elements of a parent `<picture>`.
  - A string `alt` sets the `alt` attribute.
- **`backgroundImage`** (safe `http(s)` URL): set `background-image: url("…") !important` and remove lazy background attributes (`data-bg`, `data-background`, `data-bg-image`, …).
- **`styles`**: set inline with `!important`.
  - `color` and `text-decoration` also go on all descendants, **except** that `color` skips every element that is, or is inside, a `[data-erp-color]` span within the element (its own colour wins).
  - On `table`, `thead`, `tbody`, `tfoot` and `tr`, the typography properties and `border-color` also go on its `th`/`td`.
- **Style allow-list:** `color, font-size, font-weight, font-style, font-family, text-align, text-transform, text-decoration, line-height, letter-spacing, background-color, padding, margin, border, border-width, border-style, border-color, border-radius, width, max-width, height, min-height, max-height, object-fit, opacity, display, flex-direction, flex-wrap, align-items, justify-content, gap`.
  - The layout properties (`display` … `gap`) put buttons side by side: when a button is dragged next to another one in the ERP, their container gets `display: flex; flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: …; gap: …`. If the container also holds other content, the two buttons get `display: inline-flex` and a `margin` instead. The box the button came from, now empty, is removed with a `sectionRemove`.
  - `font-weight` is any of `100`–`900` (the Design tab's Boldness control). Load the site's font in the weights it uses; a weight the font doesn't have falls back to the nearest one, as in the ERP preview.
  - `padding` and `margin` can be four-value shorthands (`"12px 24px 12px 24px"`), and `margin` may be negative.
  - Reject values containing `url(`, `expression`, `javascript` or `@import`, or characters outside `[\w\s#(),.%'"+\-/]`.

### Multi-colour text

Editors can colour single words, or single letters inside a word, without splitting the text into separate elements. The ERP stores them in `elementEdit.html` (and in `sectionInsert` HTML) as:

```html
The <span data-erp-color="" style="color:#e11d48 !important">48</span>-Hour Ru<span data-erp-color="" style="color:rgb(37, 99, 235) !important">le</span>
```

A span may hold `font-size` and `color` together.

- **Colour values:** keep only plain colours matching `^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d\s.,%/]{1,60}\)|[a-z]{3,20})$` (case-insensitive). Drop any other `color`, and unwrap a span left with no allowed style.
- **Keep the marker:** keep `data-erp-color` and the `!important` on these spans. Make sure the site's own CSS (e.g. `h1 span { color: … }`) doesn't override them.
- **Design colours don't repaint them:** a `color` set on the whole element (`styles.color`) must not repaint these spans (see `styles` above).
- **Created pages:** the same spans can appear in `bodyHtml`; keep them there too.

### `sectionInsert`: a section added in the ERP

1. **Create and place it:** create `<section class="erp-section" data-erp-clone="<id>">` (class `erp-section erp-custom` when `kind === "custom"`), set its HTML to the **sanitized** `html`, and insert it before or after the element `selector`, according to `position`.
2. **Base CSS:** once per page, add a `<style id="erp-section-style">` with the CSS from the reference script's `addSectionStyle`, **copied verbatim**. It styles:
   - `.erp-section`, its tables and images;
   - **buttons** (`a.erp-btn`, `a.erp-btn.erp-btn-outline`, which use `--erp-btn-bg`, `--erp-btn-color` and `--erp-btn-radius`);
   - **cards** (`.erp-cards` > `.erp-card`, a responsive grid);
   - the image-left/right layouts.
3. **`layout`** `"image-left"` or `"image-right"`: add class `erp-layout-<layout>`, and set `--erp-text-rows` on the section to its number of element children (minus 1 if it has a direct child `img`), at least 1.
4. **`theme`**: this site's typography, sampled by the ERP. Keys are among `h1`–`h4`, `p`, `li`, `th`, `td` and `btn`; values are CSS properties. Validate every value with the style value rule. With *scope* = `.erp-section[data-erp-clone="<id>"]`, build one `<style>` per section:
   - For each key except `btn`: `<scope> <key>{property:value;…}`.
   - For `btn`: `background-color`, `color` and `border-radius` become `--erp-btn-bg`, `--erp-btn-color` and `--erp-btn-radius` in `<scope>{…}`. The other properties go in `<scope> a.erp-btn{…}`.
   - If any of this produced CSS, append `<scope> th p,<scope> td p,<scope> li p{font-family:inherit;font-size:inherit;font-weight:inherit;font-style:inherit;line-height:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit}`.
5. **Custom sections** (`kind === "custom"`): add a `<style>` with `<scope>{<css>}` **after** the theme style, so it wins (CSS nesting: `&` is the section). Validate `css` first, and skip it (keeping the section) if any check fails:
   - at most 20,000 characters, ignoring `/* comments */`;
   - no `<`, `@import`, `expression(`, `javascript:`, `behavior:` or `-moz-binding`;
   - every `url(` is `url(https://…)`, optionally quoted;
   - braces balanced outside strings, never closing more than opened.
6. **Sanitizing `html`.** The ERP sanitizes on save; this is defence in depth. Use DOMPurify (`isomorphic-dompurify` if it runs on the server) configured with these lists, or extend the site's sanitizer.
   - **Normal sections ("normal list"):**
     - Text and structure: `h2, h3, h4, p, br, hr, strong, b, em, i, u, s, mark, code, pre, blockquote, ul, ol, li, figure, figcaption, table, thead, tbody, tr, th, td` (`colspan`, `rowspan`).
     - `img`: `src` `http(s)` only, plus `alt`, `title`, `width`, `height`.
     - `a`: `href` as above, plus `title`, `target`, `rel`, and `class` only exactly `erp-btn` or `erp-btn erp-btn-outline`.
     - `span`: with `font-size` and/or `color` (+ `data-erp-color`) only.
     - `div`: only with class exactly `erp-cards` or `erp-card`.
     - On `p` and `h1`–`h6`, a `style` holding only `text-align: left|center|right|justify`. Drop any other style.
   - **Custom sections ("custom list", also used for `sectionPaste`):**
     - Tags: layout and text tags (`div, span, section, article, header, footer, aside, nav, main, h1`–`h6, p, br, hr`, inline text tags, lists, tables, `figure, figcaption, picture, source, details, summary`).
     - `button`, with `type="button"` forced.
     - `video`/`audio`: `http(s)` `src`, plus `poster`, `controls`, `autoplay`, `muted`, `loop`, `playsinline`, `preload`.
     - `iframe` **only** with `src` on `www.youtube.com/embed`, `www.youtube-nocookie.com`, `player.vimeo.com` or `www.google.com/maps`.
     - Inline SVG (`svg, g, path, circle, ellipse, rect, line, polyline, polygon, defs, linearGradient, radialGradient, stop, symbol, clipPath, mask`) with presentation attributes only (`viewBox, xmlns, width, height, fill, stroke, stroke-width, stroke-linecap, stroke-linejoin, d, cx, cy, r, x, y, points, transform`, …).
     - Global attributes: `class, id, style, title, role, aria-*, data-*`.
     - Remove `script`, `style`, `form`, inputs, `object`, `embed`, `use`, `foreignObject`, every `on*` attribute, and `javascript:` / `data:text/html` URLs.
     - In `style` attributes, drop declarations containing a non-https `url(`, `expression`, `javascript:`, `behavior`, `-moz-binding`, `@import`, `<` or `\`.
7. **Later edits:** added sections can later be **moved** (`sectionMove`, including drag and drop), and edited through `elementEdit` selectors that start with `[data-erp-clone="<id>"] …`.
8. **Extra buttons:** a third (fourth…) button added in the section editor is just another `a.erp-btn` in `html`, after the others in the same paragraph. Nothing else is needed.

### `sectionPaste`: copy & paste, and icons

The ERP's **Copy / Paste** (any element, also from another page of this site) and its **icon library** both produce `sectionPaste`. `html` is one element's markup: the copied element with its classes and with inline styles that keep its look in the new place, or an icon.

1. **Sanitize** `html` with the **custom list** above.
2. **Build the element:** parse it with a `<template>`. If there is exactly one element child and no loose text, that element is the pasted element; otherwise wrap everything in a `<div>`. Set `data-erp-clone="<id>"` on it.
3. **Place it** relative to the element `selector`, according to `position`:
   - `before` / `after`: next to it;
   - `inside`: as its last child;
   - `start`: as its first child, before its text (e.g. an icon in front of a heading's words).
4. **Base CSS for copied sections:** if the pasted element is, or contains, an `.erp-section` (a copy of an added section), add the `erp-section-style` base CSS once, as in `sectionInsert`.
5. **Icons** look like this:

   ```html
   <span class="erp-icon" role="img" aria-label="credit card" style="display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:60px;height:60px;color:#ea580c;padding:14px;background-color:#fff7ed;border-radius:50%"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="erp-icon-svg lucide-credit-card">…</svg></span>
   ```

   - **Inline SVG:** the SVG draws with `currentColor`, so an `elementEdit` `styles.color` on the icon recolours it. No icon font or extra library is needed: keep the SVG inline.
   - **Keep its size:** make sure the site's CSS doesn't resize it. Watch for rules like `svg { width: … }` or `span { display: block }` in the edited area; if one exists, add a scoped override for `.erp-icon` / `.erp-icon-svg`.
6. **Icons inside text:** an icon placed with `inside` or `start` in a heading, paragraph, button or link sits inline with the words. The order on the page must be: the element's `elementEdit` `html` first (step 2 of the order), then the paste (step 3), so editing the heading's text later keeps the icon.
7. **Later edits:** pasted elements can later be moved, removed and edited through selectors starting with `[data-erp-clone="<id>"]`, like copies.

### Let fixed-height boxes grow (recommended)

Changed text, copies, added sections and pasted elements can overflow a fixed-height parent such as a hero. Mirror the reference script's `makeRoomForCopy`, `liftFixedHeight` and `keepTopGaps`:

- When content overflows a fixed height, set `height: auto` and `max-height: none` (`!important`), and cover the background image.
- Let a non-wrapping flex row that overflows wrap.
- Never touch sliders (`swiper|slick|carousel|owl-|splide|flickity|glide`).
- Run it again after `load` and after `document.fonts.ready`.

### Implement

1. **Shared parser** (`lib/erp-edits-shared.ts`, no server-only imports):
   - `normalizeEditPath(path)`: decode, lowercase, collapse `//`, strip trailing `/`, home is `/`.
   - `parseErpSections(raw)` → a safe edit list, applying every rule above.
2. **Server client** (`lib/erp-edits.ts`): `getEditedPaths()` and `getEditedPage(path)`. Check the list first, so unedited pages never hit the per-page endpoint. Both take a `{ fresh }` option:
   - `fresh: true` fetches straight from the ERP with no cache (used by the browser endpoint below).
   - Default: cached with tag `erp-edited-pages` (used only for server-rendered SEO metadata, so pages stay static).
   - After a failed list fetch, back off ~30 s and return empty results. Never throw to the page.
3. **Same-origin proxy:** `GET /api/erp-edits` (list) and `GET /api/erp-edits?path=/a/b` (edits for a path).
   - Always 200, with an empty result when there's nothing.
   - `Cache-Control: no-store`, `dynamic = 'force-dynamic'`, `fresh: true`.
   - The browser never calls the ERP directly (keeps `CMS_API_URL` private and the CSP unchanged).
4. **Client applier** (`components/cms/ErpPageEdits.tsx`), mounted once in the root layout, rendering nothing:
   - **When to apply:** on first load **and on every client-side navigation** (watch the pathname), fetch the list. If the current path is in it, fetch and apply its edits.
   - **Fetching:** use `cache: 'no-store'`. Only share a request that's still in flight; never reuse a finished result, so a publish shows on the next navigation.
   - **Anti-flicker:** hide only the edited page's main content until the edits are applied, for at most 1.5 s.
   - **Revert in the effect cleanup:** record every change and undo it. With React this must be a layout-effect cleanup, so the DOM matches what React expects before it patches the next route. Undo:
     - text and styles;
     - nodes moved back to their original parent/sibling;
     - copies, added sections, pasted elements and their `<style>` elements removed;
     - replaced `src`/`srcset`/`<source>`/lazy attributes and background images restored;
     - the original children of elements changed with `html` restored;
     - hidden elements unhidden.
   - **HTML and CSS:** only `elementEdit.content.html`, `sectionInsert.content.html` and `sectionPaste.content.html` are inserted as HTML, always through the allow-list sanitizers above. Never run scripts. CSS only comes from validated `styles`, `theme`, custom `css` and sanitized inline styles.
5. **SEO overlay:** in `generateMetadata` (or equivalent) of edited routes, overlay the edited page's `seo` fields that are set (title, description, robots, canonical, Open Graph) on the route's own metadata (`withEditedPageSeo(path, metadata)`).
6. **Stable markup:** selectors are generated against the server HTML, so the page must be server-rendered (SSR/SSG). Pages rendered only in the browser can't be edited reliably: report them. Don't add random ids/classes per render to editable content.

### CSP (if the site has one)

- **Embeds:** custom sections may embed YouTube, Vimeo and Google Maps. Add `frame-src https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.google.com`.
- **Images:** images in added and pasted elements can come from any https host. Allow `img-src https:`, or report which hosts are blocked.
- **Inline styles:** the applier creates `<style>` elements and inline styles. If `style-src` lacks `'unsafe-inline'`, use a nonce or constructable stylesheets, and report it.

## Part C: instant updates on publish

The ERP calls the website right after a page is created, published, updated, unpublished, deleted or renamed (created pages and edited pages), and for every URL of a Page Delete Request when it is marked Done or moved away from Done:

```
POST https://{{SITE_DOMAIN}}/api/erp-revalidate
Authorization: Bearer <ERP_REVALIDATE_SECRET>
Content-Type: application/json
{ "path": "/services/some-page" }
```

Implement this route:

- **Auth:** compare the bearer token to `process.env.ERP_REVALIDATE_SECRET` with a constant-time comparison. Return 401 if it's missing or wrong, and 401 if the env var isn't set.
- **Expire immediately, not stale-while-revalidate**:
  - tags `erp-edited-pages`, `cms-page` and `erp-deleted-pages` (Next.js 16: `revalidateTag(tag, { expire: 0 })`; older versions: `revalidateTag(tag)`);
  - `revalidatePath(normalizedPath)`, after validating the path with a strict regex;
  - **every sitemap route** (`revalidatePath("/sitemap.xml")`, `revalidatePath("/sitemap_blogs.xml")`, …);
  - the deleted-paths cache (`clearDeletedPathsCache()`, Part D).
- **Response:** `{ ok: true, path }` with `Cache-Control: no-store`.
- **Secret:** the same secret must be set as `ERP_REVALIDATE_SECRET` in the ERP backend's environment.

## Part D: deleted pages (Page Delete Requests)

When a developer marks a Page Delete Request **Done** in the ERP, its URLs must disappear from this website. When the request is moved away from Done, the pages come back. Deleted pages are **blocked, not removed from the repo**: never delete any page's code.

`GET {{ERP_API_URL}}/public/{{SITE_DOMAIN}}/deleted-pages`:

```json
{ "success": true, "data": { "website": { "name": "…", "domain": "{{SITE_DOMAIN}}" }, "pages": [{ "path": "/villas/old-villa", "deletedAt": "2026-11-27T10:15:00.000Z" }] } }
```

`path` is decoded, lowercase, with a leading `/`, no trailing slash and no query string. It is never `/` (ignore `/` anyway). Each path covers its exact URL only, not its children. An empty list is normal.

1. **Server client** `getDeletedPaths()`, next to the other ERP clients (server only):
   - **Fetch and validate:** use a ~5 s timeout. Keep only entries whose `path` matches `^/[^\s?#]{1,2047}$` and isn't `/`. Normalize them with `normalizeEditPath` and return a `Set<string>`.
   - **Fail open:** on a network error, a 5xx or invalid JSON, log it and return the **last good set** (empty if there's none). An outage must never take pages offline, nor bring back pages that were already deleted.
   - **Cache:** use a module-level in-memory cache with a 30 s TTL and one in-flight request shared by concurrent callers. The list is read on every request and the rate limit is per IP, so it must not hit the ERP per request.
   - **Clearing:** export `clearDeletedPathsCache()` and call it from the revalidate route when both run in the same Node.js process. If middleware runs on the Edge or another isolate, the TTL is the upper bound: say so in the summary.
   - Skip the cache in development.
2. **Block with 410 Gone** in middleware (`proxy.ts` in Next.js 16, or the framework's request hook), **before** any page renders:
   - **Check:** normalize the pathname. If it's deleted, respond with:
     - status **410** (not 404, not a redirect);
     - headers `X-Robots-Tag: noindex` and `Cache-Control: no-store`;
     - a small self-contained HTML page in the site's look: "This page has been removed", a sentence, and a link home. Use inline minimal CSS with the site's colours and font names, and no client JS.

     If the framework can render the site's own not-found layout with status 410, do that instead. A rewrite that ends in 200 is not acceptable.
   - **Scope:** this applies to code-owned, ERP-created and ERP-edited pages alike; a deleted path wins over all of them.
   - **Matcher:** page requests only, `GET`/`HEAD` only. Skip `/_next/*`, `/api/*`, files with an extension, `/erp-preview`, `robots.txt`, `sitemap*.xml` and favicons.
   - **Existing middleware:** add this as one more step. Keep its behaviour and order.
3. **Listings:**
   - Remove deleted paths from every sitemap (Part E) and from automatic listings (blog index, related posts, generated "all services" lists).
   - Don't edit hand-written links in page content: list the files that still link to a deleted path in the summary.
4. **Sites without a JS framework:** the loader script can't set an HTTP status.
   - **PHP/WordPress:** use a `mu-plugin` or `template_redirect` hook with a 60 s cached transient (fail open, last good copy). For a deleted path, send `status_header(410)` and `X-Robots-Tag: noindex`, render the theme's 404 template and exit. Filter the sitemap (Yoast / Rank Math filters).
   - **Static hosting:** report the options (Netlify `_redirects` 410, Nginx `return 410`, a build step) instead of guessing.

## Part E: sitemaps

Every published, indexable ERP page must be in **exactly one** of this site's sitemaps: the right one, matching how the site already splits its own pages. A common bug to fix: a pages sitemap that skips everything under `/blogs` (because blogs "have their own sitemap"), while the blog sitemap only lists code-owned posts. Then ERP blog pages are in no sitemap at all.

1. **One rule for "which sitemap"** (e.g. `lib/seo/cms-sitemap.ts`, server only):
   1. **URL section first:** a slug nested under a section that has its own sitemap (`/blogs/x`, `/events/x`, `/villas/x`, `/services/x`, …) goes there. A section's hub itself (`/blogs`) stays where the site lists it today.
   2. **Then `pageType`:** `blog`/`article`/`post` → blog sitemap, `event` → events sitemap, and so on for every section sitemap the site has. Build the map from Step 0; don't invent sitemaps.
   3. **Otherwise** → the general pages sitemap. With a single `sitemap.xml`, everything goes in it and only the filtering below applies.
2. **`getCmsSitemapEntries(section, exclude)`:**
   - **Source:** the existing cached ERP pages list (never a new uncached fetch per sitemap). Fail open: an ERP error returns `[]`.
   - **Keep:** pages where `noindex` is false, the slug is valid (`^(\/[a-z0-9_-]+)+$` or the site's `isCmsSlug`), and the rule picks `section`.
   - **Drop:** paths the sitemap already lists from code (`exclude`), redirect sources, paths the site's filter excludes, and **deleted paths** (Part D).
   - **Returns** `{ path, lastmod }`. `lastmod` is `updatedAt`, else `publishedAt`, as `YYYY-MM-DD`; both may be missing, so fall back to the sitemap's default.
3. **In every sitemap route,** append its entries after the site's own, with the same `changefreq`/`priority` style as similar pages.
   - Remove any older ERP-page logic, so nothing is listed twice.
   - Sitemaps stay static/ISR (keep their `revalidate`).
   - Add a section sitemap to the sitemap index only if one that didn't exist is now needed.

## Fallback for sites without a JS framework (WordPress, static HTML, PHP)

Instead of Part B's own applier and Part C, add once, before `</body>`:

```html
<script src="{{ERP_API_URL}}/public/{{SITE_DOMAIN}}/page-edits.js"></script>
```

It fetches the latest published edits on every page view (uncached) and applies all of Part B, with built-in anti-flicker (`data-anti-flicker="off"` disables it). If the site has a CSP, allow `{{ERP_API_URL}}` in `script-src` and `connect-src`. Created pages (Part A) need a server-side template on such sites; deleted pages need the server-side step in Part D. Report what's possible instead of guessing.

## Environment variables

```
CMS_API_URL={{ERP_API_URL}}
CMS_SITE_DOMAIN={{SITE_DOMAIN}}
ERP_REVALIDATE_SECRET=<same long random value as in the ERP backend>
ERP_ADMIN_ORIGINS={{ERP_ADMIN_ORIGINS}}
```

Add them to `.env.example` with comments (no real secret values). Don't commit real `.env` files.

## Non-negotiables

- **Untrusted data:** ERP data is untrusted. Use allow-lists and type checks; HTML only through the sanitizers above; never run scripts.
- **Fail open:** the site works normally when the ERP is down or slow (timeouts, empty results, last good copies, no crashes, builds still pass).
- **Code-owned pages:** they are never replaced by ERP-created pages; edits only modify them. Deleted pages are blocked, never removed from the repo.
- **Theme:** ERP-created pages use the site's theme and components only (see the theme rule).
- **Scope:** don't change existing page designs, routes or SEO beyond what's described here.
- **Checks:** type-check, lint and build must pass.

## Acceptance checks (run them and report the results)

**Page Creation and preview**

1. **Publish and unpublish:** a page published in ERP Page Creation appears at its slug on the next refresh, with the site's own header, footer, fonts and section styling (compare it with a hand-built page). Unpublished, it's a 404 on the next refresh.
2. **SEO:** view the page's source. `<title>`, meta description, meta keywords, canonical and OG tags come from the ERP. Each `seo.schema` object is one `application/ld+json` script on this URL and no other; Google's Rich Results Test parses it.
3. **Rich text:**
   - an image set to "Wrap left, 50%" floats left at half width on desktop and is full width on mobile;
   - images load from `{{ERP_API_URL}}/uploads/…`;
   - internal links have no `target`/`nofollow` and one underline in the primary colour; external links open in a new tab;
   - a Comparison and a Difference Table are styled, show the highlight and ✓/✗, and scroll sideways on a phone.
4. **Live preview:**
   - `GET /api/erp-preview` → `{ "erpPreview": true }`, no-store.
   - `/erp-preview?token=abc` → the "Preview expired" message, HTTP 200, noindex.
   - `/erp-preview?token=<48 hex>` sends a CSP `frame-ancestors` listing the ERP origins and no `X-Frame-Options`; other pages keep their framing headers.
   - Typing in the ERP updates the preview within a few seconds without publishing, and keeps the scroll position.

**Page Editing**

5. **Basic edits:** edit an existing page (change a heading's text and colour, move a section, delete one, duplicate one) and click **Publish** once. Everything shows on the next refresh, the original never flashes for more than a moment, and navigating away and back leaves no leftovers.
6. **Added sections:** add a *Buttons*, a *Cards*, an *Image + text* and a *Custom (build your own)* section with a YouTube video. Each appears in the right place with the site's fonts and button colour, and the custom section's columns stack on phones. Drag a card and an added section elsewhere: the positions match the ERP.
7. **Buttons side by side and boldness:**
   - on an edited page, drag a button onto another button (drop on its left or right side): after publishing they sit in one row with a gap, keep their alignment, wrap on a phone, and leave no empty gap where the moved button was;
   - in an added *Buttons* section, add a third button: all three show in one row;
   - make a button's text lighter and a heading bolder with the Design tab's Boldness control: both match the ERP after publishing.
8. **Spacing and images:** set *Space inside/outside* per side, replace an image and a background image, edit text with bold and a link. Everything matches after publishing.
9. **Multi-colour text:**
   - colour one word of a heading red and two letters of another word blue, then publish: exactly those characters are coloured;
   - then set a colour on the whole heading in the Design tab and publish again: the rest changes, the coloured characters keep their colours.
10. **Copy & paste:**
   - copy a card from one section and paste it inside another section with a different background: it looks the same as the original;
   - copy a section on page A and paste it on page B, then publish both: page B shows it with the same look;
   - edit the pasted copy's text: the change shows.
11. **Icons:**
    - add an icon before a heading, an icon with a circle background inside a card, and an icon inside a heading before its text, then publish. Each shows at the chosen size and colour, and the in-heading icon sits on the same line as the words;
    - change the heading's text and publish again: the icon stays;
    - replace an icon: the new one shows.
12. **Updating and unpublishing:** change the page again and click **Update live site**: the new version shows on the next refresh. Unpublish: the original page shows on the next refresh.
13. **Hostile payload unit test:** feed `<img onerror>`, `<script>`, a `javascript:` link, an `<iframe>` from another site, an SVG with `onload`, a `color:url(…)` span, and custom CSS containing `} body{display:none}`. Everything is neutralised.

**Instant updates, deleted pages, sitemaps**

14. **Revalidate route:** `POST /api/erp-revalidate` without the secret → 401; with it → 200.
15. **Deleted pages:**
    - mark a delete request **Done**: within seconds (or the TTL on Edge), `curl -I` on that URL returns `410` with `X-Robots-Tag: noindex`, also with a trailing slash, uppercase letters or a query string;
    - a child path, the home page and other pages still return 200;
    - the URL is gone from the sitemap and from automatic listings;
    - move the request back to **Processing**: the page returns 200 again without a redeploy;
    - 50 requests in a row cause at most one `/deleted-pages` call per TTL window.
16. **Sitemaps:**
    - every published, indexable ERP page is in exactly one sitemap (list them with the sitemap each one landed in);
    - a blog page is in the blog sitemap, not the pages sitemap;
    - a `noindex` page is in none;
    - a newly published page appears in the right sitemap within seconds and leaves it when unpublished.

**Resilience**

17. **ERP unreachable:** with `CMS_API_URL` pointing to an unreachable host:
    - every existing page and every sitemap still renders;
    - pages deleted before the outage stay 410 (last good copy);
    - the build succeeds.
18. **Caching headers:** `GET /api/erp-edits` responds with `Cache-Control: no-store`.

Finish with a summary covering:

- files added and changed, and which parts already existed;
- the section type → component mapping (and the types skipped);
- ERP slugs that don't fit the site's routes;
- the section → sitemap map and the `pageType` values seen;
- where the deleted-pages check runs (Edge or Node.js) and the resulting delay;
- files that still link to deleted paths;
- where the framing headers were changed;
- env vars to set in production (and that `ERP_REVALIDATE_SECRET` must also be set in the ERP backend);
- anything that couldn't be done (client-rendered routes, CSP limits, script/prompt mismatches).
