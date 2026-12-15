// components/landing/sub-services/ProgressiveWebAppDevelopmentPage.jsx
// Dedicated content for /web-development/progressive-web-app-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the two internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const PWA_DEV_SLUG = 'progressive-web-app-development';
export const PWA_DEV_META_TITLE = 'Progressive Web App Development Services UK | Clickmasters';
export const PWA_DEV_META_DESCRIPTION =
  'Progressive web app development services in the UK. Clickmasters builds custom PWAs with offline access, push notifications and home-screen install.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs. The FAQPage schema uses the same questions and answers.
// `answerNode` renders the same wording as `answer`, with the brief's link applied.
export const pwaDevFaqs = [
  {
    question: 'How much does PWA development cost in the UK?',
    lead: 'The cost depends on the application scope, design, backend, integrations, offline requirements and testing. Clickmasters currently publishes these indicative ranges, subject to confirmation:',
    items: [
      'PWA Architecture Review: £2,000–£5,000.',
      'PWA Conversion: £6,000–£25,000.',
      'Offline-First Field App: £20,000–£55,000.',
      'PWA with App Store Listing: £25,000–£70,000.',
    ],
    outro: 'An accurate estimate requires a review of your requirements.',
  },
  {
    question: 'How long does it take to build a PWA?',
    answer:
      'Timescales depend on the features, integrations, existing application and testing requirements. The published estimates are one week for an architecture review, 3–6 weeks for a conversion, 7–12 weeks for an offline-first field app and 8–14 weeks for a PWA with an app-store distribution route. These estimates require confirmation against the agreed project scope.',
  },
  {
    question: 'Do Progressive Web Apps work offline?',
    answer:
      'They can support selected offline features through service workers and browser storage. Depending on the design, users may access cached content, save drafts or capture data for later synchronisation. The exact offline functionality must be defined and tested.',
  },
  {
    question: 'Do PWAs work on iPhones and Android devices?',
    answer:
      'PWAs can run on modern iPhones and Android devices, but installation and individual features vary by operating system and browser. We assess your target devices and test the functionality required for your users.',
  },
  {
    question: 'Can a PWA send push notifications?',
    answer:
      'Yes, compatible browsers and devices can support web push notifications. The implementation requires user permission, a push subscription and server-side notification handling. Support and behaviour differ between platforms.',
  },
  {
    question: 'Is a PWA better than a native mobile app?',
    answer:
      'It depends on your requirements. A PWA can suit products that need browser access, shareable URLs and selected app-like features. Native development may be more suitable when extensive device integration or platform-specific functionality is essential. If native development is the better fit, explore our mobile app development services.',
    answerNode: (
      <>
        It depends on your requirements. A PWA can suit products that need browser access, shareable URLs and selected
        app-like features. Native development may be more suitable when extensive device integration or
        platform-specific functionality is essential. If native development is the better fit, explore our{' '}
        <Link href="/mobile-development/mobile-app-development" className={linkClass}>
          mobile app development services
        </Link>
        .
      </>
    ),
  },
  {
    question: 'Can you convert my existing website into a PWA?',
    answer:
      'Potentially. We first assess its architecture, responsiveness and functionality. A suitable application may be upgraded with a manifest, service workers, caching and selected offline features. Some projects may need more substantial redevelopment.',
  },
  {
    question: 'Do I own my Progressive Web App?',
    answer: 'You own the software we build for you.',
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const pwaDevFaqSchemaItems = pwaDevFaqs.map((f) => ({
  question: f.question,
  answer: f.items ? [f.lead, ...f.items.map((item) => `- ${item}`), f.outro].join('\n') : f.answer,
}));

// `intro` is the opening paragraph; `lead` introduces the bullet list; `outro` follows it.
const services = [
  {
    title: 'Custom Progressive Web App Development',
    intro:
      'We build custom PWAs around your business requirements, users and workflows. Each application is planned according to the functionality it needs and the devices your users rely on.',
    lead: 'Depending on the project, features can include:',
    items: [
      'Customer accounts, dashboards and user profiles.',
      'Booking, ordering and payment journeys.',
      'Forms, document access and data entry.',
      'Search, filters and interactive content.',
      'Role-based access and user permissions.',
      'Connections to business APIs and databases.',
    ],
    outro: [],
  },
  {
    title: 'Existing Web App to PWA Conversion',
    intro:
      'If you already have a web application, you may be able to add PWA capabilities without rebuilding everything. We assess the existing application first to identify what can be retained and what needs improvement.',
    lead: 'Conversion work may include:',
    items: [
      'Reviewing the current frontend and application architecture.',
      'Improving responsive layouts and mobile usability.',
      'Configuring a web app manifest and installation experience.',
      'Implementing service workers and suitable caching.',
      'Adding selected offline features.',
      'Assessing push notification requirements.',
      'Testing supported browsers and devices.',
    ],
    outro: ['The right approach depends on the condition and architecture of your existing application.'],
  },
  {
    title: 'Offline-First PWA Development',
    intro:
      'For teams working in locations with unreliable internet access, we can plan applications that support specific tasks while a device is offline. This can be useful for field operations, inspections, logistics and data collection.',
    lead: 'Depending on the requirements, functionality may include:',
    items: [
      'Access to selected previously loaded information.',
      'Local storage for permitted records and drafts.',
      'Offline forms and data capture.',
      'Queued changes awaiting synchronisation.',
      'Sync status and error handling.',
      'Conflict checks when local and server data differ.',
    ],
    outro: [
      'Offline functionality must be designed around each workflow. It does not mean every feature or transaction will work without a connection.',
    ],
  },
  {
    title: 'PWA Frontend and Backend Development',
    intro:
      'A PWA needs more than an installable interface. Many business applications also require backend services to manage users, data, permissions and application logic.',
    lead: 'Development can cover:',
    items: [
      'Responsive interfaces and application navigation.',
      'Backend business logic and database design.',
      'Authentication and role-based permissions.',
      'API development and integration.',
      'Data validation and application workflows.',
      'Error handling and application states.',
    ],
    outro: ['Technology choices depend on the project requirements and the systems already in place.'],
  },
  {
    title: 'Service Worker, Caching and Installation',
    intro:
      'Service workers help a PWA manage certain network requests and support offline experiences. A web app manifest provides information that browsers use when presenting an application for installation.',
    lead: 'Our implementation can cover:',
    items: [
      'Web app manifest configuration.',
      'Service worker registration and updates.',
      'Caching strategies for suitable resources.',
      'Offline fallback experiences.',
      'Cache versioning and content updates.',
      'Installability checks on supported browsers.',
    ],
    outro: [
      'Caching must be planned carefully. Frequently changing or personal information may need to be retrieved from the server rather than served from an outdated local copy.',
    ],
  },
  {
    title: 'Push Notifications and System Integrations',
    intro:
      'Push notifications can help users receive relevant updates without repeatedly opening an application. A PWA can also connect with existing business systems through APIs.',
    lead: 'Possible functionality includes:',
    items: [
      'Booking and appointment reminders.',
      'Order and delivery updates.',
      'Account and workflow notifications.',
      'CRM and ERP integrations.',
      'Payment and ecommerce connections.',
      'Booking, inventory and internal business systems.',
    ],
    outro: [
      'Notification support and behaviour vary across platforms. We assess compatibility and user requirements before recommending an implementation.',
    ],
  },
  {
    title: 'PWA Design, Testing and Modernisation',
    intro:
      'A PWA should be easy to use on the devices your customers and employees actually use. We consider usability, accessibility, performance and compatibility throughout development.',
    lead: 'This work may include:',
    items: [
      'User journeys, interface layouts and navigation.',
      'Mobile, tablet and desktop testing.',
      'Browser and real-device testing.',
      'Offline and synchronisation scenario testing.',
      'Accessibility checks and performance reviews.',
      'Improvements to older web application interfaces and architecture.',
    ],
    outro: [],
  },
];

const reasons = [
  {
    title: 'Business-led technical decisions',
    text: 'We start with the problem your application needs to solve. If a responsive web application is sufficient, we will not recommend PWA functionality simply for the sake of using newer technology.',
  },
  {
    title: 'Experience across software development',
    text: 'Our 10+ years of software development experience and work across different industries help us consider how an application fits into wider business operations, systems and user needs.',
  },
  {
    title: 'Clear scope and communication',
    text: 'You should understand what is being developed, what is included and where important dependencies exist. We discuss requirements, technical decisions and project progress throughout delivery.',
  },
  {
    title: 'Security and data protection',
    text: 'Security requirements are considered in the application architecture, including authentication, permissions, API access and data handling. Where personal data is involved, development should take account of applicable UK GDPR and Data Protection Act 2018 requirements.',
  },
  {
    title: 'Software designed to evolve',
    text: 'Your application may need new features, integrations or changes as your business grows. We consider maintainability and the wider application architecture rather than focusing only on the initial release.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We discuss your users, business objectives, existing systems and application requirements. We also assess whether a PWA is the right approach.',
  },
  {
    title: '2. Architecture and Planning',
    text: 'We define the application scope, frontend and backend requirements, integrations, data flows, offline needs and relevant platform limitations.',
  },
  {
    title: '3. UX/UI Design',
    text: 'We plan the user journeys, navigation and responsive interfaces. Key screens and workflows are reviewed before development progresses.',
  },
  {
    title: '4. Development and Integration',
    text: 'We build the application and implement the agreed functionality, including APIs, service workers, caching, authentication and offline features where required.',
  },
  {
    title: '5. Testing and Review',
    text: 'We test the core workflows, supported devices and browsers, integrations, security requirements and relevant offline scenarios. Issues are reviewed and addressed before release.',
  },
  {
    title: '6. Deployment and Ongoing Support',
    text: 'We prepare the application for deployment, complete agreed handover activities and discuss maintenance or further development requirements.',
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

const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

export default function ProgressiveWebAppDevelopmentPage() {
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
              Progressive Web App Development Services UK
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build a Progressive Web App that gives customers and employees a simple, reliable way to use your services
              across mobile, tablet and desktop. Clickmasters provides progressive web app development services for UK
              businesses, from new application development to upgrading existing web applications, as part of our{' '}
              <Link href="/web-development/web-application-development" className={heroLinkClass}>
                web application development services
              </Link>
              .
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              A Progressive Web App (PWA) combines the accessibility of a website with selected app-like features.
              Depending on the device and browser, users can install it, access selected content offline and receive
              push notifications.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a customer portal, an e-commerce experience or an offline-capable business application,
              we can help define the right functionality and develop it around your requirements.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a PWA project? Contact Clickmasters to discuss your application, users and technical
              requirements.
            </p>
          </div>
        </div>
      </section>

      {/* PWA for UK businesses */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Progressive Web App Development for UK Businesses</H2>
            <P>
              A progressive web app is a web application built to provide an app-like experience through a browser. It
              can be accessed through a web address and, on supported devices, installed on a home screen or application
              launcher.
            </P>
            <P>
              Unlike a traditional mobile app project, a PWA can provide a shared web-based experience across supported
              platforms. It can also use technologies such as service workers, web app manifests and browser storage to
              support installation, caching and selected offline features.
            </P>
            <P>
              Clickmasters develops custom web applications around business workflows and user needs. We can help you
              assess whether a PWA is suitable, plan its features and connect it with the systems your business already
              uses.
            </P>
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
              We work with UK startups, SMEs and mid-market businesses to design, develop and support software that
              addresses practical business needs. Our work includes web applications, mobile applications, AI-powered
              solutions, integrations and software modernisation.
            </P>
            <P>
              For PWA projects, we consider the complete application: user experience, frontend, backend, data,
              integrations, security and testing. The aim is to deliver software that supports the way your customers or
              teams work, rather than adding features that do not serve a clear purpose.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Progressive Web App Development Services</H2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <p className={cardText}>{s.intro}</p>
                <p className={cardText}>{s.lead}</p>
                <Bullets items={s.items} />
                {s.outro.map((text) => (
                  <p key={text} className={cardText}>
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
          <H2>Why Choose Clickmasters for PWA Development?</H2>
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
          <H2>Our PWA Development Process</H2>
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
          <H2>Progressive Web App Development FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {pwaDevFaqs.map((f, i) => (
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
                  {f.items ? (
                    <>
                      <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.lead}</p>
                      <Bullets items={f.items} />
                      <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.outro}</p>
                    </>
                  ) : (
                    <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                      {f.answerNode || f.answer}
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
