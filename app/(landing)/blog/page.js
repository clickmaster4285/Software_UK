// app/(landing)/blog/page.js
// Blog listing: the site's own posts (admin blog, loaded in the browser by
// BlogListClient) plus blog pages published in the ERP (loaded here on the
// server, cached with the cms-page tag), shown with the same BlogCard.
import { getCmsBlogCards } from '@/lib/cms';
import BlogListClient from './BlogListClient';

// Safety net only: ERP publishes expire the cache via /api/erp-revalidate.
export const revalidate = 300;

export default async function BlogPage() {
  const erpPosts = (await getCmsBlogCards()).map((post) => ({
    key: `erp:${post.slug}`,
    title: post.title,
    excerpt: post.excerpt,
    category: 'Article',
    image: post.image || 'https://via.placeholder.com/800x450?text=Insights',
    createdAt: post.publishedAt,
    readTime: '5 min',
    href: post.slug,
  }));
  return <BlogListClient erpPosts={erpPosts} />;
}
