// app/(landing)/blog/[id]/page.js
// A blog post published in the ERP at /blog/<post> renders on the server in
// the site's blog article layout (CmsArticle). A published post from the site's
// own admin blog is loaded in the browser as before (BlogPostClient). Any other
// id is checked here on the server, so it answers a real 404.
import { cache } from 'react';
import { notFound } from 'next/navigation';
import BlogPost from '@/app/models/BlogPost';
import dbConnect from '@/lib/mongoose';
import { getCmsPage, buildCmsMetadata } from '@/lib/cms';
import { withEditedPageSeo } from '@/lib/erp-edits';
import { CmsPageView, cmsPath } from '@/components/cms/CmsRoute';
import BlogPostClient from './BlogPostClient';

// Safety net only: ERP publishes expire the cache via /api/erp-revalidate.
export const revalidate = 300;

// Same lookup as GET /api/blog/[id]: by ObjectId, then by slug, published only.
// A database error is thrown (a 500), never reported as a missing post.
const isPublishedSitePost = cache(async (id) => {
  // No database configured (e.g. a local preview): there are no admin posts.
  if (!process.env.MONGODB_URI) return false;
  await dbConnect();
  let post = null;
  if (/^[0-9a-fA-F]{24}$/.test(id)) post = await BlogPost.findById(id).select('published').lean();
  if (!post) post = await BlogPost.findOne({ slug: id }).select('published').lean();
  return Boolean(post?.published);
});

export async function generateMetadata({ params }) {
  const { id } = await params;
  const path = cmsPath(['blog', id]);
  const page = await getCmsPage(path);
  if (!page && !(await isPublishedSitePost(id))) return buildCmsMetadata(null);
  // Admin-blog posts keep the site's default metadata, as before.
  return withEditedPageSeo(path, page ? buildCmsMetadata(page) : {});
}

export default async function BlogPostPage({ params }) {
  const { id } = await params;
  const page = await getCmsPage(cmsPath(['blog', id]));
  if (page) return <CmsPageView page={page} />;
  if (!(await isPublishedSitePost(id))) notFound();
  return <BlogPostClient />;
}
