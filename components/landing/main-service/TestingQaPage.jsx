// components/landing/main-service/TestingQaPage.jsx
// Dedicated content for /testing-and-qa (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';

export const TESTING_QA_META_TITLE = 'Software Testing and QA Services UK | Clickmasters';
export const TESTING_QA_META_DESCRIPTION =
  'Clickmasters provides software testing and QA services in the UK, including manual, automated, API, performance and mobile testing.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const testingQaSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa',
      name: 'Software Testing and QA Services UK | Clickmasters',
      description:
        'Clickmasters provides software testing and QA services in the UK, including manual, automated, API, performance and mobile testing.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa#service',
      name: 'Software Testing and QA Services',
      serviceType: 'Software Testing and QA Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa',
      description:
        'Clickmasters provides software testing and QA services in the UK, including manual, automated, API, performance and mobile testing.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software Testing and QA Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Manual and Exploratory Testing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Automated Software Testing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Functional and Regression Testing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'API, Integration and Backend Testing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Performance, Load and Stress Testing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile and Cross-Platform Testing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'User Acceptance Testing (UAT)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Security Testing as Part of QA' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'QA as a Service and Dedicated QA Teams' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa#breadcrumb',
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
          name: 'Software Testing and QA Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What do software testing and QA services include?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Software testing and QA services check whether an application works as expected and meets agreed requirements. Depending on the project, they can include manual, automated, functional, regression, API, integration, performance, mobile, security-focused and user acceptance testing.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between software testing and quality assurance?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Software testing involves checking an application to find defects and confirm how it behaves. Quality assurance takes a broader view of the processes used to support software quality throughout development. Both help teams reduce release risks and improve software reliability.',
          },
        },
        {
          '@type': 'Question',
          name: 'Should I choose manual or automated testing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It depends on what needs to be tested. Manual testing is useful for exploratory checks and scenarios that need human judgement. Automated testing is useful for repeatable checks, such as regression tests. Many projects benefit from using both.',
          },
        },
        {
          '@type': 'Question',
          name: 'When should software testing start?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Testing should begin during development rather than being left until the final release. Early checks can help identify problems while changes are still being made. Testing can also continue after launch as new features and updates are introduced.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you test existing software and applications?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. QA support can be arranged for existing applications as well as new development projects. The first step is to understand the application, its current issues and the areas that need testing.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which testing tools does Clickmasters use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "The tools listed for Clickmasters' testing services include Selenium, Cypress and Playwright. The most suitable option depends on the application, existing setup and type of automated testing required.",
          },
        },
        {
          '@type': 'Question',
          name: 'Do you provide mobile application and API testing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Mobile testing can cover iOS, Android, multiple devices and browsers. API, integration and backend testing can check how application components and connected systems exchange information and handle requests.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do software testing and QA services cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the application, testing scope, platforms, required test types and level of ongoing support. A focused testing project will have different requirements from a dedicated QA team or continuous testing arrangement. We discuss the scope through a paid discovery call. If you proceed with the project, the discovery fee is adjusted against the project cost.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// `intro` / `outro` entries are paragraphs (strings or JSX); `lead` introduces the bullet list.
const services = [
  {
    title: 'Manual and Exploratory Testing',
    intro: [
      'Manual testing involves checking software by carrying out tasks as a real user would. Exploratory testing allows testers to investigate an application and look for unexpected problems beyond predefined test cases.',
      'This approach can help identify issues that automated scripts may not detect.',
    ],
    lead: 'Testing can include:',
    items: [
      'Checking forms, buttons, menus and user journeys.',
      'Testing important business workflows.',
      'Exploring unusual actions and edge cases.',
      'Checking how the application responds to incorrect or unexpected input.',
      'Recording defects for review and correction.',
    ],
    outro: [
      <>
        For dedicated QA support, explore our{' '}
        <Link href="/testing-and-qa/qa-software-testing" className={linkClass}>
          qa software testing services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Automated Software Testing',
    intro: [
      'Automated testing uses test scripts and frameworks to run checks repeatedly. It is useful for applications that receive regular updates or need the same checks performed during development.',
      'Clickmasters works with Selenium, Cypress and Playwright.',
    ],
    lead: 'Automated testing can include:',
    items: [
      'Creating and maintaining automated test scripts.',
      'Automating repeatable functional and regression checks.',
      'Testing selected application workflows.',
      'Integrating automated tests into CI/CD pipelines.',
      'Running agreed checks as part of the development and release process.',
    ],
    outro: [
      'The right framework depends on your application, existing technology and testing requirements.',
      <>
        For further details, explore our{' '}
        <Link href="/testing-and-qa/automated-testing" className={linkClass}>
          automation testing services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Functional and Regression Testing',
    intro: [
      'Functional testing checks whether software features work according to the agreed requirements. Regression testing checks whether new changes have affected features that already worked.',
      'Together, they help teams find problems before changes reach users.',
    ],
    lead: 'Testing can include:',
    items: [
      'Checking features against expected behaviour.',
      'Testing forms, calculations and application workflows.',
      'Retesting corrected defects.',
      'Checking existing features after updates.',
      'Running selected manual or automated regression tests.',
    ],
  },
  {
    title: 'API, Integration and Backend Testing',
    intro: [
      'Applications often depend on APIs, databases and external systems to exchange information. Problems with these connections can cause missing data, failed requests or incorrect results.',
      'API, integration and backend testing checks how these parts work together.',
    ],
    lead: 'Testing can include:',
    items: [
      'Checking API requests and responses.',
      'Validating data exchanged between systems.',
      'Testing application and backend workflows.',
      'Checking error handling and unexpected responses.',
      'Identifying issues in communication between connected services.',
    ],
    outro: [
      'This is useful for applications that rely on third-party services, internal systems or multiple software components.',
    ],
  },
  {
    title: 'Performance, Load and Stress Testing',
    intro: [
      'An application may work correctly with a small number of users but slow down when demand increases. Performance testing helps assess how an application responds under different levels of activity.',
    ],
    lead: 'Our performance testing services can include:',
    items: [
      'Performance testing: checking application speed and responsiveness.',
      'Load testing: assessing behaviour under expected levels of user activity.',
      'Stress testing: checking how the application behaves under higher-than-normal pressure.',
      'Identifying slow responses and performance bottlenecks.',
      'Reviewing how key application functions behave during testing.',
    ],
    outro: [
      'The scope and test conditions are agreed around your application and expected usage.',
      <>
        For more information, see our{' '}
        <Link href="/testing-and-qa/performance-testing" className={linkClass}>
          performance testing services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Mobile and Cross-Platform Testing',
    intro: [
      'Mobile applications need to work across different devices, operating systems and usage conditions. A feature that works on one device may behave differently on another.',
      <>
        We test mobile applications across iOS, Android, multiple devices and browsers. This can support projects
        involving{' '}
        <Link href="/mobile-development/mobile-app-development" className={linkClass}>
          mobile app development services
        </Link>
        .
      </>,
    ],
    lead: 'Testing can include:',
    items: [
      'Checking core mobile app features.',
      'Testing user journeys on iOS and Android.',
      'Checking layouts and behaviour across selected devices.',
      'Testing application behaviour across different browsers.',
      'Identifying platform-specific issues.',
    ],
  },
  {
    title: 'User Acceptance Testing (UAT)',
    intro: [
      'User acceptance testing checks whether an application meets business requirements and supports the tasks its intended users need to complete.',
      'It gives business stakeholders an opportunity to review the software before release.',
    ],
    lead: 'UAT can include:',
    items: [
      'Preparing tests around agreed business requirements.',
      'Checking important user workflows.',
      'Reviewing expected results with stakeholders.',
      'Recording issues that need attention.',
      'Retesting changes before acceptance.',
    ],
  },
  {
    title: 'Security Testing as Part of QA',
    intro: [
      "Security-focused testing helps identify weaknesses that could affect an application's protection of data and access to important functions.",
    ],
    lead: 'Within an agreed QA scope, this can include:',
    items: [
      'Vulnerability assessment.',
      'Security-focused checks of application behaviour.',
      'Reviewing selected access and permission controls.',
      'Identifying potential security issues for further investigation.',
      'Reporting findings for review and remediation.',
    ],
    outro: ['The exact checks depend on the application and agreed testing scope.'],
  },
  {
    title: 'QA as a Service and Dedicated QA Teams',
    intro: [
      'Some businesses need testing support for a single project. Others need regular QA support as their software changes.',
      'QA as a Service gives your business access to ongoing testing support without having to manage every testing activity internally.',
    ],
    lead: 'Support can include:',
    items: [
      'Dedicated QA team arrangements.',
      'Manual and automated testing support.',
      'Testing for new features and software updates.',
      'Continuous testing within CI/CD workflows.',
      'Ongoing regression checks based on agreed requirements.',
    ],
    outro: [
      'The engagement is planned around your development process, workload and testing needs.',
      <>
        If defects are already affecting your application, see our{' '}
        <Link href="/testing-and-qa/bug-fixing" className={linkClass}>
          bug fixing services
        </Link>
        .
      </>,
    ],
  },
];

const reasons = [
  {
    title: 'Testing Based on Your Application',
    text: 'Every application has different users, features and risks. We discuss your software and business requirements before agreeing which tests are relevant.',
  },
  {
    title: 'Manual and Automated Testing',
    text: 'Some issues need human investigation, while repeatable checks can be automated. We can combine both approaches to support different parts of your testing process.',
  },
  {
    title: 'Support Across the Development Lifecycle',
    text: 'Testing can begin during development and continue as your application changes. This helps teams identify issues before they become release problems.',
  },
  {
    title: 'Clear Communication About Defects',
    text: 'Testing is more useful when developers and stakeholders understand what went wrong. Findings can be recorded with relevant details so your team can review and address them.',
  },
  {
    title: 'Flexible QA Support',
    text: 'You may need testing for a specific release, additional help for your existing team or a dedicated QA arrangement. We discuss the scope before recommending a suitable approach.',
  },
  {
    title: 'A Practical Focus on Software Quality',
    text: 'Our aim is to help you understand how your application behaves, where problems exist and what needs attention before release. We do not promise software will be completely free of defects.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Understand Your Requirements',
    text: 'We discuss your application, its users, important workflows and the problems you want to address. We also review your development process and testing requirements.',
  },
  {
    title: '2. Agree on the Testing Scope',
    text: 'We identify the relevant testing types, application areas, platforms and environments. The scope, priorities and responsibilities are agreed before testing begins.',
  },
  {
    title: '3. Prepare the Tests',
    text: 'We plan the test activities around your requirements. Depending on the project, this may involve manual test scenarios, automated scripts and performance or integration checks.',
  },
  {
    title: '4. Run the Tests',
    text: 'Our QA team carries out the agreed tests and records issues found during execution. Testing may take place alongside development or as part of a planned release.',
  },
  {
    title: '5. Review and Retest Defects',
    text: 'Your development team can review the reported issues and make the required changes. We then retest relevant areas and carry out regression checks where needed.',
  },
  {
    title: '6. Report Findings and Support Releases',
    text: "We review the testing results and outstanding issues with you. The findings help your team understand the software's current condition and make informed release decisions. Ongoing QA support can be arranged where required.",
  },
];

const faqs = [
  {
    question: '1. What do software testing and QA services include?',
    answer:
      'Software testing and QA services check whether an application works as expected and meets agreed requirements. Depending on the project, they can include manual, automated, functional, regression, API, integration, performance, mobile, security-focused and user acceptance testing.',
  },
  {
    question: '2. What is the difference between software testing and quality assurance?',
    answer:
      'Software testing involves checking an application to find defects and confirm how it behaves. Quality assurance takes a broader view of the processes used to support software quality throughout development. Both help teams reduce release risks and improve software reliability.',
  },
  {
    question: '3. Should I choose manual or automated testing?',
    answer:
      'It depends on what needs to be tested. Manual testing is useful for exploratory checks and scenarios that need human judgement. Automated testing is useful for repeatable checks, such as regression tests. Many projects benefit from using both.',
  },
  {
    question: '4. When should software testing start?',
    answer:
      'Testing should begin during development rather than being left until the final release. Early checks can help identify problems while changes are still being made. Testing can also continue after launch as new features and updates are introduced.',
  },
  {
    question: '5. Can you test existing software and applications?',
    answer:
      'Yes. QA support can be arranged for existing applications as well as new development projects. The first step is to understand the application, its current issues and the areas that need testing.',
  },
  {
    question: '6. Which testing tools does Clickmasters use?',
    answer:
      "The tools listed for Clickmasters' testing services include Selenium, Cypress and Playwright. The most suitable option depends on the application, existing setup and type of automated testing required.",
  },
  {
    question: '7. Do you provide mobile application and API testing?',
    answer:
      'Yes. Mobile testing can cover iOS, Android, multiple devices and browsers. API, integration and backend testing can check how application components and connected systems exchange information and handle requests.',
  },
  {
    question: '8. How much do software testing and QA services cost in the UK?',
    answer:
      'The cost depends on the application, testing scope, platforms, required test types and level of ongoing support. A focused testing project will have different requirements from a dedicated QA team or continuous testing arrangement. We discuss the scope through a paid discovery call. If you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
];

const stats = ['10+ years of experience', '200+ projects delivered', '50+ clients served', 'Experience across 12+ industries'];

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

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function TestingQaPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(testingQaSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Software Testing and QA Services</span>
          </nav>
        </div>
      </div>

      {/* Hero: H1 + first H2 section */}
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
              Software Testing and QA Services for UK Businesses
            </h1>
            <h2 className="mt-6 font-heading text-2xl md:text-3xl font-semibold leading-snug text-white/95">
              Software Testing and QA That Helps You Release with Confidence
            </h2>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Software problems can affect customer trust, daily operations and business performance. A feature may work
              during development but fail when users access it on different devices, browsers or systems. Updates can
              also cause problems with features that previously worked.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides software testing and QA services for UK businesses. Through its QA and testing
              operation, T-Tech Solutions, we help teams check software, find defects and improve the quality of their
              applications before and after release.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our services cover manual and automated testing, functional and regression testing, API and integration
              testing, performance testing, mobile testing and security-focused QA.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are developing a new application, improving an existing platform or releasing regular updates,
              we can help you check that your software works as expected.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a software release or needing extra QA support? Arrange a paid discovery call with Clickmasters to
              discuss your application and testing requirements.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters Software Development Company</H2>
            <P>
              Clickmasters is a software development company supporting businesses across the UK. We
              develop and support digital solutions, including custom software, web applications, mobile applications
              and integrated systems. Learn more about our{' '}
              <Link href="/software-development" className={linkClass}>
                software development services
              </Link>
              .
            </P>
            <P>
              Our QA and testing operation, T-Tech Solutions, helps businesses check software quality throughout
              development and release. We focus on finding issues that could affect how an application works, how
              systems communicate and how users complete important tasks.
            </P>
            <P>Across the company, Clickmasters has:</P>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <li
                  key={s}
                  className="rounded-2xl border border-slate-200 bg-white p-5 font-heading text-lg font-semibold text-primary shadow-sm"
                >
                  <span className="mb-3 block h-1 w-10 rounded-full bg-accent" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
            <P>These are company-wide figures, not QA-specific project results.</P>
            <P>
              Our testing work can support a new development project or an existing application. We can also work
              alongside your development team through an agreed QA support arrangement.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Software Testing and QA Services</H2>
            <P>
              We provide different types of software testing based on your application, development process and
              business requirements. The testing approach can combine manual checks, automated tests and specialist
              testing activities.
            </P>
          </div>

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
                {s.lead && <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>}
                {s.items && <Bullets items={s.items} />}
                {(s.outro || []).map((text, i) => (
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
          <H2>Our Software Testing and QA Process</H2>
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
            Discuss Your Software Testing and QA Requirements
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Need help checking an application, preparing for a release or improving your existing testing process?
          </p>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Clickmasters can discuss your requirements and the QA support that may suit your project. Start with a paid
            discovery call so we can understand your application, priorities and expected scope.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Call:</strong>{' '}
              <a
                href="tel:+447988576086"
                className="underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors"
              >
                +44 7988 576086
              </a>
            </p>
            <p>
              <strong className="text-white">Email:</strong>{' '}
              <a
                href="mailto:sales@clickmasterssoftwaredevelopmentcompany.co.uk"
                className="break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors"
              >
                sales@clickmasterssoftwaredevelopmentcompany.co.uk
              </a>
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-heading text-base md:text-lg font-semibold text-white shadow-lg transition hover:brightness-110"
          >
            Arrange a paid discovery call
            <ChevronRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
