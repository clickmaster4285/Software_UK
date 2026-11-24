// app/(landing)/blog/[id]/page.js
// A blog post published in the ERP at /blog/<post> renders on the server in
// the site's blog article layout (CmsArticle). Every other id is a post from
// the site's own admin blog, loaded in the browser as before (BlogPostClient).
import { getCmsPage, buildCmsMetadata } from '@/lib/cms';
import { withEditedPageSeo } from '@/lib/erp-edits';
import { CmsPageView, cmsPath } from '@/components/cms/CmsRoute';
import BlogPostClient from './BlogPostClient';

// Safety net only: ERP publishes expire the cache via /api/erp-revalidate.
export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const path = cmsPath(['blog', id]);
  const page = await getCmsPage(path);
  // Admin-blog posts keep the site's default metadata, as before.
  return withEditedPageSeo(path, page ? buildCmsMetadata(page) : {});
}

export default async function BlogPostPage({ params }) {
  const { id } = await params;
  const page = await getCmsPage(cmsPath(['blog', id]));
  if (page) return <CmsPageView page={page} />;
  return <BlogPostClient />;
}
