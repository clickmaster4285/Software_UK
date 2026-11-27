// components/cms/CmsRoute.jsx
// Renders whatever page the ERP has published at a URL path. The site's own
// Navbar and Footer come from app/(landing)/layout.js. Used as the fallback of
// the dynamic routes for paths no code-owned page claims:
//   /[mainservice]                    (one segment)
//   /[mainservice]/[subservice]       (two segments)
//   /[mainservice]/[subservice]/[...rest]
//   /blog/[id]                        (ERP blog posts at /blog/<post>)
// No per-page code: path in, page out.
import { notFound } from "next/navigation";
import { buildCmsMetadata, getCmsPage } from "@/lib/cms";
import { withEditedPageSeo } from "@/lib/erp-edits";
import CmsSectionRenderer, { renderableSections } from "./CmsSectionRenderer";
import CmsArticle, { isArticlePage } from "./CmsArticle";
import CmsJsonLd from "./CmsJsonLd";

/** "/a/b" from route segments (["a", "b"]). */
export function cmsPath(segments) {
    const decode = (s) => {
        try {
            return decodeURIComponent(String(s));
        }
        catch {
            return String(s);
        }
    };
    return `/${segments.map((s) => decode(s).toLowerCase()).join("/")}`;
}

export async function cmsRouteMetadata(path) {
    return withEditedPageSeo(path, buildCmsMetadata(await getCmsPage(path)));
}

/** One ERP page in the site's layout (shared by published pages and /erp-preview). */
export function CmsPageView({ page }) {
    // Blog pages use the site's own blog article layout (app/(landing)/blog/[id]).
    if (isArticlePage(page))
        return <CmsArticle page={page}/>;
    const sections = renderableSections(page);
    const first = sections[0]?.section;
    return (<div data-cms-page={page.slug} className="bg-white">
      {page.seo.schema.length > 0 && <CmsJsonLd items={page.seo.schema}/>}
      {/* Heroes are dark and sit under the transparent Navbar; anything else
          gets a navy band behind the Navbar so its white links stay readable. */}
      {first?.type !== "hero" && <div className="h-20 md:h-24 bg-primary" aria-hidden/>}
      <CmsSectionRenderer sections={sections}/>
    </div>);
}

export default async function CmsRoute({ path }) {
    const page = await getCmsPage(path);
    if (!page)
        notFound();
    return <CmsPageView page={page}/>;
}
