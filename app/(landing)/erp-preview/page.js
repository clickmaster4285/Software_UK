// app/(landing)/erp-preview/page.js
// Live preview for the ERP page editor: /erp-preview?token=<48 hex chars>.
// The editor's unsaved draft is fetched without any cache, parsed by the same
// parser as published pages (lib/cms.js) and rendered by the same view
// (CmsPageView: section renderer, blog article layout, rich text, JSON-LD)
// inside the same (landing) layout, Navbar and Footer, so it looks exactly
// like the published page. SEO metadata is built the same way, with robots
// forced to noindex, nofollow. Only the ERP admin origins may frame this
// route (next.config.mjs). The token is never logged or put in a URL.
import { cache } from 'react';
import { buildCmsMetadata, getCmsPreview, isPreviewToken } from '@/lib/cms';
import { getErpAdminOrigins } from '@/lib/erp-admin-origins';
import { CmsPageView } from '@/components/cms/CmsRoute';
import ErpPreviewRefresh from '@/components/cms/ErpPreviewRefresh';

// Dynamic on every request: no ISR, no data cache.
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

const NOINDEX = { index: false, follow: false, nocache: true };

// One ERP request per page render (shared by generateMetadata and the page).
const loadDraft = cache(async (token) => (isPreviewToken(token) ? getCmsPreview(token) : null));

const tokenOf = async (searchParams) => {
  const { token } = await searchParams;
  return typeof token === 'string' ? token : '';
};

export async function generateMetadata({ searchParams }) {
  const page = await loadDraft(await tokenOf(searchParams));
  if (!page) return { title: { absolute: 'Preview expired' }, robots: NOINDEX };
  return { ...buildCmsMetadata(page), robots: NOINDEX };
}

export default async function ErpPreviewPage({ searchParams }) {
  const page = await loadDraft(await tokenOf(searchParams));
  const origins = getErpAdminOrigins();

  if (!page) {
    return (
      <>
        <div className="h-20 md:h-24 bg-primary" aria-hidden />
        <section className="container flex min-h-[50vh] items-center justify-center py-24 text-center">
          <p className="font-body text-lg text-text-body">Preview expired. Reopen it from the ERP editor.</p>
        </section>
        <ErpPreviewRefresh allowedOrigins={origins} />
      </>
    );
  }

  return (
    <>
      <CmsPageView page={page} />
      <ErpPreviewRefresh allowedOrigins={origins} />
    </>
  );
}
