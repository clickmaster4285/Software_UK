// components/landing/sub-services/ShopifyDevelopmentPage.jsx
// Dedicated content for /web-development/shopify-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the five internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const SHOPIFY_DEV_SLUG = 'shopify-development';
export const SHOPIFY_DEV_META_TITLE = 'Shopify Development Services UK | Clickmasters';
export const SHOPIFY_DEV_META_DESCRIPTION =
  'Shopify development services in the UK. Clickmasters builds custom Shopify stores, themes and apps with integrations for UK businesses.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs. `paragraphs` come first; optional `items` are bullets followed by `outro` paragraphs.
export const shopifyDevFaqs = [
  {
    question: 'How much do Shopify development services cost in the UK?',
    paragraphs: [
      "The cost depends on the store's size, design requirements, custom features, integrations and migration needs. The following are indicative project price ranges and timelines:",
    ],
    items: [
      'Custom Shopify Theme: £8,000–£22,000, 5–9 weeks.',
      'Shopify Plus Implementation: £12,000–£35,000, 6–10 weeks.',
      'Shopify B2B Configuration: £8,000–£25,000, 4–8 weeks.',
      'Migration to Shopify: £8,000–£30,000, 4–8 weeks.',
    ],
    outro: ['The final estimate depends on the agreed requirements and project scope.'],
  },
  {
    question: 'How long does it take to develop a Shopify website?',
    paragraphs: ['Timelines depend on the project type and agreed scope. Typical ranges are:'],
    items: [
      'Custom Shopify Theme: 5–9 weeks.',
      'Shopify Plus Implementation: 6–10 weeks.',
      'Shopify B2B Configuration: 4–8 weeks.',
      'Migration to Shopify: 4–8 weeks.',
    ],
    outro: [
      'The schedule may depend on design reviews, content readiness, integrations, data quality and testing requirements.',
    ],
  },
  {
    question: 'Can you customise an existing Shopify theme?',
    paragraphs: [
      'Yes. An existing theme can be adapted to support different layouts, page sections, product information and customer journeys. If its limitations make further changes unsuitable, we can assess whether custom theme development is a better option.',
    ],
  },
  {
    question: 'What is the difference between Shopify and Shopify Plus?',
    paragraphs: [
      'Shopify is suitable for many businesses selling online. Shopify Plus is designed for businesses with more advanced needs and provides additional platform capabilities. The right choice depends on your operations, required features and budget, not simply the size of your product catalogue.',
    ],
  },
  {
    question: 'Can Shopify connect with my ERP or CRM?',
    paragraphs: [
      "Shopify can exchange data with external systems through available integrations and APIs. The exact approach depends on the ERP or CRM, the data involved and the system's technical capabilities. These details should be reviewed before the integration is scoped.",
    ],
  },
  {
    question: 'Can you migrate my store from WooCommerce or Magento to Shopify?',
    paragraphs: [
      'A migration can be planned from platforms such as WooCommerce or Magento. The scope depends on the source store and the data and features you need to retain. Products, customer records, order history, URLs and integrations should be reviewed before migration begins.',
    ],
  },
  {
    question: 'Can you build a B2B or wholesale Shopify store?',
    paragraphs: [
      'Shopify can support B2B selling, but the available features depend on the plan and the way your business operates. Requirements such as company accounts, customer-specific pricing, product access and ordering workflows should be assessed before development.',
    ],
  },
  {
    question: 'Who owns the custom Shopify code?',
    paragraphs: ['You own the software we build for you.'],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const shopifyDevFaqSchemaItems = shopifyDevFaqs.map((f) => ({
  question: f.question,
  answer: [...f.paragraphs, ...(f.items || []).map((item) => `- ${item}`), ...(f.outro || [])].join('\n'),
}));

// `intro` paragraphs come first; `lead` introduces the bullet list; `outro` follows it.
// Outro entries may be React nodes where the brief applies a link.
const services = [
  {
    title: 'Shopify Store Development',
    intro: [
      'We build Shopify stores around your products, customers and business goals. The focus is on making the store straightforward to browse, manage and use across desktop and mobile devices.',
    ],
    lead: 'Our Shopify store development can include:',
    items: [
      'Initial store setup and configuration.',
      'Store structure, navigation and product collections.',
      'Product pages, categories and content layouts.',
      'Shopping cart and customer account configuration.',
      'Payment and delivery settings based on your requirements.',
      'Responsive layouts for mobile, tablet and desktop.',
      'Theme Editor sections that help your team update content.',
    ],
    outro: [
      <>
        A well-planned store gives customers a clearer route from product discovery to checkout and makes everyday
        store management easier. For wider online selling requirements, explore our{' '}
        <Link href="/web-development/ecommerce-development" className={linkClass}>
          ecommerce development services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Shopify Theme Development and Customisation',
    intro: [
      'Your theme affects how customers experience your store. If an existing theme cannot support your design or functionality requirements, custom Shopify theme development can provide more control.',
      'We can develop or customise Shopify themes using Shopify Liquid, HTML, CSS and JavaScript, with suitable use of Online Store 2.0 features.',
    ],
    lead: 'This work can include:',
    items: [
      'Custom page layouts and reusable theme sections.',
      'Product, collection and landing page templates.',
      'Navigation, menus and content blocks.',
      'Product options and relevant metadata content.',
      'Mobile-friendly layouts and interactive elements.',
      'Theme code improvements and removal of unnecessary features.',
    ],
    outro: [
      'The aim is to give your store a consistent design while keeping routine content updates manageable for your team.',
    ],
  },
  {
    title: 'Shopify App Development',
    intro: [
      'Sometimes, existing Shopify apps do not provide the exact functionality your business needs. A custom Shopify app may be a better option when a specific process or feature needs to be built around your operations.',
    ],
    lead: 'Depending on the agreed scope, Shopify app development can include:',
    items: [
      'Custom features for store administrators.',
      'Business-specific product or order workflows.',
      'Connections with external services through available APIs.',
      'Data handling and automation for defined tasks.',
      'Admin tools that help staff manage store activities.',
    ],
    outro: [
      'We assess the requirement before recommending custom development. If an existing Shopify feature or suitable app can meet the need, building a separate application may not be necessary.',
    ],
  },
  {
    title: 'Shopify API and Third-Party Integrations',
    intro: [
      'Managing information across separate systems can lead to repeated data entry, delays and mistakes. Integrations can help your Shopify store exchange information with the other tools your business uses.',
    ],
    lead: 'Depending on the systems involved and their available interfaces, integration work may cover:',
    items: [
      'ERP and CRM platforms.',
      'Inventory and warehouse management systems.',
      'Accounting and order management software.',
      'Supplier product and stock feeds.',
      'Fulfilment and other external services.',
      'Custom data flows using available Shopify APIs and webhooks.',
    ],
    outro: [
      'We first review the systems, data requirements and business rules. This helps define what should be shared, when updates should happen and how errors should be handled.',
    ],
  },
  {
    title: 'Shopify Plus Development',
    intro: [
      'Shopify Plus may suit businesses with more advanced ecommerce requirements, including complex operations, higher levels of customisation or B2B selling needs.',
    ],
    lead: 'Our Shopify Plus development work can be scoped around requirements such as:',
    items: [
      'Custom shopfront experiences.',
      'B2B and wholesale store requirements.',
      'Connections with business and operational systems.',
      'Custom functions and supported platform extensions.',
      "Checkout-related requirements where the selected plan and Shopify's current capabilities allow them.",
    ],
    outro: [
      <>
        Not every business needs Shopify Plus. We can help assess whether its features are relevant to your
        requirements before you commit to a platform change or development project. Shopify Plus features and checkout
        customisation options depend on the applicable plan, platform capabilities and current Shopify requirements. If
        you are considering a different shopfront architecture, you can also explore{' '}
        <Link href="/web-development/headless-ecommerce" className={linkClass}>
          headless ecommerce
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Shopify Store Migration',
    intro: [
      'Moving to Shopify involves more than transferring product information. Your existing store may contain customer records, order history, product variations, images, URLs and connections with other systems.',
    ],
    lead: 'We plan Shopify migrations around the data and functionality your business needs to retain. The work can include:',
    items: [
      'Reviewing the current ecommerce platform and store structure.',
      'Mapping products, collections and relevant customer data.',
      'Planning URL changes and suitable redirects.',
      'Reviewing integrations and required replacement features.',
      'Testing imported data and key store functions.',
      'Checking important pages, redirect destinations, canonical URLs, indexability and sitemap configuration before launch.',
    ],
    outro: [
      <>
        Migration requirements vary by platform and data quality. We agree the migration scope and validation steps
        before work begins, rather than assuming every record or feature can transfer in the same way. If you are moving
        from WooCommerce, our{' '}
        <Link href="/web-development/woocommerce-development" className={linkClass}>
          WooCommerce development service
        </Link>{' '}
        provides further information about that platform.
      </>,
    ],
  },
  {
    title: 'Shopify Performance and Store Improvements',
    intro: [
      'A slow or difficult-to-use store can make shopping frustrating. Performance work should consider the theme, images, scripts, apps and other elements that affect how pages load and respond.',
    ],
    lead: 'We can review agreed areas of your Shopify store and identify practical improvements, such as:',
    items: [
      'Reviewing theme code and unnecessary scripts.',
      'Checking image sizes and loading behaviour.',
      'Assessing the impact of installed apps.',
      'Reviewing mobile layouts and page interactions.',
      'Checking relevant Core Web Vitals.',
      'Testing important product, cart and checkout journeys.',
    ],
    outro: [
      'The improvements depend on what the review finds. We do not promise a particular speed score or sales increase without evidence.',
    ],
  },
];

const reasons = [
  {
    title: 'Development Based on Business Requirements',
    text: "We start with your store's purpose, customers and operational needs. This helps keep development focused on useful features rather than adding complexity without a clear reason.",
  },
  {
    title: 'A Wider Software Development Perspective',
    text: 'Shopify stores often need to work with systems outside the shopfront. Our software development background helps us consider data, integrations and business workflows alongside the customer-facing experience.',
  },
  {
    title: 'Clear Scope and Communication',
    text: 'You should understand what is being built and what is included. We agree on the requirements, deliverables and project stages so you can review progress and raise questions during development.',
  },
  {
    title: 'Practical Technical Choices',
    text: "Custom development is not always the best answer. We consider Shopify's existing features, available apps and custom development options before settling on an approach. This can help avoid unnecessary cost and maintenance.",
  },
  {
    title: 'Focus on Store Management',
    text: 'Your team needs to manage the store after launch. We consider how pages, products and content will be updated and how agreed features will be handed over.',
  },
  {
    title: 'Ownership and Handover',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Paid Discovery and Requirements',
    text: 'We discuss your business, customers, products, current platform and project goals. We identify the main requirements, technical dependencies and areas that need further investigation. Our discovery process is paid; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Scope and Planning',
    text: 'We define the agreed features, deliverables, technical approach and project stages. This gives both sides a clear understanding of what the work covers before development starts.',
  },
  {
    title: '3. Design and Store Structure',
    text: 'We plan the main pages, navigation and customer journeys. Where design work is included, you can review the proposed layouts before they move into development.',
  },
  {
    title: '4. Development and Integration',
    text: 'We build the agreed Shopify theme, features and integrations. Development is carried out against the approved scope, with progress shared at the agreed review points.',
  },
  {
    title: '5. Testing and Review',
    text: 'We test the agreed store functionality across relevant devices and browsers. Depending on the project, checks may include product pages, navigation, forms, cart behaviour, payment settings, integrations and migrated data.',
  },
  {
    title: '6. Launch and Handover',
    text: 'After the final review and approval, we prepare the store for launch. We complete the agreed handover and explain the relevant store features and project deliverables.',
  },
  {
    title: '7. Ongoing Support',
    text: 'If you need help after launch, support and further development can be discussed as a separate agreed arrangement. The scope, availability and response expectations should be confirmed before work begins.',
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

export default function ShopifyDevelopmentPage() {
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
              Shopify Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Your Shopify store needs to do more than look good. It should make it easy for customers to find products,
              place orders and return to buy again. It should also give your team the tools to manage products, stock,
              orders and daily operations without unnecessary work.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides Shopify development services for UK businesses that need a new online store, a
              better customer experience or more control over how their ecommerce platform works. We work on Shopify
              store development, custom theme development, Shopify app development and system integrations, with
              solutions planned around your business requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are launching a new store, improving an existing one or moving from another ecommerce
              platform, we can help you plan the work and build a solution that supports your next stage of growth.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a Shopify project?{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact our team
              </Link>{' '}
              at sales@clickmasterssoftwaredevelopmentcompany.co.uk or call +44 7988 576086 to discuss your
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
              Clickmasters is a London-based software development company serving startups, SMEs and established
              businesses across the UK. We bring over 10 years of software development experience, with more than 200
              projects delivered for over 50 clients across 12+ industries.
            </P>
            <P>
              Our work combines business requirements with practical software development. For Shopify projects, this
              means looking beyond the shopfront to consider how customers shop, how your team manages the store and how
              the platform needs to work with your wider business systems.
            </P>
            <P>
              We begin by understanding your products, customers, existing technology and plans for the store. This
              helps us define a suitable scope before development begins. You can also explore our wider{' '}
              <Link href="/web-development" className={linkClass}>
                web development services
              </Link>
              .
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Shopify Development Services</H2>
          <P className="max-w-5xl">
            We provide Shopify website development and customisation for businesses with different ecommerce needs. The
            right approach depends on your products, store operations, customer journey and required features.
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Shopify Development Process</H2>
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
            {shopifyDevFaqs.map((f, i) => (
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
