// components/landing/sub-services/EcommerceDevelopmentPage.jsx
// Dedicated content for /web-development/ecommerce-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the four internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const ECOMMERCE_DEV_SLUG = 'ecommerce-development';
export const ECOMMERCE_DEV_META_TITLE = 'Ecommerce Development Services UK | Clickmasters';
export const ECOMMERCE_DEV_META_DESCRIPTION =
  'Ecommerce development services in the UK. Clickmasters builds custom online stores with Shopify, WooCommerce, B2B and headless options for UK businesses.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
// `paragraphs` come first; optional `items` are bullets followed by `outro` paragraphs.
export const ecommerceDevFaqs = [
  {
    number: '1.',
    question: 'How much does ecommerce website development cost in the UK?',
    paragraphs: [
      'The cost depends on the platform, design, product catalogue, custom features, integrations and migration requirements. The following are the project pricing tiers:',
    ],
    items: [
      'Shopify Store (Custom): £8,000–£20,000, 4–7 weeks',
      'Shopify Plus / ERP Build: £15,000–£50,000, 6–12 weeks',
      'Headless Commerce: £25,000–£70,000, 8–14 weeks',
      'Custom B2B Portal: £30,000–£80,000, 8–16 weeks',
      'E-commerce Migration: £10,000–£40,000, 4–10 weeks',
    ],
    outro: [
      'The final estimate depends on the agreed scope and project requirements. We discuss the work before preparing a project estimate.',
    ],
  },
  {
    number: '2.',
    question: 'How long does it take to develop an ecommerce website?',
    paragraphs: [
      'The timeline depends on the size and complexity of the project. These are the indicative timelines for the main project types:',
    ],
    items: [
      'Shopify Store (Custom): 4–7 weeks',
      'Shopify Plus / ERP Build: 6–12 weeks',
      'Headless Commerce: 8–14 weeks',
      'Custom B2B Portal: 8–16 weeks',
      'E-commerce Migration: 4–10 weeks',
    ],
    outro: [
      'Platform configuration, custom functionality, product data, integrations, testing and feedback can all affect delivery. We agree on a project plan after understanding the requirements.',
    ],
  },
  {
    number: '3.',
    question: 'Which ecommerce platform should my business use?',
    paragraphs: [
      'The right platform depends on your products, business model, budget, integrations and internal requirements. Shopify, WooCommerce and custom platforms each have different strengths and limitations. We assess your needs before recommending an approach.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between custom and platform-based ecommerce development?',
    paragraphs: [
      'Platform-based development uses an established e-commerce system and its available features, themes and extensions. Custom ecommerce development creates functionality around specific business requirements. Some projects combine an existing platform with custom features and integrations.',
    ],
  },
  {
    number: '5.',
    question: 'Can you integrate my ecommerce website with an ERP or CRM?',
    paragraphs: [
      'E-commerce websites can connect with ERP, CRM, inventory, warehouse and other business systems through APIs or supported integration methods. The available options depend on the systems involved and the data they need to exchange.',
    ],
  },
  {
    number: '6.',
    question: 'Can you develop a B2B ecommerce website?',
    paragraphs: [
      'Yes. B2B ecommerce functionality can include trade accounts, customer-specific pricing, bulk ordering, quote requests, purchase orders and approval workflows. The exact features depend on your sales process and platform requirements.',
    ],
  },
  {
    number: '7.',
    question: 'Can you migrate my existing ecommerce website without losing SEO value?',
    paragraphs: [
      'A migration can be planned to reduce avoidable SEO risks. This includes reviewing existing URLs, mapping relevant pages, implementing redirects and checking indexation after launch. Search rankings cannot be guaranteed, but careful planning helps prevent common migration problems.',
    ],
  },
  {
    number: '8.',
    question: 'Will I own my e-commerce website and its source code?',
    paragraphs: ['You own the software we build for you.'],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const ecommerceDevFaqSchemaItems = ecommerceDevFaqs.map((f) => ({
  question: f.question,
  answer: [...f.paragraphs, ...(f.items || []).map((item) => `- ${item}`), ...(f.outro || [])].join('\n'),
}));

// `intro` paragraphs come first; `lead` introduces the bullet list; `outro` follows it.
// Outro entries may be React nodes where the brief applies a link.
const services = [
  {
    title: '1. E-commerce Website Development',
    intro: [
      'We build ecommerce websites that give customers a clear and convenient way to browse products and place orders. Each website is planned around your catalogue, brand, customer journey and business requirements.',
    ],
    lead: 'Development can include:',
    items: [
      'Responsive layouts for desktop, tablet and mobile.',
      'Homepage, category and product pages.',
      'Product variations, options and pricing.',
      'Site search, filters and product discovery.',
      'Shopping baskets and checkout.',
      'Customer accounts and order history.',
      'Promotions, discounts and delivery options.',
      'Website administration and content management.',
    ],
    outro: [
      'The result is an online store designed to make shopping straightforward while giving your team the tools to manage everyday activity.',
    ],
  },
  {
    title: '2. Custom Ecommerce Website Development',
    intro: [
      'Standard themes and plugins can work well for many businesses. However, some requirements need more flexibility. Custom e-commerce website development allows us to build features around your products, pricing rules, customers and internal processes.',
    ],
    lead: 'Depending on the project, this can include:',
    items: [
      'Custom product structures and product configurators.',
      'Advanced search and filtering.',
      'Customer-specific pricing and promotions.',
      'Custom checkout and order workflows.',
      'Membership, loyalty and subscription features.',
      'Special account areas and user permissions.',
      'Custom administration and reporting.',
      'Connections to existing business systems.',
    ],
    outro: [
      'We recommend custom development when it solves a genuine limitation. The aim is to give your business the functionality it needs without adding unnecessary complexity.',
    ],
  },
  {
    title: '3. Shopify and WooCommerce Development',
    intro: [
      'Shopify and WooCommerce provide established foundations for businesses that want to sell online. The right option depends on your catalogue, content needs, integrations, budget and how much control you require.',
    ],
    lead: 'Our ecommerce development work can include:',
    items: [
      'Store setup and configuration.',
      'Theme customisation and shopfront development.',
      'Product and category organisation.',
      'Payment and shipping configuration.',
      'Plugin, app and third-party integrations.',
      'Custom features and functionality.',
      'Existing store improvements.',
      'Testing and launch preparation.',
    ],
    outro: [
      <>
        Shopify may suit businesses looking for a hosted ecommerce platform. Find out more about our{' '}
        <Link href="/web-development/shopify-development" className={linkClass}>
          Shopify development services
        </Link>
        . WooCommerce may be suitable for businesses that want to manage ecommerce through WordPress. Explore our{' '}
        <Link href="/web-development/woocommerce-development" className={linkClass}>
          WooCommerce development services
        </Link>
        . We assess the requirements before recommending an approach.
      </>,
    ],
  },
  {
    title: '4. B2B and Wholesale Ecommerce Development',
    intro: [
      'Business-to-business ecommerce often involves more complex buying arrangements than a standard online shop. Wholesale customers may need account access, negotiated prices, bulk ordering and approval processes.',
    ],
    lead: 'We can develop B2B ecommerce functionality such as:',
    items: [
      'Business accounts with multiple purchasing users.',
      'Customer-specific catalogues and price lists.',
      'Trade discounts and volume pricing.',
      'Bulk and repeat ordering.',
      'Quote requests and purchase order workflows.',
      'Account order history and permissions.',
      'Credit accounts and payment terms, where supported by the chosen platform and payment arrangements.',
      'ERP and inventory connections.',
    ],
    outro: [
      'These features help make online ordering more practical for wholesalers, distributors, manufacturers and businesses serving trade customers.',
    ],
  },
  {
    title: '5. Ecommerce Integrations and API Development',
    intro: [
      'An online store often needs to exchange information with other business systems. Without reliable integrations, teams may have to update products, stock, orders and customer records manually.',
    ],
    lead: 'We develop API-based connections and integration workflows to help systems share the information they need. Depending on your requirements, this may include:',
    items: [
      'ERP and accounting systems.',
      'CRM and customer databases.',
      'Inventory and warehouse management systems.',
      'Product information management (PIM) platforms.',
      'Payment gateways and shipping services.',
      'Order management and fulfilment systems.',
      'Marketing and customer communication tools.',
    ],
    outro: [
      'We consider data formats, update frequency, error handling and which system should act as the main source of information. This helps reduce inconsistencies and makes connected operations easier to manage.',
    ],
  },
  {
    title: '6. Headless and Custom Ecommerce Platforms',
    intro: [
      'Headless ecommerce separates the customer-facing shopfront from the commerce backend. This gives businesses more control over how shopping experiences are designed and delivered.',
      'It may be suitable when you need a distinctive frontend, multiple customer-facing channels or more control over how the shopfront connects to other systems.',
    ],
    lead: 'Our development work can cover:',
    items: [
      'Separate frontend and backend architecture.',
      'API connections between commerce services and the shopfront.',
      'Custom product and category experiences.',
      'Shopping basket and checkout functionality.',
      'Integration with content management systems.',
      'Testing across connected components.',
    ],
    outro: [
      <>
        Headless architecture also adds development and maintenance considerations. We assess whether its flexibility
        is worth the additional complexity for your project. Learn more about{' '}
        <Link href="/web-development/headless-ecommerce" className={linkClass}>
          headless ecommerce
        </Link>
        .
      </>,
    ],
  },
  {
    title: '7. Ecommerce Migration and Modernisation',
    intro: [
      'An existing ecommerce platform may become difficult to manage as your business grows. You may need better functionality, improved performance, more flexible integrations or a platform that better supports your operations.',
      'We plan ecommerce migrations around the data, features and processes that need to be retained.',
    ],
    lead: 'Migration work can include:',
    items: [
      'Reviewing the current platform and requirements.',
      'Mapping products, categories, customers and order data.',
      'Planning the new platform and functionality.',
      'Moving relevant content and business data.',
      'Mapping old URLs and implementing appropriate redirects.',
      'Reconnecting payment, stock and business systems.',
      'Testing the store before launch.',
      'Checking indexation, technical SEO and website performance.',
    ],
    outro: [
      'A migration needs careful planning. We identify important dependencies early and test key buying and operational workflows before the new store goes live.',
    ],
  },
  {
    title: '8. Ecommerce Maintenance and Improvements',
    intro: [
      'Launching your website is not the end of development. Your store may need updates as products, customer expectations, platforms and business processes change.',
    ],
    lead: 'Ongoing development can include:',
    items: [
      'Fixing bugs and resolving technical issues.',
      'Updating existing functionality.',
      'Improving website performance.',
      'Reviewing integrations and data flows.',
      'Testing changes before deployment.',
      'Updating platform components where required.',
      'Adding features as business requirements develop.',
    ],
    outro: ['The level of support depends on the project scope and agreed arrangement.'],
  },
];

const reasons = [
  {
    title: 'Development based on your business requirements',
    text: 'We start by understanding what you sell, who buys from you and how your business operates. This helps us recommend functionality that serves a clear purpose.',
  },
  {
    title: 'A practical approach to platform selection',
    text: 'Not every business needs a custom-built platform. We consider your requirements and explain the trade-offs between established ecommerce platforms and custom development.',
  },
  {
    title: 'Connected ecommerce functionality',
    text: 'We consider how your store works with products, stock, customers, payments and orders. This is important when your website needs to support more than the customer-facing shopping experience.',
  },
  {
    title: 'Clear communication',
    text: 'You should understand what is being developed, what decisions need your input and what happens next. We keep project discussions focused on requirements, progress and agreed priorities.',
  },
  {
    title: 'Ownership and control',
    text: 'You own the software we build for you.',
  },
  {
    title: 'UK-based project collaboration',
    text: 'Based in London, we work with businesses across the UK through remote collaboration.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and requirements',
    text: 'We discuss your business model, products, customers, current systems and project goals. We identify essential features, technical requirements and potential risks.',
  },
  {
    title: '2. Planning and platform selection',
    text: 'We assess whether an existing platform or custom development is more suitable. We define the project scope, integrations and key technical decisions.',
  },
  {
    title: '3. UX and interface design',
    text: 'We plan the shopping journey and design the main website interfaces. This includes product discovery, product pages, baskets, checkout and customer account experiences.',
  },
  {
    title: '4. Development and integrations',
    text: 'Our team develops the agreed functionality across the frontend and backend. We also build and configure the required connections to payment services and business systems.',
  },
  {
    title: '5. Testing and review',
    text: 'We test important user journeys, product data, account functions, payments, integrations and responsive layouts. Issues identified during testing are reviewed and addressed before launch.',
  },
  {
    title: '6. Deployment and ongoing development',
    text: 'Once the agreed checks are complete, we prepare the website for launch. Any further maintenance, support or improvements are handled according to the agreed project arrangement.',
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

export default function EcommerceDevelopmentPage() {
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
              Ecommerce Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build an ecommerce website that makes it easier for customers to shop and for your business to manage
              online sales. Clickmasters provides ecommerce development services for UK businesses that need a new
              online store, a more flexible shopping experience or better connections between their ecommerce platform
              and business systems.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We develop ecommerce websites and platforms around your products, customers, workflows and growth plans.
              From product catalogues and checkout to payment processing, stock management and third-party
              integrations, we focus on making every part work together.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are launching an online store, improving an existing website or planning a more complex B2B
              ecommerce solution, we can help you choose an approach that fits your requirements.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning an ecommerce project?{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact our team
              </Link>{' '}
              to discuss your requirements and arrange a paid discovery session.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Ecommerce Development Expertise</H2>
            <P>
              Your ecommerce website needs to do more than display products. Customers should be able to find what they
              need, understand their options and complete purchases without unnecessary difficulty. Your team also
              needs reliable ways to manage products, orders, payments and stock.
            </P>
            <P>
              Clickmasters provides ecommerce website development for startups, growing businesses and established
              organisations across the UK. We build solutions around the way each business sells, whether that means a
              straightforward online shop, a custom ecommerce website or a platform with more advanced business
              functionality.
            </P>
            <P>
              Our work can cover the customer-facing website, the systems behind it and the integrations that connect
              your online store to daily operations. Our wider web development expertise also supports the development
              of the applications and systems that connect to your ecommerce platform.
            </P>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a London-based software development company with more than 10 years of experience. We
              have delivered over 200 projects, served more than 50 clients and worked across 12+ industries.
            </P>
            <P>
              We bring software development, design and technical planning together to help businesses build digital
              products that meet real requirements. For ecommerce projects, this means understanding how you manage
              products, customers, payments, orders and fulfilment before deciding how the platform should work.
            </P>
            <P>
              We work with UK businesses through remote collaboration. Our focus is on clear communication, practical
              development decisions and software that supports your business needs.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Ecommerce Development Services</H2>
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
      <section className="bg-background py-16 md:py-24">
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
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Ecommerce Development Process</H2>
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
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {ecommerceDevFaqs.map((f, i) => (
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
