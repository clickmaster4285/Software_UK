// components/landing/sub-services/JamstackDevelopmentPage.jsx
// Dedicated content for /web-development/jamstack-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the three internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const JAMSTACK_DEV_SLUG = 'jamstack-development';
export const JAMSTACK_DEV_META_TITLE = 'Jamstack Development Services UK | Clickmasters';
export const JAMSTACK_DEV_META_DESCRIPTION =
  'Jamstack development services in the UK. Clickmasters builds fast, flexible websites with modern frontends, APIs and headless CMS integration.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs. The FAQPage schema uses the same questions and answers.
// `paragraphs` come first; optional `items` are bullets followed by `outro` paragraphs.
export const jamstackDevFaqs = [
  {
    question: 'Is Jamstack good for SEO?',
    paragraphs: [
      'Jamstack can support SEO-friendly websites, but it does not guarantee higher rankings. Search performance depends on crawlable content, rendering, page structure, metadata, internal links, performance and other technical and content factors. The implementation should be tested to confirm that search engines can access the important page content.',
    ],
  },
  {
    question: 'What is the difference between Jamstack and a headless CMS?',
    paragraphs: [
      'Jamstack describes a wider web architecture that separates the frontend from backend services. A headless CMS is a content management system that delivers content independently of the frontend. A headless CMS can be one part of a Jamstack website, but the two terms do not mean the same thing.',
    ],
  },
  {
    question: 'Can an existing WordPress website be migrated to Jamstack?',
    paragraphs: [
      'Yes, an existing WordPress website can be assessed for migration. The work may include content and media migration, frontend redevelopment, CMS integration, URL mapping, redirects and SEO checks. The best approach depends on the current website, its plugins, content and required functionality. Migration does not guarantee unchanged search rankings.',
    ],
  },
  {
    question: 'Which framework is best for a Jamstack website?',
    paragraphs: [
      'There is no single best framework for every project. Different frameworks support different development and rendering approaches. The right option depends on your website, content, dynamic features, integrations, team requirements and maintenance plans.',
    ],
  },
  {
    question: 'How much do Jamstack development services cost in the UK?',
    paragraphs: ['The published Clickmasters estimates are:'],
    items: [
      'Jamstack Architecture Review: £2,000–£5,000.',
      'Next.js Marketing Site: £10,000–£28,000.',
      'Next.js SaaS Application: £15,000–£45,000.',
      'WordPress to Jamstack Migration: £12,000–£40,000.',
    ],
    outro: [
      'These are indicative project ranges, not fixed quotations. The final cost depends on design, content volume, frontend complexity, CMS requirements, integrations, migration work, testing and security needs. Ongoing costs may also include hosting, CMS subscriptions, API usage and maintenance. An accurate estimate requires a review of your requirements.',
    ],
  },
  {
    question: 'How long does a Jamstack project take?',
    paragraphs: ['The currently published estimates are:'],
    items: [
      'Jamstack Architecture Review: around 1 week.',
      'Next.js Marketing Site: around 4–8 weeks.',
      'Next.js SaaS Application: around 6–10 weeks.',
      'WordPress to Jamstack Migration: around 5–10 weeks.',
    ],
    outro: [
      'These are estimates rather than guaranteed delivery dates. The schedule depends on project scope, content, integrations, approvals, migration requirements and testing. We agree a project schedule after reviewing the requirements and dependencies.',
    ],
  },
  {
    question: 'Is Jamstack suitable for ecommerce websites?',
    paragraphs: [
      "It can be suitable for e-commerce businesses that need a flexible frontend and integrations with a separate commerce platform. Products, baskets, checkout, payments and orders must be connected correctly through the relevant services and APIs. The architecture should be assessed against the store's features and operating requirements.",
    ],
  },
  {
    question: 'Do I own my Jamstack website?',
    paragraphs: ['You own the software we build for you.'],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const jamstackDevFaqSchemaItems = jamstackDevFaqs.map((f) => ({
  question: f.question,
  answer: [...f.paragraphs, ...(f.items || []).map((item) => `- ${item}`), ...(f.outro || [])].join('\n'),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list; `outro` follows it.
// Intro and outro entries may be React nodes where the brief applies a link.
const services = [
  {
    title: 'Jamstack Website Development',
    intro: [
      'We build Jamstack websites around your business goals, content and users. The architecture can support corporate websites, marketing platforms and content-rich websites.',
    ],
    lead: 'Projects may include:',
    items: [
      'Responsive website design and frontend development.',
      'Reusable page layouts and content components.',
      'Navigation, search and contact forms.',
      'Landing pages and structured content.',
      'Integration with content management systems.',
      'Analytics and third-party services.',
      'Accessibility and performance considerations.',
    ],
    outro: ['The aim is to provide a website that is practical to manage and can evolve as your requirements change.'],
  },
  {
    title: 'Jamstack Frontend Development',
    intro: [
      <>
        A decoupled frontend gives developers more control over the presentation layer without tying every interface
        decision to the CMS or backend. We develop frontend experiences around your users and the functionality your
        platform needs, from marketing websites to{' '}
        <Link href="/web-development/web-application-development" className={linkClass}>
          web application development
        </Link>{' '}
        projects with account areas and dynamic features.
      </>,
    ],
    lead: 'This can include:',
    items: [
      'Responsive interfaces for desktop, tablet and mobile.',
      'Reusable components and design systems.',
      'Interactive elements and dynamic content.',
      'API-connected data and search.',
      'Forms, account areas and user journeys.',
      'Accessibility and browser testing.',
      'Frontend performance improvements.',
    ],
    outro: [
      "The frontend framework and rendering approach are selected according to the project's content, functionality and technical requirements.",
    ],
  },
  {
    title: 'Next.js and Modern Framework Development',
    intro: [
      'Modern frontend frameworks can support static, server-rendered and hybrid website experiences. Next.js can use static generation, server-side rendering, incremental updates and hybrid delivery to support different types of websites and applications.',
      'The choice of rendering approach depends on how often content changes, which features need dynamic data, how pages should be delivered and the technical requirements of the project. We assess these factors before recommending an approach. A popular technology is not automatically the right choice for every business.',
    ],
    outro: [],
  },
  {
    title: 'Headless CMS Integration',
    intro: [
      "A headless CMS manages content separately from the website's frontend. Editors work in the CMS, while the frontend retrieves and displays content through APIs.",
      'This can help businesses manage structured content without tying the editing system to one presentation layer.',
    ],
    lead: 'Integration work may include:',
    items: [
      'CMS and frontend connection.',
      'Content types, fields and relationships.',
      'Content delivery APIs.',
      'Preview and publishing workflows.',
      'Editor roles and permissions.',
      'Content migration and validation.',
      'Content reuse across supported digital channels.',
    ],
    outro: [
      'Headless CMS platforms have different capabilities, pricing and operating models, so platform selection should follow your content and editorial requirements.',
      <>
        For projects focused primarily on content architecture, see our{' '}
        <Link href="/web-development/headless-cms-development" className={linkClass}>
          headless CMS development services
        </Link>{' '}
        page.
      </>,
    ],
  },
  {
    title: 'Jamstack API and Backend Integration',
    intro: [
      'Jamstack websites can use APIs to connect the frontend with business systems and dynamic functionality. This allows different services to handle the tasks they are designed for.',
    ],
    lead: 'Depending on the project, integrations may include:',
    items: [
      'CRM and ERP systems.',
      'Product and inventory data.',
      'Payment and ecommerce services.',
      'Search and filtering.',
      'Authentication and user accounts.',
      'Booking and enquiry systems.',
      'Analytics and marketing platforms.',
      'Internal databases and third-party applications.',
    ],
    outro: [
      'We consider how information moves between systems, how access is controlled and how errors are handled. API dependencies and third-party service limits should be considered during planning.',
    ],
  },
  {
    title: 'Jamstack Ecommerce Development',
    intro: [
      'A Jamstack ecommerce frontend can connect to a separate commerce platform for products, pricing, baskets, checkout and order management. This approach may suit businesses that need more frontend flexibility or have specific customer journeys.',
    ],
    lead: 'An ecommerce project may involve:',
    items: [
      'Product catalogue and category pages.',
      'Product information and search.',
      'Shopping basket and checkout integration.',
      'Payment and order workflows.',
      'Inventory and product data connections.',
      'Customer account functionality.',
      'Analytics and marketing integrations.',
    ],
    outro: [
      <>
        The commerce platform remains responsible for the functions it supports. The frontend and integrations must be
        designed around its APIs and business rules. For related work, explore our{' '}
        <Link href="/web-development/ecommerce-development" className={linkClass}>
          ecommerce development services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Jamstack Website Migration',
    intro: [
      'Moving an existing website to Jamstack requires more than rebuilding its frontend. Content, URLs, metadata, integrations and search visibility must all be considered.',
    ],
    lead: 'Migration work may include:',
    items: [
      'Reviewing the existing website and architecture.',
      'Mapping current pages and content.',
      'Planning the new content model.',
      'Rebuilding frontend templates and components.',
      'Migrating content and media.',
      'Connecting the CMS and APIs.',
      'Mapping URLs and implementing redirects.',
      'Transferring relevant metadata and structured data.',
      'Testing functionality, links and analytics.',
      'Reviewing the new website before launch.',
    ],
    outro: [
      'We assess whether migration is likely to provide enough value before recommending it. Changes to URLs, content, rendering or internal links can affect organic visibility. Careful planning reduces avoidable risks, but no developer can guarantee that rankings will remain unchanged after a migration.',
    ],
  },
  {
    title: 'Jamstack Maintenance and Support',
    intro: [
      'A Jamstack website still needs maintenance after launch. Its frontend, CMS, APIs, dependencies and hosting services may change over time.',
    ],
    lead: 'Support requirements can include:',
    items: [
      'Frontend updates and bug fixes.',
      'CMS and content workflow changes.',
      'API and third-party integration updates.',
      'Dependency and security updates.',
      'Performance reviews.',
      'Deployment and build improvements.',
      'Troubleshooting and new functionality.',
    ],
    outro: ['The support arrangement and responsibilities are agreed according to the project and the services required.'],
  },
];

const reasons = [
  {
    title: 'Architecture Based on Your Requirements',
    texts: [
      'Jamstack is not the right solution for every website. We consider your existing systems, content needs, integrations and future plans before deciding whether a decoupled architecture is appropriate.',
    ],
  },
  {
    title: 'A Joined-Up Development Approach',
    texts: [
      'A Jamstack project involves more than frontend code. The CMS, APIs, hosting, deployment and testing all need to work together. We consider these parts as one connected solution.',
    ],
  },
  {
    title: 'Practical Content Management',
    texts: [
      'A modern frontend should not make everyday content updates harder. We consider editor access, content structures, preview requirements and publishing workflows when planning CMS integration.',
    ],
  },
  {
    title: 'SEO Considered During Development',
    texts: [
      'Search visibility depends on more than the choice of framework. We consider page rendering, crawlable content, metadata, canonical URLs, internal links, redirects and structured data where relevant.',
      'Static generation, server-side rendering and hybrid rendering can make page content available in the initial HTML, but the correct approach depends on the page and its functionality. Search performance still requires proper implementation and testing.',
    ],
  },
  {
    title: 'Security and Maintainability',
    texts: [
      'Separating the frontend from backend systems can reduce some architectural dependencies, but it does not remove security or maintenance responsibilities. We consider API access, authentication, CMS permissions, dependencies and data handling as part of the technical design.',
    ],
  },
  {
    title: 'Experience Across Software Projects',
    texts: [
      'Our experience across software development projects helps us consider how a website fits into the wider business environment. We look beyond the initial launch to integrations, future changes and the practical needs of the people who will use and manage the platform.',
    ],
  },
];

const processSteps = [
  {
    title: 'Step 1: Requirements and Architecture Review',
    text: 'We discuss your business goals, users, existing website, content, integrations and technical requirements. This helps establish whether Jamstack is suitable and what the project needs to achieve.',
  },
  {
    title: 'Step 2: Technology and Solution Planning',
    text: 'We define the proposed frontend, rendering approach, CMS, APIs and hosting requirements. The plan considers functionality, content workflows, security, SEO and future maintenance.',
  },
  {
    title: 'Step 3: Design and Frontend Development',
    text: 'We develop the website structure, page layouts and reusable components. The interface is built around the agreed user journeys and responsive requirements.',
  },
  {
    title: 'Step 4: CMS and API Integration',
    text: 'We connect the frontend to the agreed content platform and other required systems. Content structures, data flows, permissions and dynamic features are configured according to the project scope.',
  },
  {
    title: 'Step 5: Testing and Review',
    text: 'We test the website across relevant devices and browsers. Checks can cover functionality, forms, links, content, accessibility, performance, integrations, redirects and search-related implementation.',
  },
  {
    title: 'Step 6: Deployment and Handover',
    text: 'We prepare the agreed production environment and deployment process. Before launch, we review the release and provide the documentation and handover agreed for the project.',
  },
  {
    title: 'Step 7: Ongoing Maintenance',
    text: 'After launch, support can cover updates, fixes, dependency changes, integrations and further development under the agreed support arrangement.',
  },
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

function H2({ children, className = '' }) {
  return (
    <h2 className={`font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary ${className}`}>
      {children}
    </h2>
  );
}

function P({ children, className = '' }) {
  return <p className={`mt-5 font-body text-lg leading-8 text-slate-600 ${className}`}>{children}</p>;
}

function Bullets({ items }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function JamstackDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28" style={heroGradient}>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          aria-hidden
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className={`${WIDE} relative`}>
          <div className="max-w-4xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Jamstack Development Services UK
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build a website or web application that gives your business greater control over performance, content and
              integrations. Clickmasters provides Jamstack development services for UK businesses, from architecture
              planning and frontend development to headless CMS integration, migration and ongoing support.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Traditional website platforms can become difficult to adapt as your business grows. You may need a more
              flexible frontend, better content delivery, new integrations or a website that supports several digital
              channels.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Jamstack is an architectural approach that separates the frontend from backend services and content
              management. It commonly combines pre-rendered pages, JavaScript and APIs to deliver websites and dynamic
              functionality.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We plan the architecture around your requirements, users and existing systems. Whether you need a new
              Jamstack website, a content platform or a migration from an existing CMS, we can help you assess the right
              approach.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your Jamstack project with Clickmasters. Tell us what you need to build or improve, and we can
              discuss the requirements, suitable architecture and next steps.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a London-based software development company with 10+ years of experience, 200+ projects
              delivered, 50+ clients served and experience across 12+ industries.
            </P>
            <P>
              We design, build and support software for UK businesses, including websites, web applications,
              integrations and digital platforms. Our work considers the full project, from the initial requirements
              and technical decisions to testing, deployment and future maintenance.
            </P>
            <P>
              For Jamstack projects, we consider how the frontend, content management system, APIs and hosting
              environment need to work together. We can discuss projects remotely.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Jamstack Development Services</H2>
          <P className="max-w-5xl">
            We provide Jamstack development services for businesses that need a flexible frontend, API-connected systems
            and a suitable content or commerce platform. The exact approach depends on the website, functionality and
            systems involved.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.intro.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
                {s.lead && <p className={cardText}>{s.lead}</p>}
                {s.items && <Bullets items={s.items} />}
                {s.outro.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters for Jamstack Development?</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                {r.texts.map((text) => (
                  <p key={text} className="mt-3 font-body text-base leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Jamstack Development Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <p className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Jamstack Development FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {jamstackDevFaqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">{f.question}</h3>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 md:pb-6">
                  {f.paragraphs.map((text) => (
                    <p key={text} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                      {text}
                    </p>
                  ))}
                  {f.items && <Bullets items={f.items} />}
                  {(f.outro || []).map((text) => (
                    <p key={text} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                      {text}
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
