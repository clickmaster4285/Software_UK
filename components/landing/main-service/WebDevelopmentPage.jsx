// components/landing/main-service/WebDevelopmentPage.jsx
// Dedicated content for /web-development (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the nine URLs from the brief, each used exactly once, plus the
// child page cards from data/service-card-links.js.
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const WEB_DEV_META_TITLE = 'Web Development Services UK | ClickMasters';
export const WEB_DEV_META_DESCRIPTION =
  'ClickMasters provides web development services in UK, building custom websites, web applications and business platforms around your needs.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const webDevelopmentSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development',
      name: 'Web Development Services UK | ClickMasters',
      description:
        'ClickMasters provides web development services in UK, building custom websites, web applications and business platforms around your needs.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      mainEntity: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development#service' },
      breadcrumb: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development#breadcrumb' },
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development#service',
      name: 'Web Development Services',
      description:
        'ClickMasters builds custom websites, web applications and business platforms for UK businesses, including frontend and backend development, APIs, system integration and ongoing support.',
      serviceType: 'Web Development Services',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web Development Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Website Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Application Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Frontend Web Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Backend Web Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Full-Stack Web Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'API Development and System Integration' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Redevelopment and Modernisation' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Responsive and Performance-Focused Development' },
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Web Development Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/web-development#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What do web development services include?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Web development can include website planning, frontend and backend development, databases, APIs, system connections, testing, launch and maintenance. The exact work depends on what you need. It could be a business website, a web application or a larger digital platform.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do web development services cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the type of project and the work involved. Features, design, system connections, data needs and testing can all affect the cost. A simple website and an application with several user accounts and business functions need different levels of work. We recommend agreeing on the project scope before preparing a quotation.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between a website and a web application?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A website mainly shares information, services or content with visitors. A web application lets people complete tasks online, such as managing accounts, viewing dashboards or processing information. Some projects combine both. For example, a website may explain a service and also provide a customer portal.',
          },
        },
        {
          '@type': 'Question',
          name: 'Should I choose a template or custom web development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A template may be suitable if you need common website features and have a limited budget. It can be a practical way to get a standard website online. Custom development may be a better fit if you need specific workflows, system connections, user roles or features that a standard template cannot easily provide.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you connect a website to our existing business systems?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, where the systems provide suitable ways to connect. A website or application may be linked to CRM, ERP, payment, booking and other third-party platforms. These connections often use APIs, which allow different systems to share information. We review the systems and their available options before planning the work.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which technologies do you use for web development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The right technology depends on what your project needs. ClickMasters works with technologies including React, Next.js, Node.js, Python and .NET. We consider the features, existing systems and technical requirements before choosing an approach.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you approach website security and accessibility?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We consider security and accessibility during planning and development. The exact checks depend on the type of website or application. This work may include secure login, user permissions, safe data handling, keyboard navigation, clear form labels, well-structured pages and suitable colour contrast.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you provide support after the website launches?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We can discuss support and maintenance as part of your project. Depending on the agreed arrangement, this may include bug fixes, updates, monitoring, improvements and new features.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const services = [
  {
    title: 'Custom Website Development',
    intro: [
      'We build websites around your brand, content, visitors and business goals. This can be useful when a standard template does not give you the design or features you need.',
    ],
    lead: 'Your website can include:',
    items: [
      'Page layouts and website features built around your needs.',
      'Designs that work on desktop, tablet and mobile.',
      'Contact forms and enquiry journeys.',
      'Interactive features for visitors.',
      'Content structures that are easier for your team to manage.',
      'Technical SEO features, such as pages search engines can access and clear website addresses.',
      'Connections to relevant third-party services.',
    ],
    outro: [
      'The aim is to make your website easy for visitors to use and practical for your team to manage.',
    ],
  },
  {
    title: 'Web Application Development',
    href: '/web-development/web-application-development',
    intro: [
      'A web application is software that people use through a web browser. It can help customers manage accounts, allow staff to complete tasks or handle business data. It can do more than a standard information-based website.',
    ],
    lead: 'We can build web applications with features such as:',
    items: [
      'User registration, login and account management.',
      'Customer, employee and administration portals.',
      'Dashboards and reports that show important information.',
      'Forms, approval steps and automated tasks.',
      'Features that store and use business data.',
      'User roles and access permissions.',
    ],
    outro: [
      'Before development starts, we define who will use the application and what they need to do. This helps us build features that support your actual business processes.',
    ],
  },
  {
    title: 'Frontend Web Development',
    href: '/software-development/frontend-development',
    intro: [
      'Frontend development covers the parts of a website or application that people see and use. It includes the pages, menus, forms and buttons that help visitors and staff complete tasks.',
    ],
    lead: 'Frontend work can include:',
    items: [
      'Page layouts and website navigation that adapt to different screens.',
      'Forms, tables, dashboards and interactive features.',
      'Reusable design elements to keep pages consistent.',
      'Screens that display information from other systems.',
      'Checks across different browsers and devices.',
      'Accessibility features, such as keyboard navigation and clear form labels.',
    ],
    outro: ['We use technologies such as React and Next.js when they suit the website or application.'],
  },
  {
    title: 'Backend Web Development',
    href: '/software-development/backend-development',
    intro: [
      'Backend development handles the work that happens behind the website or application. It manages data, user accounts, business rules and connections with other systems.',
    ],
    lead: 'Depending on your project, backend development can include:',
    items: [
      'The functions that run on the server.',
      'Database design and data management.',
      'APIs and connections to other services.',
      'User login and access permissions.',
      'Data processing and business workflows.',
      'Payment or booking features where required.',
      'Error handling and application monitoring.',
    ],
    outro: [
      'We plan the backend around what your platform needs to do, the data it uses and how people will use it.',
    ],
  },
  {
    title: 'Full-Stack Web Development',
    href: '/software-development/full-stack-development',
    intro: [
      'Full-stack development combines frontend and backend work. It covers the parts people use as well as the functions, data and systems that make the application work.',
    ],
    lead: 'A full-stack project can include:',
    items: [
      'Website pages and application screens.',
      'Backend services and business functions.',
      'Database connections and data handling.',
      'API development and system connections.',
      'User accounts and access controls.',
      'Testing and preparation for launch.',
    ],
    outro: ['Planning these parts together helps make sure they work as one complete application.'],
  },
  {
    title: 'API Development and System Integration',
    href: '/software-development/api-development-integration',
    intro: [
      'Many businesses use separate systems for sales, finance, customer records, bookings and daily operations. APIs allow different software systems to share information. This can reduce repeated data entry and help your tools work together.',
    ],
    lead: 'Integration work can include:',
    items: [
      'Connecting websites to CRM or ERP systems.',
      'Payment gateway connections.',
      'Booking and account system connections.',
      'Third-party APIs and data services.',
      'Sharing data between existing and new applications.',
      'Testing system connections and handling errors.',
    ],
    outro: [
      'We first look at which systems you use, what information they need to share and what access is available. This helps us plan a suitable way to connect them.',
    ],
  },
  {
    title: 'Website Redevelopment and Modernisation',
    intro: [
      'Is your current website difficult to update, slow to use or unable to support new business needs? Redevelopment can help address these problems without changing parts of the website that still work well.',
    ],
    lead: 'This work may include:',
    items: [
      'Reviewing your current website or application.',
      'Updating its design, structure or features.',
      'Improving frontend or backend components.',
      'Connecting existing systems to new features.',
      'Planning the transfer of website content and data.',
      'Checking important website addresses, redirects and technical SEO before launch.',
    ],
    outro: [
      'If your website already gets search traffic, we also consider its existing search visibility and important visitor journeys during redevelopment planning.',
    ],
  },
  {
    title: 'Responsive and Performance-Focused Development',
    intro: [
      'People visit websites on different devices, screen sizes and browsers. Responsive development helps your website adjust to these screens. Performance work focuses on how quickly and smoothly the website or application loads and responds.',
    ],
    lead: 'Depending on your project, this can include:',
    items: [
      'Layouts and navigation that work well on mobile devices.',
      'Reducing the size of images and other website files.',
      'Improving frontend code and JavaScript.',
      'Checking API response times and database performance.',
      'Testing across different browsers.',
      'Reviewing Core Web Vitals and page speed.',
    ],
    outro: [
      "Core Web Vitals are Google's measures of how quickly a page loads, how soon people can use it and whether its layout moves unexpectedly. The work required depends on your website, its technical setup and your performance needs.",
    ],
  },
];

const reasons = [
  {
    title: 'Experience Across Different Project Types',
    text: 'We have experience across 12+ industries. This helps us understand that different businesses need different types of websites and applications. A customer portal, a business website and an application that handles data all need a suitable approach.',
  },
  {
    title: 'Development Based on Your Requirements',
    text: 'We start by understanding what you need the website or application to do. We then define its features, users, system connections and technical requirements before development begins.',
  },
  {
    title: 'Connected Frontend and Backend Development',
    text: 'The pages people use, the functions behind them and the data they rely on must work together. We plan these parts as one solution so that the whole platform works as expected.',
  },
  {
    title: 'Clear Project Scope',
    text: 'Unclear requirements can lead to extra changes, delays and unexpected costs. We work to define what the project includes, what needs to be delivered and which features should come first. This gives you a clearer basis for reviewing the work.',
  },
  {
    title: 'Security and Privacy Considerations',
    text: 'The right security measures depend on the website and the information it handles. If your platform uses personal data, we consider relevant privacy and data protection requirements during planning and development.',
  },
  {
    title: 'Support Beyond the Initial Build',
    text: 'Your website may need updates, maintenance or new features after launch. These changes can help it keep up with your business and customer needs. We can discuss support arrangements as part of your project scope.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Initial Discussion',
    paragraphs: [
      'We discuss your business goals, users and current challenges. We also find out why you need the project and what you want it to achieve.',
      'If you already have a website or system, we look at what should stay, what needs to change and what may need replacing.',
    ],
  },
  {
    title: '2. Requirements and Scope',
    paragraphs: [
      'We agree on the pages, features, user roles, system connections and technical needs. We also identify the main priorities and anything that could affect the work.',
    ],
  },
  {
    title: '3. Technical Planning and Design',
    paragraphs: [
      'We plan how the website or application will work. This includes the frontend, backend, database and system connections.',
      'Where needed, we prepare user journeys, wireframes and page designs. You can review these before development starts.',
    ],
  },
  {
    title: '4. Development',
    paragraphs: [
      'Our developers build the agreed features. This may include website pages, application functions, APIs, database connections and links to third-party systems.',
    ],
  },
  {
    title: '5. Testing and Review',
    paragraphs: [
      'We test the work against the agreed requirements. Depending on your project, this may include checks for features, system connections, mobile layouts, browsers and security-related requirements.',
      'You can review the work and share feedback against the agreed project scope.',
    ],
  },
  {
    title: '6. Deployment and Handover',
    paragraphs: [
      'Once the required checks and approvals are complete, we prepare the website or application for launch. We agree on deployment, documentation, access and handover requirements as part of the project.',
    ],
  },
  {
    title: '7. Maintenance and Further Development',
    paragraphs: [
      'Your website may need fixes, updates, new features or performance improvements after launch. We can discuss ongoing support based on your platform and business needs.',
    ],
  },
];

const caseStudies = [
  {
    title: 'Open Banking AISP Platform for a UK FinTech Startup',
    href: '/case-studies/open-banking-aisp-platform-fintech',
    paragraphs: [
      'We built a browser-based financial platform for a UK FinTech startup. It needed to connect to banking data, show financial information and support paid subscriptions.',
      'The published case study describes a solution built with Next.js, Node.js, TypeScript and PostgreSQL. It used TrueLayer to connect to Open Banking services and Stripe to handle payments.',
    ],
  },
  {
    title: 'GovTech Housing Benefits Digital Service',
    href: '/case-studies/govtech-housing-benefits-digital-service',
    paragraphs: [
      'A UK metropolitan local authority processing 42,000 Housing Benefit claims per year needed to modernise its legacy Civica system with a GDS-compliant digital service.',
      'The published project describes a web-based service built with Next.js 14, Node.js/Fastify and PostgreSQL, with GOV.UK One Login, GOV.UK Pay and GOV.UK Notify, plus Housing Benefit API, HMRC PAYE API and VOA LHA Rate API integrations.',
    ],
  },
];

const faqs = [
  {
    question: '1. What do web development services include?',
    answer: [
      'Web development can include website planning, frontend and backend development, databases, APIs, system connections, testing, launch and maintenance.',
      'The exact work depends on what you need. It could be a business website, a web application or a larger digital platform.',
    ],
  },
  {
    question: '2. How much do web development services cost in the UK?',
    answer: [
      'The cost depends on the type of project and the work involved. Features, design, system connections, data needs and testing can all affect the cost.',
      'A simple website and an application with several user accounts and business functions need different levels of work. We recommend agreeing on the project scope before preparing a quotation.',
    ],
  },
  {
    question: '3. What is the difference between a website and a web application?',
    answer: [
      'A website mainly shares information, services or content with visitors. A web application lets people complete tasks online, such as managing accounts, viewing dashboards or processing information.',
      'Some projects combine both. For example, a website may explain a service and also provide a customer portal.',
    ],
  },
  {
    question: '4. Should I choose a template or custom web development?',
    answer: [
      'A template may be suitable if you need common website features and have a limited budget. It can be a practical way to get a standard website online.',
      'Custom development may be a better fit if you need specific workflows, system connections, user roles or features that a standard template cannot easily provide.',
    ],
  },
  {
    question: '5. Can you connect a website to our existing business systems?',
    answer: [
      'Yes, where the systems provide suitable ways to connect. A website or application may be linked to CRM, ERP, payment, booking and other third-party platforms.',
      'These connections often use APIs, which allow different systems to share information. We review the systems and their available options before planning the work.',
    ],
  },
  {
    question: '6. Which technologies do you use for web development?',
    answer: [
      'The right technology depends on what your project needs. ClickMasters works with technologies including React, Next.js, Node.js, Python and .NET.',
      'We consider the features, existing systems and technical requirements before choosing an approach.',
    ],
  },
  {
    question: '7. How do you approach website security and accessibility?',
    answer: [
      'We consider security and accessibility during planning and development. The exact checks depend on the type of website or application.',
      'This work may include secure login, user permissions, safe data handling, keyboard navigation, clear form labels, well-structured pages and suitable colour contrast.',
    ],
  },
  {
    question: '8. Do you provide support after the website launches?',
    answer: [
      'We can discuss support and maintenance as part of your project. Depending on the agreed arrangement, this may include bug fixes, updates, monitoring, improvements and new features.',
    ],
  },
];

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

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

export default function WebDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webDevelopmentSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Web Development Services</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{
          background:
            'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
        }}
      >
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
              Custom Websites and Web Applications for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              Need a website or web application that does more for your business? ClickMasters builds websites,
              customer portals, web applications and digital platforms for UK businesses. We create solutions around
              your goals, your customers and the way your team works.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a new business website or a platform that connects your existing systems, we can
              help. We plan, build, test and launch web solutions that are easy to use and support your business
              needs.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Need a website or web application for your business? Tell us what you want to build. Our team can
              discuss your requirements and the next steps.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-heading font-semibold text-white shadow-lg transition hover:opacity-90"
            >
              Discuss Your Web Development Project
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Web Development Built Around Your Business */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Web Development Built Around Your Business</H2>
            <P>
              ClickMasters is a London-based software development company. We provide web development services to
              businesses across the UK. With 10+ years of experience, 200+ projects delivered, 50+ clients served and
              experience across 12+ industries, we help organisations build software that supports their daily work
              and customer needs.
            </P>
            <P>
              We do more than build website pages. We look at how people will use your website, what you need it to
              do and which systems it should connect with. We also consider how it can be updated and maintained
              after launch.
            </P>
            <P>
              Our work can include frontend and backend development, databases, APIs, system connections and custom
              features. &apos;Frontend&apos; means the parts people see and use. &apos;Backend&apos; means the
              functions and data that run behind them.
            </P>
            <P>We use technologies such as React, Next.js, Node.js, Python and .NET when they are right for the project.</P>
          </div>
        </div>
      </section>

      {/* Custom Web Development Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Custom Web Development Services</H2>
            <P>
              Every business has different web development needs. You may need a website to explain your services,
              an online application for customers or a platform that connects your business systems. We help you
              choose an approach that fits the work you need the website to do.
            </P>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">
                  {s.href ? (
                    <Link href={s.href} className={linkClass}>
                      {s.title}
                    </Link>
                  ) : (
                    s.title
                  )}
                </h3>
                {s.intro.map((t) => (
                  <p key={t} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                    {t}
                  </p>
                ))}
                <p className="mt-4 font-body text-base md:text-lg leading-7 font-semibold text-primary">{s.lead}</p>
                <Bullets items={s.items} />
                {s.outro.map((t) => (
                  <p key={t} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                    {t}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Links to the child service pages */}
      <ServiceHubLinks parentPath="/web-development" />

      {/* Why Choose ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters for Web Development?</H2>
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
          <H2>Our Web Development Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                {step.paragraphs.map((t) => (
                  <p key={t} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                    {t}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project experience */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Web Development Project Experience</H2>
            <P>
              These published projects show examples of our web application and digital service work. The
              descriptions below are based on the information available in the case studies.
            </P>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((c) => (
              <article
                key={c.title}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{c.title}</h3>
                {c.paragraphs.map((t) => (
                  <p key={t} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                    {t}
                  </p>
                ))}
                <Link
                  href={c.href}
                  className="mt-6 inline-flex items-center gap-2 self-start font-heading font-semibold text-accent hover:opacity-80"
                >
                  Read the case study
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Web Development Services — FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {faqs.map((f, i) => (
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
                  {f.answer.map((t) => (
                    <p key={t} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                      {t}
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section
        className="relative overflow-hidden py-16 md:py-24"
        style={{
          background:
            'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
        }}
      >
        <div className={`${WIDE} relative text-center`}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Ready to Discuss Your Web Development Project?
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Tell us what you need your website or web application to do. We can discuss your requirements, the
            available technical options and the next steps.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-heading font-semibold text-white shadow-lg transition hover:opacity-90"
          >
            Contact ClickMasters
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Phone:</strong> +44 7988 576086
            </p>
            <p>
              <strong className="text-white">Email:</strong> sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
