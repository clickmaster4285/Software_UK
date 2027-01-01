'use client';

import { useBlogList } from '@/hooks/useBlog';
import { Skeleton } from '@/components/ui/skeleton';
import { BlogHubCard } from './BlogHubCard';

// Posts built as pages in this repo (app/(landing)/blog/<slug>/page.js).
const staticPosts = [
  {
    key: 'static:how-to-choose-a-software-development-company-in-the-uk',
    title: 'How to Choose a Software Development Company in the UK',
    excerpt:
      'Choosing a software development company is a buying decision, not a search exercise. The UK has thousands of firms that all describe themselves in the same words, yet they differ in what they actually build, how they work, what they charge and who owns the finished software.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-03T12:00:00Z',
    href: '/blog/how-to-choose-a-software-development-company-in-the-uk/',
  },
  {
    key: 'static:what-is-custom-software-development',
    title: 'What Is Custom Software Development?',
    excerpt:
      "Custom software development is the design and build of software for one organisation's own processes, data and users, instead of a product built for everyone. The software is made around the way that business already works, rather than making the business change to fit the software.",
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-04T12:00:00Z',
    href: '/blog/what-is-custom-software-development/',
  },
  {
    key: 'static:crm-software-development-build-or-buy',
    title: 'CRM Software Development: Should Your Business Build or Buy?',
    excerpt:
      'Customer relationships decide repeat business, referrals and cash flow, yet many UK firms still track them in spreadsheets and inboxes. A CRM system brings contacts, enquiries, quotes, orders and service history into one record.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-05T12:00:00Z',
    href: '/blog/crm-software-development-build-or-buy/',
  },
  {
    key: 'static:custom-software-vs-off-the-shelf-software',
    title: 'Custom Software vs Off-the-Shelf Software: Which Should Your Business Choose?',
    excerpt:
      'Choosing between custom software and off-the-shelf software is an important business decision. Custom software is developed around the specific requirements of an organisation, while off-the-shelf software is a ready-made product designed for a wider range of users.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-07T12:00:00Z',
    href: '/blog/custom-software-vs-off-the-shelf-software/',
  },
  {
    key: 'static:how-to-write-a-software-requirements-brief',
    title: 'How to Write a Software Requirements Brief',
    excerpt:
      'A software requirements brief turns a business problem into a project that a software development company can assess, price and plan. It explains what the business needs, who will use the software, which systems it must connect to and what success should look like.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-14T12:00:00Z',
    href: '/blog/how-to-write-a-software-requirements-brief',
  },
  {
    key: 'static:software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners',
    title: 'Software Development Life Cycle (SDLC): A Plain-English Guide for Business Owners',
    excerpt:
      'Understand the software development life cycle (SDLC), its seven stages, common models, project costs and security considerations for UK businesses.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-16T12:00:00Z',
    href: '/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners',
  },
  {
    key: 'static:custom-software-development-timeline-uk',
    title: 'Custom Software Development Timelines in the UK: What Business Leaders Can Expect',
    excerpt:
      'Explore typical UK custom software development timelines, from focused business tools to enterprise platforms, and the factors that affect delivery.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-17T12:00:00Z',
    href: '/blog/custom-software-development-timeline-uk',
  },
  {
    key: 'static:mvp-prototype-proof-of-concept',
    title: 'MVP, Prototype & Proof of Concept: What Business Leaders Need to Know',
    excerpt:
      'Understand the differences between MVP, prototype and proof of concept in software development, with UK business examples, development costs, technical considerations and real project outcomes.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-22T12:00:00Z',
    href: '/blog/mvp-prototype-proof-of-concept',
  },
  {
    key: 'static:api-integration-explained',
    title: 'API Integration Explained: How Connected Systems Save Your Team Hours Every Week',
    excerpt:
      'Understand API integration, its business benefits and real examples involving CRM, payments, ecommerce, banking, Xero and WhatsApp.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-29T12:00:00Z',
    href: '/blog/api-integration-explained',
  },
  {
    key: 'static:budget-for-custom-software',
    title: 'Budget for Custom Software: Key Cost Factors and Budget Considerations',
    excerpt:
      'Understand a budget for custom software, with UK price ranges, a real project example, running costs, risks and ownership points for business leaders.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-30T12:00:00Z',
    href: '/blog/budget-for-custom-software',
  },
  {
    key: 'static:how-ai-is-changing-software-development',
    title: 'AI in Software Development: How AI Is Changing Software Development in 2027',
    excerpt:
      'Discover how AI is changing software development in 2027, from coding agents and automation to business productivity, software quality and security.',
    category: 'Software Development',
    image: '/assets/software-development-icon.webp',
    imageFit: 'contain',
    createdAt: '2026-12-31T12:00:00Z',
    // Full URL so the link never points at the www host.
    href: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/how-ai-is-changing-software-development',
  },
];

// Site posts (admin blog, fetched in the browser) merged with published ERP
// blog pages (erpPosts, rendered on the server by ./page.js), newest first.
export default function BlogListClient({ erpPosts = [] }) {
  const { data: blogs, isLoading: loadingSitePosts } = useBlogList();
  const sitePosts = (blogs?.filter(post => post.published) || []).map((post) => ({
    key: post._id,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category || 'Article',
    image: post.image || 'https://via.placeholder.com/800x450?text=Insights',
    createdAt: post.createdAt,
    readTime: post.readTime || `${post.readTimeMinutes || 5} min`,
    href: `/blog/${post.slug || post._id}`,
  }));
  const seen = new Set(sitePosts.map((p) => p.href));
  const publishedBlogs = [...staticPosts, ...sitePosts, ...erpPosts.filter((p) => !seen.has(p.href))]
    .sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
  const isLoading = loadingSitePosts && publishedBlogs.length === 0;

  return (
    <main className="bg-white">
      <section className="page-hero">
        <div className="container">
          <span className="section-label">RESOURCES</span>
          <h1>Insights & Strategies</h1>
          <p className="hero-sub text-white/90 max-w-2xl mx-auto">
            Expert tips and insights on software engineering, cloud architecture, and digital transformation.
          </p>
        </div>
      </section>

      <section className="py-24 bg-surface">
        {/* Same content width as the service pages (e.g. /software-development) */}
        <div className="mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-64 w-full rounded-2xl" />
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publishedBlogs.map((post, index) => (
                <div
                  key={post.key}
                  className="opacity-0 animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
                >
                  <BlogHubCard
                    title={post.title}
                    excerpt={post.excerpt}
                    category={post.category}
                    image={post.image}
                    imageFit={post.imageFit}
                    href={post.href}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
