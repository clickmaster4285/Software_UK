// components/landing/sub-services/HeadlessCmsDevelopmentPage.jsx
// Dedicated content for /web-development/headless-cms-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the two internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const HEADLESS_CMS_DEV_SLUG = 'headless-cms-development';
export const HEADLESS_CMS_DEV_META_TITLE = 'Headless CMS Development Services UK | Clickmasters';
export const HEADLESS_CMS_DEV_META_DESCRIPTION =
  'Headless CMS development services in the UK. Clickmasters builds content platforms with API delivery and custom frontends for UK businesses.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs. The FAQPage schema uses the same questions and answers.
// `paragraphs` come first; optional `items` are bullets followed by `outro` paragraphs.
export const headlessCmsDevFaqs = [
  {
    question: 'What is the difference between a headless CMS and a traditional CMS?',
    paragraphs: [
      'A traditional CMS commonly manages content and the website presentation layer together. A headless CMS separates content management from the frontend and delivers content through APIs.',
      'This separation can offer more flexibility when content needs to reach different applications or digital channels. However, it also means the frontend and integrations need to be developed and maintained separately.',
    ],
  },
  {
    question: 'Which headless CMS should my business choose?',
    paragraphs: [
      'The right platform depends on your content structure, editorial workflows, technical requirements, integrations, budget and internal capabilities.',
      'Headless CMS platforms have different capabilities and operating models. We recommend comparing them against your actual requirements rather than choosing based on popularity alone.',
    ],
  },
  {
    question: 'Can you migrate our existing website to a headless CMS?',
    paragraphs: [
      'Yes, a migration can be planned around your existing CMS, content structure and website requirements.',
      'The work may include content transfer, content modelling, URL mapping, redirects, metadata and integration changes. Rankings cannot be guaranteed during a migration, but careful technical planning and post-launch monitoring can help reduce avoidable SEO risks.',
    ],
  },
  {
    question: 'Is a headless CMS good for SEO?',
    paragraphs: [
      'A headless CMS can support SEO, but it does not automatically improve search rankings. Results depend on how the frontend and content delivery are implemented.',
      'Important considerations include crawlability, indexability, rendering, page speed, metadata, canonical URLs, structured data, internal linking and mobile usability. These should be considered during development and tested before launch.',
    ],
  },
  {
    question: 'Can a headless CMS integrate with our existing business systems?',
    paragraphs: [
      'Yes, integrations may be possible where the relevant systems provide suitable APIs or other supported connection methods.',
      'Common requirements include CRM, ERP, e-commerce, payment, search, analytics and marketing automation integrations. The available functionality depends on the third-party platform, its API and the access permissions provided.',
    ],
  },
  {
    question: 'How much do headless CMS development services cost in the UK?',
    paragraphs: ['The published project price ranges are:'],
    items: [
      'Headless CMS Strategy: £3,000–£7,000.',
      'Next.js Headless Build: £18,000–£55,000.',
      'WordPress to Headless Migration: £15,000–£45,000.',
      'Content + Commerce: £20,000–£60,000.',
    ],
    outro: [
      'The final cost depends on content complexity, frontend requirements, integrations, migration scope and testing needs. Ongoing costs may include CMS subscriptions, hosting, API usage and maintenance. An accurate estimate requires a review of your requirements.',
    ],
  },
  {
    question: 'How long does a headless CMS project take?',
    paragraphs: ['Published project estimates are:'],
    items: [
      'Headless CMS Strategy: 1–2 weeks.',
      'Next.js Headless Build: 6–12 weeks.',
      'WordPress to Headless Migration: 6–12 weeks.',
      'Content and Commerce Projects: 7–14 weeks.',
    ],
    outro: [
      'The schedule is agreed upon after requirements and dependencies have been reviewed. Content volume, integrations, approvals and third-party access can affect delivery time.',
    ],
  },
  {
    question: 'Do I own my headless CMS platform?',
    paragraphs: ['You own the software we build for you.'],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const headlessCmsDevFaqSchemaItems = headlessCmsDevFaqs.map((f) => ({
  question: f.question,
  answer: [...f.paragraphs, ...(f.items || []).map((item) => `- ${item}`), ...(f.outro || [])].join('\n'),
}));

// `intro` is the opening paragraph; `lead` introduces the bullet list; `outro` follows it.
// Items and outro entries may be React nodes where the brief applies a link.
const services = [
  {
    title: 'Headless CMS Consulting and Platform Selection',
    intro: [
      'Choosing a headless CMS involves more than comparing features. The right platform depends on your content structure, editorial workflows, technical requirements, integrations and ongoing operating costs.',
    ],
    lead: 'Headless CMS platforms have different capabilities and operating models. We can help assess suitable options against your requirements, including:',
    items: [
      'Content types, fields and relationships.',
      'Editorial roles, permissions and approval workflows.',
      'Content preview and publishing requirements.',
      'API capabilities and integration needs.',
      'Hosting, licensing and ongoing operating costs.',
      'Scalability, security and long-term maintenance.',
    ],
    outro: ['The aim is to select an approach your team can operate and your developers can maintain.'],
  },
  {
    title: 'Headless CMS Implementation',
    intro: [
      'A headless CMS separates the content management system from the frontend presentation layer. Content is managed centrally and delivered through APIs to the applications that need it.',
    ],
    lead: 'Our implementation work can include:',
    items: [
      'CMS installation and configuration.',
      'Content type and field configuration.',
      'User roles and access permissions.',
      'API setup and content delivery.',
      'Editorial workflows and publishing controls.',
      'Environment configuration and deployment.',
    ],
    outro: ['The implementation is planned around your content requirements and the systems already in place.'],
  },
  {
    title: 'Custom Frontend Development',
    intro: [
      'A headless CMS needs a frontend that retrieves and presents content effectively. The frontend technology and rendering approach depend on the website, user experience and performance requirements.',
    ],
    lead: 'We can develop frontend experiences that include:',
    items: [
      'Responsive layouts for desktop, tablet and mobile.',
      'Reusable page templates and content components.',
      'API connections to retrieve CMS content.',
      'Navigation, search and content filtering.',
      'Content previews and publishing workflows.',
      'Technical SEO considerations, including metadata and rendering.',
    ],
    outro: [
      <>
        Our wider{' '}
        <Link href="/web-development/web-application-development" className={linkClass}>
          web application development services
        </Link>{' '}
        can also support projects that need more than a content-managed website.
      </>,
    ],
  },
  {
    title: 'Content Modelling and Editorial Workflows',
    intro: [
      'A clear content model makes information easier to manage, reuse and publish. Poorly planned content structures can create unnecessary complexity for editors and developers.',
    ],
    lead: 'We can help define:',
    items: [
      'Content types and reusable fields.',
      'Relationships between content items.',
      'Shared components and page structures.',
      'Categories, tags and taxonomies.',
      'Localised content requirements.',
      'Editorial roles, permissions and approval steps.',
    ],
    outro: [
      'We also consider how content editors will create, preview, update and publish information in everyday work.',
    ],
  },
  {
    title: 'Headless CMS Migration',
    intro: [
      'Moving from a traditional CMS to a headless architecture requires careful planning. Content, URLs, metadata, media files and existing integrations may all need attention.',
    ],
    lead: 'Migration work can include:',
    items: [
      'Reviewing the existing CMS and content structure.',
      'Mapping old content to the new model.',
      'Planning content transfer and validation.',
      'Mapping existing URLs and configuring redirects.',
      'Reviewing metadata, canonical URLs and internal links.',
      'Testing navigation, forms and integrations.',
      'Checking indexing and crawlability after launch.',
    ],
    outro: [
      'A migration does not guarantee that search rankings will remain unchanged. Rankings can be affected by URL changes, content differences, technical implementation and wider search conditions. Careful planning and post-launch monitoring help reduce avoidable risks.',
    ],
  },
  {
    title: 'API and Third-Party Integrations',
    intro: [
      'A headless CMS often needs to exchange information with other business systems. We can plan and implement integrations based on the APIs and access available.',
    ],
    lead: 'Potential integration requirements include:',
    items: [
      'CRM and customer management systems.',
      'ERP and operational platforms.',
      {
        key: 'ecommerce',
        node: (
          <>
            <Link href="/web-development/ecommerce-development" className={linkClass}>
              Ecommerce development
            </Link>{' '}
            and payment services.
          </>
        ),
      },
      'Product information and digital asset management systems.',
      'Search and analytics tools.',
      'Marketing automation platforms.',
      'Custom business applications.',
    ],
    outro: [
      'Integration scope depends on the third-party system, API documentation, authentication requirements and the data that needs to be exchanged.',
    ],
  },
  {
    title: 'Multilingual and Multichannel Content',
    intro: [
      'A headless architecture can support content delivery to multiple digital channels when the required frontends and integrations are developed.',
    ],
    lead: 'Depending on your requirements, this may include:',
    items: [
      'Multilingual content structures.',
      'Regional content variations.',
      'Website and mobile application delivery.',
      'Shared content across multiple websites.',
      'Localised metadata and navigation.',
      'Consistent content governance.',
    ],
    outro: [
      'A headless CMS does not automatically create additional channels. Each destination needs an appropriate integration or frontend.',
    ],
  },
  {
    title: 'Headless CMS Maintenance and Support',
    intro: [
      'A content platform needs ongoing attention after launch. Updates, monitoring and maintenance help keep the system secure and manageable.',
    ],
    lead: 'Support requirements may include:',
    items: [
      'CMS and dependency updates.',
      'API and integration checks.',
      'Bug fixes and technical improvements.',
      'Performance monitoring.',
      'Backup and recovery planning.',
      'Security and access-control reviews.',
      'Further development as requirements change.',
    ],
    outro: ['The support scope can be agreed upon around your platform, internal team and operational needs.'],
  },
];

const reasons = [
  {
    title: 'Software Development Experience',
    text: 'Clickmasters brings software development experience across different business requirements and industries. We consider the complete solution, including the CMS, frontend, APIs, integrations and ongoing operation.',
  },
  {
    title: 'Requirements-Led Recommendations',
    text: 'Not every business needs a headless architecture. A traditional CMS may be simpler and more cost-effective for a straightforward website. We assess your requirements before recommending an approach.',
  },
  {
    title: 'Content and Development Considerations',
    text: 'A successful platform must work for both content editors and developers. We consider content structures, publishing workflows, frontend requirements and system integrations together.',
  },
  {
    title: 'Clear Project Scope',
    text: 'We discuss requirements, technical dependencies, deliverables and responsibilities before development begins. This helps establish a shared understanding of the work involved.',
  },
  {
    title: 'Security and Data Protection',
    text: 'Security considerations can include access controls, authentication, secure API communication and appropriate handling of personal data. Where personal data is involved, the solution should account for applicable requirements such as the UK GDPR and Data Protection Act 2018.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We review your existing content platform, business objectives, editorial workflows and technical requirements. This helps identify the main project needs and dependencies.',
  },
  {
    title: '2. Platform and Architecture Planning',
    text: "We assess suitable CMS options, frontend requirements, content delivery methods and integration needs. The proposed architecture is based on the project's scope and operational requirements.",
  },
  {
    title: '3. Content Modelling and Development',
    text: 'We define content types, fields, relationships and editorial workflows. The development work then covers the CMS configuration, frontend and required APIs.',
  },
  {
    title: '4. Migration and Integration',
    text: 'Where required, we transfer content from the existing system and connect the platform to relevant third-party services. URL mapping, redirects and metadata are considered as part of migration planning.',
  },
  {
    title: '5. Testing and Review',
    text: 'We test the content platform, frontend, integrations and publishing workflows. Checks may include responsive behaviour, accessibility, security, performance and technical SEO.',
  },
  {
    title: '6. Deployment and Handover',
    text: 'After review and approval, the platform is prepared for deployment. Handover can cover system configuration, content workflows and relevant technical documentation.',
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
      {items.map((item) =>
        typeof item === 'string' ? <li key={item}>{item}</li> : <li key={item.key}>{item.node}</li>
      )}
    </ul>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function HeadlessCmsDevelopmentPage() {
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
              Headless CMS Development Services UK
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build a content platform that gives your business more control over how content is managed, delivered and
              displayed.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides headless CMS development services for UK businesses. We help plan and build content
              platforms that separate content management from the frontend, allowing content to be delivered through
              APIs to websites and other connected digital experiences.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our work can include CMS implementation, content modelling, custom frontend development, integrations and
              migration from an existing CMS.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are replacing a restrictive content system or planning a new digital platform, we can help you
              assess the requirements and choose an approach that suits your business.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">Discuss your headless CMS project with Clickmasters.</p>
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
              We design, build and support software for startups, SMEs and established businesses across the UK. Our
              work includes web applications, mobile applications, AI-powered tools, system integrations and software
              modernisation.
            </P>
            <P>We can discuss projects remotely.</P>
            <P>
              Our approach starts with understanding how your business manages content, who needs access to it and where
              that content must be delivered. This helps us recommend an architecture based on practical requirements
              rather than technology trends.
            </P>
            <P>
              We also consider security, accessibility, maintainability and relevant data protection requirements from
              the start.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Headless CMS Development Services</H2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.intro.map((text) => (
                  <p key={text} className={cardText}>
                    {text}
                  </p>
                ))}
                <p className={cardText}>{s.lead}</p>
                <Bullets items={s.items} />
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
          <H2>Why Choose Clickmasters?</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Headless CMS Development Process</H2>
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
          <H2>Headless CMS Development FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {headlessCmsDevFaqs.map((f, i) => (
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
