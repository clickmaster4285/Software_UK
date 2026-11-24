// app/(landing)/erp-preview/page.js
// Live preview for the ERP page editor: /erp-preview?token=<48 hex chars>.
// Renders the editor's unsaved draft with the same layout, Navbar, Footer and
// section renderer as a published ERP page. Never cached, never indexed, and
// only frameable by the ERP admin origins (next.config.mjs).
import { getCmsPreview, isPreviewToken } from '@/lib/cms';
import { getErpAdminOrigins } from '@/lib/erp-admin-origins';
import { CmsPageView } from '@/components/cms/CmsRoute';
import ErpPreviewRefresh from '@/components/cms/ErpPreviewRefresh';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: { absolute: 'ERP preview' },
  robots: { index: false, follow: false, nocache: true },
};

export default async function ErpPreviewPage({ searchParams }) {
  const { token } = await searchParams;
  const value = typeof token === 'string' ? token : '';
  const page = isPreviewToken(value) ? await getCmsPreview(value) : null;
  const origins = getErpAdminOrigins();

  if (!page) {
    return (
      <>
        <div className="h-20 md:h-24 bg-primary" aria-hidden />
        <section className="container py-24 text-center">
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-primary">Preview expired</h1>
          <p className="mt-3 font-body text-text-body">Reopen it from the ERP page editor.</p>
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
