// components/landing/main-service/MobileDevelopmentPage.jsx
// Dedicated content for /mobile-development (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';

export const MOBILE_DEV_META_TITLE = 'Mobile App Development Services UK | ClickMasters';
export const MOBILE_DEV_META_DESCRIPTION =
  'ClickMasters provides mobile app development services in UK, building custom iOS, Android and cross-platform apps around your business needs.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const mobileDevelopmentSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development#webpage',
      '@type': 'WebPage',
      about: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development#service',
      },
      breadcrumb: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development#breadcrumb',
      },
      description:
        'ClickMasters provides mobile app development services in UK, building custom iOS, Android and cross-platform apps around your business needs.',
      inLanguage: 'en-GB',
      isPartOf: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website',
      },
      name: 'Mobile App Development Services UK | ClickMasters',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development',
    },
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development#service',
      '@type': 'Service',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      description:
        'ClickMasters provides custom mobile app development for UK businesses, including iOS and Android apps, cross-platform apps, UI and UX design, backend and API integration, testing, deployment and maintenance.',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Mobile App Development',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'iOS and Android App Development',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Cross-Platform App Development',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile App UI and UX Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile App Backend and API Integration',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile App Testing, Deployment and Maintenance',
            },
          },
        ],
        name: 'Mobile App Development Services',
      },
      name: 'Mobile App Development Services',
      provider: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization',
      },
      serviceType: 'Mobile App Development Services',
    },
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development#breadcrumb',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
          name: 'Home',
          position: 1,
        },
        {
          '@type': 'ListItem',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development',
          name: 'Mobile App Development Services',
          position: 2,
        },
      ],
    },
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/mobile-development#faq',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the app\'s features, design, platforms, integrations and technical requirements. A focused first version will usually require a different level of investment from a complex application with multiple user roles and connected business systems.',
          },
          name: 'How much does mobile app development cost in the UK?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The timeline depends on the number of features, platform requirements, integrations, design work and testing needed. A smaller first release may take less time than a complex application.',
          },
          name: 'How long does it take to develop a mobile app?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The decision depends on your target audience, business objectives and budget. If your users are concentrated on one platform, starting there may be practical.',
          },
          name: 'Should I develop an iOS app, an Android app or both?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Native apps are developed for a specific operating system, while cross-platform apps use a shared codebase for multiple platforms. Native development can offer more control over platform-specific features.',
          },
          name: 'What is the difference between native and cross-platform app development?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, where the existing systems provide suitable integration options. A mobile application can connect with databases, CRM or ERP platforms, payment services and other systems through APIs or supported integration methods.',
          },
          name: 'Can a mobile app connect to our existing business software?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A project can be planned around a minimum viable product (MVP). This means prioritising the essential features needed for an initial release rather than building every planned function at once.',
          },
          name: 'Can we launch a basic app before developing all the planned features?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Security requirements depend on the information the app handles and how it is used. Relevant considerations include user authentication, access permissions, secure API communication, data storage and third-party integrations. Where personal data is processed, the project should consider applicable UK GDPR and Data Protection Act 2018 requirements.',
          },
          name: 'How do you consider security and data privacy during development?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The client owns the mobile app and its source code, as defined in the project contract. ClickMasters\' standard position is that you own everything we build.',
          },
          name: 'Who owns the mobile app source code?',
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const services = [
  {
    title: 'Custom Mobile App Development',
    href: '/software-development/custom-software-development',
    intro:
      'A custom mobile application is designed around your business requirements rather than forcing your processes into a standard product. It can support customer services, internal operations or a new digital product.',
    lead: 'A project may include:',
    items: [
      "Defining the app's purpose, target users and essential features.",
      'Planning user journeys and the main functions.',
      'Designing screens and navigation around how people use mobile devices.',
      'Developing features to support the agreed requirements.',
      'Planning for future improvements and additional functionality.',
    ],
    outro:
      'The aim is to create an application that solves a defined problem and provides a useful experience for its intended users.',
  },
  {
    title: 'iOS and Android App Development',
    intro:
      'Choosing the right mobile platforms depends on where your users are and what your application needs to do. Your project may target Apple devices, Android devices or both.',
    lead: 'During planning, important considerations include:',
    items: [
      'Your target audience and the devices they use.',
      'Platform-specific features and user expectations.',
      'Screen sizes, operating-system versions and device compatibility.',
      'The effort involved in developing and maintaining each platform.',
      'Whether both platforms need to launch together or in stages.',
    ],
    outro: 'These decisions help establish a practical development scope before work begins.',
  },
  {
    title: 'Cross-Platform App Development',
    intro:
      'Cross-platform development can be an option when a business wants to make an application available on multiple mobile platforms while sharing parts of its codebase.',
    intro2:
      'It may suit products with similar features and user journeys across devices. However, it is not automatically the best choice for every application.',
    lead: 'We consider factors such as:',
    items: [
      'Required device features and platform integrations.',
      'Application complexity and performance needs.',
      'Interface consistency across platforms.',
      'Development and maintenance requirements.',
      'Future product plans.',
    ],
    outro:
      "The development approach should support the application's needs rather than being selected simply because it is popular.",
  },
  {
    title: 'Mobile App UI and UX Design',
    intro:
      'An application should be easy to understand and use. Clear navigation and well-planned screens help people complete tasks without unnecessary steps.',
    lead: 'The design stage can cover:',
    items: [
      'User journeys and key actions.',
      'Screen layouts and navigation structure.',
      'Wireframes and interface planning.',
      'Forms, buttons and touch-friendly interactions.',
      'Accessibility and readability considerations.',
      'Feedback and improvements before development progresses.',
    ],
    outro:
      'A clear design gives the development work a practical direction and helps identify usability issues earlier.',
  },
  {
    title: 'Mobile App Backend and API Integration',
    href: '/software-development/api-development-integration',
    intro:
      'Many mobile applications rely on supporting systems to store information, manage users and carry out business processes. The backend and integrations need to work reliably with the mobile interface.',
    lead: 'Depending on the project, this work may include:',
    items: [
      'Connecting the application with existing databases.',
      'Integrating business systems such as CRM or ERP platforms.',
      'Connecting payment services or other third-party platforms.',
      'Planning API communication between the app and backend.',
      'Managing user accounts, permissions and application data.',
      'Supporting data exchange between connected systems.',
    ],
    outro:
      'Integration requirements should be identified early so that the app works with the wider business environment.',
  },
  {
    title: 'Mobile App Testing, Deployment and Maintenance',
    intro:
      'A mobile application needs to be checked before release and maintained as devices, operating systems and business requirements change.',
    lead: 'Relevant activities can include:',
    items: [
      'Functional and integration testing.',
      'Checking layouts across relevant screen sizes and devices.',
      'Testing important user journeys and error conditions.',
      'Reviewing application performance and stability.',
      'Preparing release requirements for the relevant app stores.',
      'Planning bug fixes, updates and future improvements.',
    ],
    outro: 'The exact testing, release and support scope should be agreed as part of the project.',
  },
];

const reasons = [
  {
    title: 'Experience in Custom Software Development',
    text: 'With 10+ years of experience and 200+ projects delivered, ClickMasters understands the importance of building software around real business requirements. This wider development experience helps inform decisions about application functionality, integrations and supporting systems.',
  },
  {
    title: 'Solutions Based on Your Requirements',
    text: 'Your app should reflect the way your business and users work. We consider your objectives, essential features and existing systems before defining the project scope. This helps avoid adding unnecessary functionality to the first release.',
  },
  {
    title: 'Clear Project Scope',
    text: 'Unclear requirements can lead to delays, unexpected costs and disagreement about what will be delivered. We work towards defining the required features, project priorities and expected deliverables before development progresses.',
  },
  {
    title: 'Connected Business Systems',
    text: 'A mobile app may need to work alongside websites, databases and other business software. Considering these connections during planning helps reduce integration problems and supports a more joined-up solution.',
  },
  {
    title: 'Security and Data Protection Considerations',
    text: 'Applications that process personal information need appropriate attention to data collection, access, storage and communication. Where personal data is involved, relevant UK data protection and privacy requirements should be considered during planning and development.',
  },
  {
    title: 'Support for Future Development',
    text: 'A mobile application may need new features, updates or changes after its first release. Planning for maintainability helps make future development easier to manage as user needs and business priorities evolve.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We discuss your business objectives, intended users and the problem the app needs to solve. This helps identify essential features, technical requirements, existing systems and project priorities.',
  },
  {
    title: '2. Scope and Planning',
    text: 'The agreed requirements are organised into a practical project scope. We identify the main features, platform requirements, integrations, dependencies and expected deliverables.',
  },
  {
    title: '3. User Experience and Design',
    text: "The app's main user journeys, screens and navigation are planned around the people who will use it. Design feedback helps refine the experience before development moves forward.",
  },
  {
    title: '4. Development',
    text: 'Development follows the agreed scope and priorities. The application and any required supporting components are built around the planned functionality and technical requirements.',
  },
  {
    title: '5. Testing and Review',
    text: 'The application is reviewed against its agreed requirements. Testing can cover functionality, integrations, usability, device compatibility and relevant security considerations. Issues identified during review are addressed before release.',
  },
  {
    title: '6. Deployment and Ongoing Support',
    text: 'The release stage covers the agreed deployment requirements and handover. Further support, maintenance, bug fixes and feature development can be discussed according to the needs of the application.',
  },
];

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const lightLinkClass =
  'font-semibold text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

const faqs = [
  {
    question: '1. How much does mobile app development cost in the UK?',
    answer:
      "The cost depends on the app's features, design, platforms, integrations and technical requirements. A focused first version will usually require a different level of investment from a complex application with multiple user roles and connected business systems. ClickMasters can discuss your requirements to help define the project scope before costs are estimated.",
  },
  {
    question: '2. How long does it take to develop a mobile app?',
    answer:
      'The timeline depends on the number of features, platform requirements, integrations, design work and testing needed. A smaller first release may take less time than a complex application. The project scope should be agreed before a realistic delivery schedule is set.',
  },
  {
    question: '3. Should I develop an iOS app, an Android app or both?',
    answer:
      'The decision depends on your target audience, business objectives and budget. If your users are concentrated on one platform, starting there may be practical. If you need to reach both iOS and Android users, you can assess whether a shared cross-platform approach or separate native development is more suitable.',
  },
  {
    question: '4. What is the difference between native and cross-platform app development?',
    answer:
      "Native apps are developed for a specific operating system, while cross-platform apps use a shared codebase for multiple platforms. Native development can offer more control over platform-specific features. Cross-platform development may reduce duplicated work when app requirements are similar across devices. The right option depends on the application's needs.",
  },
  {
    question: '5. Can a mobile app connect to our existing business software?',
    answer:
      'Yes, where the existing systems provide suitable integration options. A mobile application can connect with databases, CRM or ERP platforms, payment services and other systems through APIs or supported integration methods. The available options depend on the systems involved and their technical access requirements.',
  },
  {
    question: '6. Can we launch a basic app before developing all the planned features?',
    answer: (
      <>
        A project can be planned around a{' '}
        <Link href="/software-development/mvp-development" className={linkClass}>
          minimum viable product (MVP)
        </Link>
        . This means prioritising the essential features needed for an initial release rather than building every
        planned function at once. Further features can be considered after the first version has been tested and
        reviewed.
      </>
    ),
  },
  {
    question: '7. How do you consider security and data privacy during development?',
    answer:
      'Security requirements depend on the information the app handles and how it is used. Relevant considerations include user authentication, access permissions, secure API communication, data storage and third-party integrations. Where personal data is processed, the project should consider applicable UK GDPR and Data Protection Act 2018 requirements.',
  },
  {
    question: '8. Who owns the mobile app source code?',
    answer:
      "The client owns the mobile app and its source code, as defined in the project contract. ClickMasters' standard position is that you own everything we build. Third-party software and components may remain subject to their own licences.",
  },
];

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

export default function MobileDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mobileDevelopmentSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Mobile App Development Services</span>
          </nav>
        </div>
      </div>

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
              Mobile App Development Services for UK Businesses
            </h1>
            <p className="mt-5 font-heading text-xl md:text-2xl font-semibold leading-snug text-white/90">
              Build a Mobile app around the way your customers and teams work.
            </p>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              ClickMasters provides custom mobile app development for UK businesses, helping turn business ideas and
              requirements into practical digital products.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you want to launch a new customer app, improve an existing service or make an important
              business process easier to manage, the right mobile solution starts with a clear understanding of your
              users and goals.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We focus on the features your application needs, how it will connect with your existing systems, and
              how it can be maintained as your requirements change.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Planning a mobile app project?{' '}
              <Link href="/contact" className={lightLinkClass}>
                Contact ClickMasters
              </Link>{' '}
              to discuss your requirements and the next steps.
            </p>
          </div>
        </div>
      </section>

      {/* About ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About ClickMasters</H2>
            <P>
              ClickMasters is a London-based software development company working with startups, SMEs and established
              businesses across the UK. We have over 10 years of experience, with 200+ projects delivered, 50+ clients
              served and experience across 12+ industries.
            </P>
            <P>
              Our work covers custom software,{' '}
              <Link href="/web-development/web-application-development" className={linkClass}>
                web applications
              </Link>
              , mobile development and connected digital solutions. We take time to understand the business problem
              behind a project before defining its scope and development requirements.
            </P>
            <P>
              For mobile app projects, this means considering the user experience, essential features, supporting
              systems, data requirements and long-term needs from the start.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Mobile App Development Services</H2>
            <P>
              We help businesses plan and develop mobile applications around specific user needs and operational
              goals. The right scope depends on your audience, required features, existing technology and plans for
              the product.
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
                <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{s.intro}</p>
                {s.intro2 && <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{s.intro2}</p>}
                <p className="mt-4 font-body text-base md:text-lg leading-7 font-semibold text-primary">{s.lead}</p>
                <Bullets items={s.items} />
                <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{s.outro}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters?</H2>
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
          <H2>Our Mobile App Development Process</H2>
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

      {/* Case study */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Relevant Case Studies</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">
              MedTech AI Wound Assessment Platform — UK Community Nursing
            </h3>
            <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
              The project involved UK community nursing and an NHS Community Trust serving 84,000 patients.
            </p>
            <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
              The platform was built with React Native, Python/FastAPI and MobileNetV3, with FHIR R4 integration. The
              project involved MHRA (Medicines and Healthcare products Regulatory Agency) Class IIa SaMD (Software as a
              Medical Device), DTAC (Digital Technology Assessment Criteria) and the NHS DSP (Data Security and
              Protection) Toolkit.
            </p>
            <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
              The platform reduced nurse-reported wound assessment documentation time from 8.4 minutes to 3.1 minutes.
            </p>
            <p className="mt-6 font-body text-base md:text-lg leading-7 text-slate-600">
              Read the case study:{' '}
              <Link href="/case-studies/medtech-ai-wound-assessment-community" className={`${linkClass} font-semibold`}>
                MedTech AI Wound Assessment Platform
              </Link>
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Mobile App Development FAQs</H2>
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
                  <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Ready to Discuss Your Mobile App Project?
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Tell us about your mobile app requirements and what you want to build.{' '}
            <Link href="/contact" className={lightLinkClass}>
              Contact ClickMasters
            </Link>{' '}
            to discuss the project and next steps.
          </p>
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
