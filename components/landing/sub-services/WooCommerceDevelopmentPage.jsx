// components/landing/sub-services/WooCommerceDevelopmentPage.jsx
// Dedicated content for /web-development/woocommerce-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the four internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const WOOCOMMERCE_DEV_SLUG = 'woocommerce-development';
export const WOOCOMMERCE_DEV_META_TITLE = 'WooCommerce Development Services UK | Clickmasters';
export const WOOCOMMERCE_DEV_META_DESCRIPTION =
  'WooCommerce development services in the UK. Clickmasters builds custom WooCommerce stores, themes and plugins with integrations for UK businesses.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
// `paragraphs` come first; optional `items` are bullets followed by `outro` paragraphs.
export const wooCommerceDevFaqs = [
  {
    number: '1.',
    question: 'How much do WooCommerce development services cost in the UK?',
    paragraphs: [
      'The cost depends on the type and scope of development. The following are indicative project price ranges for common WooCommerce development requirements:',
    ],
    items: [
      'Custom WooCommerce Theme: £8,000–£22,000',
      'WooCommerce B2B Wholesale: £8,000–£28,000',
      'Custom Plugin Development: £8,000–£35,000',
      'Headless WooCommerce: £18,000–£48,000',
    ],
    outro: [
      'These estimates cover the agreed development work. Hosting, premium themes, paid plugins and third-party service fees are separate unless included in the project proposal. The final project cost depends on the agreed requirements and scope. We confirm this after the paid discovery session.',
    ],
  },
  {
    number: '2.',
    question: 'How long does WooCommerce development take?',
    paragraphs: ['The estimated timelines for our listed project types are:'],
    items: [
      'Custom WooCommerce Theme: 5–9 weeks',
      'WooCommerce B2B Wholesale: 4–9 weeks',
      'Custom Plugin Development: 4–9 weeks',
      'Headless WooCommerce: 7–12 weeks',
    ],
    outro: ['These estimates depend on the project scope and requirements agreed before development.'],
  },
  {
    number: '3.',
    question: 'Can you customise an existing WooCommerce store?',
    paragraphs: [
      'Yes. We can work on an existing store to develop custom themes, add B2B pricing functionality, create plugins or improve performance. We first review the current setup and the changes required.',
    ],
  },
  {
    number: '4.',
    question: 'Can you build custom WooCommerce plugins?',
    paragraphs: [
      'Yes. We develop custom WooCommerce plugins and extensions for requirements that standard plugins do not meet. Examples include specific shipping rules, payment flows and other store functionality within the agreed project scope.',
    ],
  },
  {
    number: '5.',
    question: 'Can you connect WooCommerce with accounting or ERP software?',
    paragraphs: [
      'Yes. We can integrate WooCommerce with accounting platforms such as Xero, QuickBooks and Sage, as well as custom ERP systems. The integration is planned around the information your systems need to exchange and the processes it must support.',
    ],
  },
  {
    number: '6.',
    question: 'Can you build B2B and wholesale functionality in WooCommerce?',
    paragraphs: [
      'Yes. We develop B2B pricing and logic that can include customer-specific prices, tiered discounts and trade account workflows. The exact functionality depends on your wholesale rules and customer requirements.',
    ],
  },
  {
    number: '7.',
    question: 'Can you migrate my existing online store to WooCommerce?',
    paragraphs: [
      'Yes. We provide WooCommerce migration from other ecommerce platforms. The work can include transferring store data, mapping products and categories, reviewing URLs and redirects, and checking the migrated store before launch.',
    ],
  },
  {
    number: '8.',
    question: 'Will I own my WooCommerce website and source code?',
    paragraphs: ['You own the software we build for you.'],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const wooCommerceDevFaqSchemaItems = wooCommerceDevFaqs.map((f) => ({
  question: f.question,
  answer: [...f.paragraphs, ...(f.items || []).map((item) => `- ${item}`), ...(f.outro || [])].join('\n'),
}));

// `intro` paragraphs come first; `lead` introduces the bullet list; `outro` follows it.
// Outro entries may be React nodes where the brief applies a link.
const services = [
  {
    title: 'Custom WooCommerce Theme Development',
    intro: [
      "Your store's design should reflect your brand and make it easy for customers to find and buy products. We develop custom WooCommerce themes that support your store's layout, product pages and shopping experience.",
    ],
    lead: 'Our theme development can include:',
    items: [
      'Custom layouts for the homepage, shop and product pages.',
      'Mobile-friendly designs for customers using different screen sizes.',
      'WooCommerce theme development using modern CSS frameworks such as Tailwind.',
      'Theme styling that supports your brand and product range.',
      'Improvements that avoid unnecessary theme features and page weight.',
    ],
    outro: ["The result is a store design shaped around your requirements rather than a standard theme's limits."],
  },
  {
    title: 'WooCommerce B2B Pricing and Wholesale Functionality',
    intro: [
      'Businesses selling to trade customers often need pricing and purchasing rules that differ from a standard retail store. We develop WooCommerce B2B functionality to support these requirements.',
    ],
    lead: 'This can include:',
    items: [
      'Customer-specific product pricing.',
      'Tiered discounts based on your pricing rules.',
      'Trade account workflows.',
      'Different pricing arrangements for eligible customer groups.',
      'Purchasing logic that reflects how your wholesale business operates.',
    ],
    outro: [
      'We discuss your pricing structure and account requirements before development so the solution follows your actual business rules.',
    ],
  },
  {
    title: 'Custom WooCommerce Plugin Development',
    intro: [
      'Standard plugins may not cover every business requirement. When your store needs a specific feature or workflow, we develop custom WooCommerce plugins and extensions.',
    ],
    lead: 'Custom plugin development can address requirements such as:',
    items: [
      'Special shipping rules.',
      'Custom payment flows.',
      'Store functionality that standard plugins do not provide.',
      'Extensions for specific business processes.',
      'Connections with external systems where required.',
    ],
    outro: [
      'We assess the requirement before deciding whether custom development is needed. This helps avoid adding extra code when an existing solution is suitable.',
    ],
  },
  {
    title: 'WooCommerce Performance Optimisation',
    intro: [
      'A slow store can make browsing and purchasing difficult. Performance optimisation focuses on identifying technical issues that affect loading times and the way your store responds.',
    ],
    lead: 'Depending on the store, optimisation work can include:',
    items: [
      'Redis and object caching strategies.',
      'WordPress database query tuning.',
      'CDN configuration.',
      'Reviewing the effect of plugins and theme features.',
      'Identifying performance issues across key store pages.',
      'Reviewing Core Web Vitals and key page-loading issues.',
    ],
    outro: [
      'We assess the existing setup before recommending changes. The aim is to improve performance without disrupting important store functions.',
    ],
  },
  {
    title: 'WooCommerce ERP and Accounting Integration',
    intro: [
      'Managing orders and financial records across separate systems can create extra work and increase the risk of inconsistent information. We develop WooCommerce integrations to help connect your store with business systems.',
    ],
    lead: 'Integration requirements may include:',
    items: [
      'Xero accounting integration.',
      'QuickBooks accounting integration.',
      'Sage accounting integration.',
      'Connections with custom ERP systems.',
      'Data exchange to support order fulfilment and reconciliation.',
    ],
    outro: [
      'We consider which information needs to move between systems and how each system should handle it. The integration scope depends on your software, data requirements and business processes.',
    ],
  },
  {
    title: 'WooCommerce Migration',
    intro: [
      'Moving an online store to WooCommerce requires more than transferring product names and images. Product information, customer records, orders and existing search visibility all need careful consideration.',
    ],
    lead: 'Our WooCommerce migration service can include:',
    items: [
      'Reviewing the current ecommerce platform and store structure.',
      'Moving relevant store data to WooCommerce.',
      'Mapping product and category information.',
      'Checking migrated data for accuracy.',
      'Planning URL changes and redirects where required.',
      'Testing important store functions before launch.',
    ],
    outro: [
      <>
        We plan the migration around your existing store and business requirements. If you are comparing platforms,
        our{' '}
        <Link href="/web-development/shopify-development" className={linkClass}>
          Shopify development service
        </Link>{' '}
        may also help you assess the right direction.
      </>,
    ],
  },
  {
    title: 'Headless WooCommerce Development',
    intro: [
      'Headless WooCommerce uses WooCommerce to manage store functionality while a separate custom shopfront handles the customer-facing experience. We connect the custom shopfront to WooCommerce through suitable APIs and integrations. Depending on the project architecture, this may include WPGraphQL with a compatible WooCommerce integration and Next.js for the shopfront.',
      "This approach can suit stores that need a separate, custom-built shopfront and greater control over its presentation. It may be less suitable when a standard WooCommerce theme can meet the store's requirements with less complexity.",
    ],
    lead: 'Our headless development approach can include:',
    items: [
      'A separate custom shopfront connected to WooCommerce through APIs.',
      'WPGraphQL for accessing WordPress and WooCommerce data.',
      'Next.js for building the shopfront.',
      "A shopfront structure planned around the store's requirements.",
    ],
    outro: [
      <>
        Explore our{' '}
        <Link href="/web-development/headless-ecommerce" className={linkClass}>
          headless ecommerce service
        </Link>{' '}
        to learn more about this approach.
      </>,
    ],
  },
];

// `text` is an array of paragraphs.
const reasons = [
  {
    title: 'Development Based on Your Business Requirements',
    text: [
      'Your store should support the way your business operates. We take time to understand your requirements before recommending a development approach, whether you need a custom theme, wholesale pricing, a plugin or an integration.',
    ],
  },
  {
    title: 'Clear Project Scope',
    text: [
      'You should know what is included before development begins. We discuss the required features, technical considerations, deliverables and project scope so expectations are clear.',
    ],
  },
  {
    title: 'Practical Technical Decisions',
    text: [
      'Not every store needs a complete rebuild or a custom plugin. We consider the existing setup and the problem you need to solve before recommending changes. This helps keep the work focused on useful improvements.',
    ],
  },
  {
    title: 'Experience Across Different Industries',
    text: [
      'Our 10+ years of experience, 200+ delivered projects and work with 50+ clients across 12+ industries give us wider software development experience to draw on when planning your WooCommerce project.',
    ],
  },
  {
    title: 'Clear Ownership',
    text: [
      'You own the software we build for you.',
      'We aim to provide a clear handover so you understand what has been delivered and can manage the completed work.',
    ],
  },
  {
    title: 'Direct Communication',
    text: [
      'You can discuss requirements, review progress and raise questions during the project. We keep communication focused on decisions, development progress and the work needed to meet the agreed scope.',
    ],
  },
];

// `text` is an array of paragraphs.
const processSteps = [
  {
    title: '1. Paid Discovery Session',
    text: [
      'We begin with a paid discovery session to understand your business, current store and development requirements. We discuss the features you need, any existing technical issues and the expected project scope.',
      'If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Requirements and Project Scope',
    text: [
      'We turn the agreed requirements into a clear development scope. This covers the relevant features, design needs, integrations, technical considerations and expected deliverables.',
    ],
  },
  {
    title: '3. Design and Development',
    text: [
      'We work on the agreed theme, plugin, B2B functionality, performance improvements, integration or migration. Development follows the approved scope, with communication around important decisions and progress.',
    ],
  },
  {
    title: '4. Testing and Review',
    text: [
      'We review the completed work against the agreed requirements. Testing focuses on the relevant store features and workflows, including any custom functionality or integrations included in the project.',
    ],
  },
  {
    title: '5. Delivery and Handover',
    text: [
      'After review and completion, we deliver the agreed work and explain the relevant parts of the implementation. Any further support or development requirements can be discussed separately.',
    ],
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

export default function WooCommerceDevelopmentPage() {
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
              WooCommerce Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Need a WooCommerce store that fits the way your business works? Clickmasters provides WooCommerce
              development services for UK businesses that need custom themes, specialist plugins, B2B pricing, better
              performance, reliable integrations or a move to WooCommerce.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We build and improve WordPress-based online stores around your business requirements. Whether you are
              launching a new store or addressing problems with an existing one, we focus on practical solutions that
              support your products, customers and day-to-day operations.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our team is based in London and works with businesses across the UK. Every project starts with a paid
              discovery session to understand your requirements, technical needs and project scope. If you proceed with
              the project, the discovery fee is adjusted against the project cost.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              <Link href="/contact" className={heroLinkClass}>
                Discuss your WooCommerce project with Clickmasters
              </Link>
              . Email sales@clickmasterssoftwaredevelopmentcompany.co.uk or call +44 7988 576086 to discuss your
              requirements and arrange a paid discovery session.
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
              Clickmasters is a London-based software development company with more than 10 years of experience. We
              have delivered over 200 projects, served 50+ clients and worked across 12+ industries.
            </P>
            <P>
              We understand that an online store needs to do more than display products. It must support the way your
              business sells, manage customer requirements and provide a reliable buying experience.
            </P>
            <P>
              Our development work combines WordPress and WooCommerce knowledge with wider web development experience.
              This helps us consider how your store&apos;s design, features, integrations and performance work
              together.
            </P>
            <P>
              We work with UK businesses through remote collaboration. You can also explore our wider{' '}
              <Link href="/web-development/ecommerce-development" className={linkClass}>
                ecommerce development services
              </Link>
              .
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our WooCommerce Development Services</H2>
          <P className="max-w-5xl">
            We provide focused WooCommerce development for businesses that need more control over their online stores.
            Our services cover the following areas.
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
          <H2>Why Choose Clickmasters?</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                {r.text.map((text) => (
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
          <H2>Our WooCommerce Development Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                {step.text.map((text) => (
                  <p key={text} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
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
            {wooCommerceDevFaqs.map((f, i) => (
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
    </main>
  );
}
