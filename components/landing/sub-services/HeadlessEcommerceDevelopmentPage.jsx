// components/landing/sub-services/HeadlessEcommerceDevelopmentPage.jsx
// Dedicated content for /web-development/headless-ecommerce
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the four internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const HEADLESS_ECOMMERCE_DEV_SLUG = 'headless-ecommerce';
export const HEADLESS_ECOMMERCE_DEV_META_TITLE = 'Headless Ecommerce Development Services UK | Clickmasters';
export const HEADLESS_ECOMMERCE_DEV_META_DESCRIPTION =
  'Headless ecommerce development services for UK businesses. Clickmasters builds custom shopfronts, commerce integrations and flexible ecommerce platforms.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const ctaLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
// `paragraphs` come first; optional `items` are bullets followed by `outro` paragraphs.
export const headlessEcommerceDevFaqs = [
  {
    number: '1.',
    question: 'How much do headless e-commerce development services cost in the UK?',
    paragraphs: [
      'The cost depends on the type of project, platform, integrations and required functionality. Our pricing tiers are:',
    ],
    items: [
      'Headless Audit: £3,000–£7,000, 1–2 weeks.',
      'Custom Medusa Build: £25,000–£60,000, 8–14 weeks.',
      'Shopify Headless: £20,000–£55,000, 8–12 weeks.',
      'Enterprise Composable: £50,000–£150,000, 4–9 months.',
    ],
    outro: ['The final price depends on the agreed project scope and requirements.'],
  },
  {
    number: '2.',
    question: 'Is headless ecommerce better than a traditional ecommerce website?',
    paragraphs: [
      'Not always. Headless can be useful when you need a highly customised shopfront, complex integrations or multiple customer-facing channels. A traditional platform may be more suitable when its existing themes and features meet your needs with less development and maintenance.',
    ],
  },
  {
    number: '3.',
    question: 'Can you build a headless Shopify website?',
    paragraphs: [
      "Yes. Clickmasters' headless Shopify capability includes custom React shopfront development connected to the Shopify Shopfront API. Shopify can continue to manage commerce operations while the separate frontend controls the customer-facing experience.",
    ],
  },
  {
    number: '4.',
    question: 'Can headless ecommerce connect to ERP, CRM and PIM systems?',
    paragraphs: [
      'It can, provided the relevant platforms offer suitable integration methods and the required data access. Integration planning considers product information, stock, customer records, pricing and orders, including which system is responsible for each type of data.',
    ],
  },
  {
    number: '5.',
    question: 'Does headless ecommerce improve SEO and website speed?',
    paragraphs: [
      'It can provide more control over page rendering, performance and technical SEO, but improvements are not automatic. The result depends on frontend implementation, API response times, caching, content delivery, page structure and technical configuration.',
    ],
  },
  {
    number: '6.',
    question: 'Can I migrate my existing ecommerce website to a headless platform?',
    paragraphs: [
      'Yes. A migration can include the shopfront, product data, content, customer information, integrations and URL handling. The migration plan should also cover redirects, canonical URLs, indexable pages and testing to reduce avoidable disruption to search visibility.',
    ],
  },
  {
    number: '7.',
    question: 'How long does a headless ecommerce project take?',
    paragraphs: ['The estimated timeline depends on the project type:'],
    items: [
      'Headless Audit: 1–2 weeks.',
      'Custom Medusa Build: 8–14 weeks.',
      'Shopify Headless: 8–12 weeks.',
      'Enterprise Composable: 4–9 months.',
    ],
    outro: ['Actual delivery depends on integrations, migration requirements, project scope, feedback and approval stages.'],
  },
  {
    number: '8.',
    question: 'Will I own my headless ecommerce website and source code?',
    paragraphs: ['You own the software we build for you.'],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const headlessEcommerceDevFaqSchemaItems = headlessEcommerceDevFaqs.map((f) => ({
  question: f.question,
  answer: [...f.paragraphs, ...(f.items || []).map((item) => `- ${item}`), ...(f.outro || [])].join('\n'),
}));

// `intro` paragraphs come first; `lead` introduces the bullet list; `outro` follows it.
// Outro entries may be React nodes where the brief applies a link.
const services = [
  {
    title: '1. Headless Ecommerce Website Development',
    intro: [
      'We build custom shopfronts that connect to a separate ecommerce backend through APIs. This approach gives you greater control over how customers browse products and interact with your brand.',
    ],
    lead: 'Development can include:',
    items: [
      'Custom shopfront design and responsive page layouts.',
      'Homepage, category and product page development.',
      'Product search, filters and navigation.',
      'Product options, variants and pricing displays.',
      'Shopping basket and customer account interfaces.',
      'Mobile shopping experiences.',
      'Frontend connections to commerce APIs.',
      'Server-side rendering and static page generation where appropriate.',
    ],
    outro: [
      <>
        We use Next.js App Router for headless shopfront development. The rendering approach is selected around the
        content, product data and update requirements of the store. If you need a{' '}
        <Link href="/web-development/ecommerce-development" className={linkClass}>
          wider ecommerce development solution
        </Link>
        , we can also consider the wider requirements of your online store.
      </>,
    ],
  },
  {
    title: '2. Shopify Headless Development',
    intro: [
      'Shopify can continue to manage your products, orders and commerce operations while a separate shopfront provides more control over the customer experience.',
      'Our Shopify headless capability includes connecting a custom React frontend to the Shopify Shopfront API, with Shopify Plus considered where the project requirements call for it.',
    ],
    lead: 'This work can involve:',
    items: [
      'Custom shopfront interfaces.',
      'Product and collection data connections.',
      'Product variants and availability.',
      'Shopping basket functionality.',
      'Customer-facing commerce journeys.',
      'API connections between the shopfront and Shopify.',
      'Content integration for product-led landing pages.',
    ],
    outro: [
      <>
        Headless Shopify is not necessary for every store. If a standard Shopify theme can meet your requirements, it
        may be the simpler and more cost-effective option. For projects that need a conventional Shopify store, explore
        our{' '}
        <Link href="/web-development/shopify-development" className={linkClass}>
          Shopify development services
        </Link>
        .
      </>,
    ],
  },
  {
    title: '3. Medusa.js Headless Commerce Development',
    intro: [
      'Medusa.js provides an open-source commerce foundation for projects that need control over their commerce logic and supporting systems.',
      'We can use Medusa.js as the commerce backend for a headless implementation where its architecture fits the project.',
    ],
    lead: 'The work can include:',
    items: [
      'Commerce backend setup and configuration.',
      'Product and catalogue structures.',
      'Shopfront API connections.',
      'Custom business rules.',
      'Cart and order workflows.',
      'Integration planning.',
      'Data and backend configuration.',
    ],
    outro: [
      'The aim is to build a commerce system around your operational needs rather than introduce custom functionality without a clear reason.',
    ],
  },
  {
    title: '4. Headless CMS and Content Integration',
    intro: [
      'A headless CMS allows your team to manage website content separately from the ecommerce platform. It can support editorial pages, campaigns, buying guides and other content-led shopping experiences.',
      'Our capabilities include connecting Sanity and Contentful with a commerce platform.',
    ],
    lead: 'Depending on the chosen CMS and project scope, the work can cover:',
    items: [
      'Content models for pages and reusable sections.',
      'Product-related editorial content.',
      'CMS and commerce API connections.',
      'Content delivery to the shopfront.',
      'Page preview and publishing workflows.',
      'Reusable content components.',
      'Content organisation for different shopfronts.',
    ],
    outro: [
      <>
        The content workflow should be planned before development. Otherwise, a flexible shopfront can leave marketing
        teams dependent on developers for routine updates. You can also explore our{' '}
        <Link href="/web-development/headless-cms-development" className={linkClass}>
          headless CMS development services
        </Link>
        .
      </>,
    ],
  },
  {
    title: '5. Ecommerce API and System Integration',
    intro: [
      'A headless shopfront depends on reliable communication between the systems behind it. Product, pricing, inventory and order information may need to move between the commerce platform and other business applications.',
    ],
    lead: 'Integration requirements can include:',
    items: [
      'REST and GraphQL API connections, where supported by the selected platforms.',
      'Product and catalogue data exchange.',
      'Stock and availability updates.',
      'Customer and order data connections.',
      'ERP, CRM and PIM integration planning.',
      'Webhook-based event handling where available.',
      'Data validation and error handling.',
      'Integration testing and troubleshooting.',
    ],
    outro: [
      'We consider how information moves between systems, which platform owns each data item and how failed updates should be identified. This helps reduce the risk of inconsistent product, stock or order information.',
    ],
  },
  {
    title: '6. Omnichannel Headless Commerce',
    intro: [
      'A shared commerce backend can support different customer-facing experiences through APIs. This can be useful when a business needs more than one shopfront or wants to connect its online store with other digital channels.',
    ],
    lead: 'Depending on the architecture, requirements may include:',
    items: [
      'Multiple shopfronts or brands.',
      'Different regional shopping experiences.',
      'Website and mobile application connections.',
      'Shared product and catalogue data.',
      'Consistent pricing and availability.',
      'Channel-specific content and presentation.',
    ],
    outro: [
      'Each channel still needs suitable testing and data rules. A shared backend does not automatically make every channel consistent.',
    ],
  },
  {
    title: '7. Headless Ecommerce Migration',
    intro: [
      'Moving to headless ecommerce involves more than rebuilding the frontend. Existing products, customers, orders, URLs, integrations and content may all need to be reviewed before the new platform goes live.',
      'Our approach includes phased migration from legacy ecommerce platforms.',
    ],
    lead: 'Migration planning can cover:',
    items: [
      'Reviewing the existing platform and architecture.',
      'Mapping product, customer and order data.',
      'Reviewing existing URLs and indexed pages.',
      'Planning redirects and canonical URLs.',
      'Rebuilding required shopfront functionality.',
      'Connecting the new frontend and commerce backend.',
      'Testing data accuracy and important customer journeys.',
      'Checking the new site before launch.',
    ],
    outro: [
      'A phased approach can help businesses replace parts of an existing system in a controlled way. The migration plan depends on the complexity of the current platform.',
    ],
  },
  {
    title: '8. Headless Ecommerce Testing and Ongoing Development',
    intro: [
      'A headless store has several connected parts. The shopfront, CMS, commerce backend and external integrations must work together under normal business conditions.',
    ],
    lead: 'Testing and development work can include:',
    items: [
      'Product browsing and search tests.',
      'Basket and checkout journey checks.',
      'API and integration testing.',
      'Product and stock data validation.',
      'Responsive interface testing.',
      'Performance checks.',
      'Error handling and release checks.',
      'Further development as business requirements change.',
    ],
    outro: [
      'The ongoing work required depends on the chosen architecture, hosting arrangements, third-party services and internal technical resources.',
    ],
  },
];

const reasons = [
  {
    title: 'Architecture Based on Your Requirements',
    text: 'Headless is an architectural choice, not a requirement for every online store. We consider your existing platform, customer experience, integrations and future plans before defining the proposed solution.',
  },
  {
    title: 'Shopfront and Backend Considered Together',
    text: 'A custom frontend is only one part of the system. We also consider product data, pricing, orders, content and the APIs connecting the different components.',
  },
  {
    title: 'Clear Technical Decisions',
    text: 'We explain the purpose of the proposed architecture and the role of each major component. You should understand what is being built, why it is needed and what your business will need to maintain.',
  },
  {
    title: 'Attention to Search Visibility',
    text: 'Headless development needs careful technical SEO planning. We consider crawlable page content, rendering, metadata, canonical URLs and product information so that search engines can access important pages.',
  },
  {
    title: 'Ownership of Your Software',
    text: 'You own the software we build for you.',
  },
  {
    title: 'Communication Throughout the Project',
    text: 'We discuss requirements, review progress and share important decisions during delivery. You can raise questions and review agreed work at relevant project stages.',
  },
];

const processSteps = [
  {
    title: '1. Paid Discovery and Requirements',
    text: 'We discuss your business goals, existing ecommerce platform, customer journeys, technical limitations and integration needs. This helps establish whether headless is suitable and what the project should include.',
  },
  {
    title: '2. Architecture and Project Planning',
    text: 'We define the proposed shopfront, commerce backend, CMS and API connections. We also identify migration needs, technical dependencies, project scope and delivery priorities.',
  },
  {
    title: '3. Shopfront Design and Development',
    text: 'We develop the customer-facing experience around your products and users. This includes page layouts, navigation, product presentation and responsive behaviour.',
  },
  {
    title: '4. Backend and API Integration',
    text: 'We connect the shopfront to the selected commerce platform and CMS. Required product, customer, pricing and order data flows are implemented according to the agreed scope.',
  },
  {
    title: '5. Testing and Review',
    text: 'We test the shopfront, integrations, data and important shopping journeys. We also review responsive behaviour, errors and relevant technical SEO requirements before launch.',
  },
  {
    title: '6. Launch and Handover',
    text: 'After the agreed checks and approvals, we prepare the implementation for launch. Handover covers the agreed software, documentation and relevant guidance for managing the delivered system.',
  },
  {
    title: '7. Further Development and Support',
    text: 'After launch, additional work can be planned around maintenance, technical changes, new integrations and evolving business requirements. The support arrangement is agreed as part of the project scope.',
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

export default function HeadlessEcommerceDevelopmentPage() {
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
              Headless Ecommerce Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Need more control over your online store&apos;s design, customer experience or connected business
              systems? Clickmasters provides headless ecommerce development services for UK businesses that need a
              flexible shopfront connected to a reliable commerce backend.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We separate the customer-facing website from the systems that manage products, stock, orders and
              payments. This gives your business more freedom to create shopping experiences while keeping essential
              commerce operations connected.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are planning a new headless ecommerce website, replacing an existing shopfront or connecting
              several business systems, we can help you plan and build an approach around your requirements.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your headless ecommerce project with our team. We will review your goals, existing platform and
              technical needs before recommending a suitable approach.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Headless Ecommerce Development Expertise</H2>
            <P>
              Clickmasters is a London-based software development company with 10+ years of experience, 200+ projects
              delivered, 50+ clients served and experience across 12+ industries.
            </P>
            <P>
              We build software around the way businesses work. For headless ecommerce projects, this means looking
              beyond the shopfront to understand how your products, content, customers, orders and other systems fit
              together.
            </P>
            <P>
              Our headless ecommerce capabilities include Next.js shopfront development, Medusa.js implementation,
              Shopify Shopfront API integration, headless CMS connections and phased platform migration.
            </P>
            <P>
              We work with businesses across the UK through remote collaboration. Our focus is to help you choose an
              architecture that meets your needs without adding unnecessary technical complexity. Our wider web
              development work supports the applications and systems around your store.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Headless Ecommerce Development Services</H2>
          <P className="max-w-5xl">
            As a headless ecommerce development agency, our services cover the customer-facing shopfront, commerce
            platform, content management and connections between systems. The exact scope depends on your current setup
            and business requirements.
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
          <H2>Why Choose Clickmasters for Headless Ecommerce Development?</H2>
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
          <H2>Our Headless Ecommerce Development Process</H2>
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
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {headlessEcommerceDevFaqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">
                    {f.number} {f.question}
                  </h3>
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

      {/* Contact CTA */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
              Ready to discuss your headless ecommerce project?
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              <Link href="/contact" className={ctaLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              at sales@clickmasterssoftwaredevelopmentcompany.co.uk or call +44 7988 576086. Our discovery process is
              paid; if you proceed with the project, the discovery fee is adjusted against the project cost.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
