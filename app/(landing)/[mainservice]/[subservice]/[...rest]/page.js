// app/(landing)/[mainservice]/[subservice]/[...rest]/page.js
// Nested ERP pages three or more segments deep ("/a/b/c"). No code-owned
// page lives this deep under the dynamic service routes, so this only renders
// pages created in the ERP and otherwise shows the normal 404.
import CmsRoute, { cmsPath, cmsRouteMetadata } from '@/components/cms/CmsRoute';

// Rendered on demand (no ERP calls at build time). Publishes refresh instantly
// via /api/erp-revalidate; this interval is only a safety net.
export const revalidate = 300;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { mainservice, subservice, rest } = await params;
  return cmsRouteMetadata(cmsPath([mainservice, subservice, ...rest]));
}

export default async function NestedCmsPage({ params }) {
  const { mainservice, subservice, rest } = await params;
  return <CmsRoute path={cmsPath([mainservice, subservice, ...rest])} />;
}
