// components/landing/sub-services/QaSoftwareTestingPage.jsx
// Dedicated content for /testing-and-qa/qa-software-testing
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each destination linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const QA_SOFTWARE_TESTING_SLUG = 'qa-software-testing';
export const QA_SOFTWARE_TESTING_META_TITLE = 'QA Software Testing Services UK | Clickmasters';
export const QA_SOFTWARE_TESTING_META_DESCRIPTION =
  'Clickmasters provides QA software testing services for UK businesses, including manual testing, automation, API testing, performance testing and mobile QA.';

const PARENT = 'https://clickmasterssoftwaredevelopmentcompany.co.uk/testing-and-qa';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass =
  'break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
const qaFaqs = [
  {
    number: '1.',
    question: 'What are QA software testing services?',
    answer:
      'QA software testing services assess whether an application works as expected and meets agreed quality requirements. They can include manual testing, automation, functional and regression testing, API validation, performance testing and other checks based on the application.',
  },
  {
    number: '2.',
    question: 'What is the difference between manual and automated testing?',
    answer:
      'Manual testing involves a person checking application behaviour and exploring different scenarios. Automated testing uses scripts and tools to run repeatable checks. Both are useful, and the right approach depends on the application and testing objectives.',
  },
  {
    number: '3.',
    question: 'Can you test an existing software application?',
    answer:
      "Yes. Testing can be performed on existing applications as well as software under development. The scope depends on the application's functionality, available documentation, access, integrations and areas that need to be assessed.",
  },
  {
    number: '4.',
    question: 'How do you decide which tests should be automated?',
    answer:
      'We consider how often a test needs to run, how stable the feature is, its business importance and the effort required to maintain automation. Repeatable regression and smoke tests are often suitable, while exploratory scenarios may be better handled manually.',
  },
  {
    number: '5.',
    question: 'Can QA testing be integrated into an existing CI/CD pipeline?',
    answer:
      'Yes, where the existing pipeline and technical environment support it. Suitable automated checks can be configured to run during development and deployment stages, helping teams identify issues earlier.',
  },
  {
    number: '6.',
    question: 'How much do QA software testing services cost in the UK?',
    answer:
      'Costs depend on application complexity, testing coverage, integrations, environments, automation requirements and project scope. We discuss these requirements before providing a suitable proposal. Discovery is paid, and its fee is adjusted against the project cost if you proceed.',
  },
  {
    number: '7.',
    question: 'How long does software testing take?',
    answer:
      'The duration depends on the size of the application, number of features, testing methods, available environments and number of issues requiring investigation or retesting. A testing plan can provide a more realistic estimate once the scope is understood.',
  },
  {
    number: '8.',
    question: 'What information do you provide after testing?',
    answer:
      'The agreed deliverables can include test results, defect reports, reproduction steps, test execution evidence, retesting outcomes and a summary of outstanding issues. The reporting scope is established before testing begins.',
  },
];

export const qaSoftwareTestingFaqSchemaItems = qaFaqs.map(({ question, answer }) => ({ question, answer }));

// Each service: intro paragraphs, bullets, closing paragraphs, optional link line.
const services = [
  {
    title: 'Manual and Exploratory Software Testing',
    intro: [
      'Manual testing helps identify problems that automated scripts may not detect, particularly when applications involve complex workflows or different user interactions. Our approach focuses on checking actual application behaviour against expected results.',
      'Testing activities can include:',
    ],
    items: [
      'Functional testing of features and business workflows.',
      'Exploratory testing to investigate unexpected behaviour.',
      'Usability checks across important user journeys.',
      'Positive and negative testing, including invalid inputs and error handling.',
      'Boundary conditions and less common usage scenarios.',
      'Recording defects with reproduction steps and supporting evidence.',
    ],
    outro: ['This helps your team understand how the application behaves beyond its expected or most common usage.'],
  },
  {
    title: 'Automated Software Testing',
    intro: [
      'Automated testing is useful for repeatable checks that need to run regularly as software changes. We develop automated tests for suitable application workflows to support regression testing and more consistent test execution.',
      'Depending on the application, automation can include:',
    ],
    items: [
      'Browser and user-interface testing.',
      'Automated regression and smoke tests.',
      'Repeatable functional test scenarios.',
      'Test scripts using Playwright, Selenium or Cypress.',
      'Test execution within suitable CI/CD workflows.',
    ],
    outro: [
      'We consider test stability and maintenance when selecting scenarios for automation. Not every test needs to be automated; manual testing remains useful for exploratory work and scenarios that require human judgement.',
    ],
    link: {
      before: 'For further details, explore our ',
      label: 'automated testing services',
      href: `${PARENT}/automated-testing`,
    },
  },
  {
    title: 'Functional and Regression Testing',
    intro: [
      'Functional testing checks whether software features behave according to the agreed requirements. Regression testing checks whether new changes have affected functionality that previously worked.',
      'Our testing can cover:',
    ],
    items: [
      'Feature behaviour and business rules.',
      'User permissions and access controls.',
      'Form validation and error messages.',
      'Data processing and expected outputs.',
      'Existing functionality after code changes.',
      'Critical workflows across different application areas.',
      'Retesting after developers resolve reported defects.',
      'Checking the application across relevant browsers, browser versions and screen sizes.',
    ],
    outro: ['This helps teams identify unintended changes before they affect users or business operations.'],
  },
  {
    title: 'API and Integration Testing',
    intro: [
      'Applications often depend on APIs, databases and external services. A feature may work correctly on its own but fail when it exchanges information with another system.',
      'Our API and integration testing checks how these components communicate and handle different conditions.',
      'Testing activities can include:',
    ],
    items: [
      'REST API request and response validation.',
      'Authentication and authorisation checks.',
      'Data formats, schemas and response codes.',
      'Invalid requests and error handling.',
      'Integration workflows between connected systems.',
      'API contract and compatibility checks where applicable.',
    ],
    outro: [
      'This helps identify integration problems that may affect data accuracy, application behaviour or connected business processes.',
    ],
  },
  {
    title: 'Performance and Load Testing',
    intro: [
      'Performance testing assesses how an application responds under defined workloads. It helps identify slow response times, capacity limits and bottlenecks that may affect users.',
      'Depending on your requirements, testing can include:',
    ],
    items: [
      'Load testing under expected usage conditions.',
      'Stress testing beyond normal capacity.',
      'Spike testing for sudden increases in activity.',
      'Soak testing over longer periods.',
      'Response-time and throughput analysis.',
      'P50, P95 and P99 response-time measurements.',
    ],
    outro: ['The findings help your team understand performance limitations and decide which areas need improvement.'],
    link: {
      before: 'For more information, see our ',
      label: 'performance testing services',
      href: `${PARENT}/performance-testing`,
    },
  },
  {
    title: 'Mobile Application Testing',
    intro: [
      'Mobile QA checks how applications behave across relevant devices, operating systems and usage conditions. It helps identify problems that may not appear during desktop or simulator-only testing.',
      'Testing can cover:',
    ],
    items: [
      'iOS and Android application functionality.',
      'Device and operating system compatibility.',
      'Screen sizes and interface behaviour.',
      'Network interruptions and offline scenarios.',
      'Mobile navigation and user interactions.',
      'Performance and application stability.',
    ],
    outro: ['The device coverage and testing conditions are agreed according to your application and target users.'],
  },
  {
    title: 'CI/CD Testing Integration',
    intro: [
      'Testing within a CI/CD pipeline helps teams check changes more consistently during development. Suitable automated tests can run at different stages of the delivery process.',
      'Integration activities can include:',
    ],
    items: [
      'Selecting tests for appropriate pipeline stages.',
      'Configuring automated test execution.',
      'Running smoke and regression checks.',
      'Reviewing test failures and execution reports.',
      'Supporting quality gates based on agreed requirements.',
      'Helping teams identify failures before deployment.',
    ],
    outro: [
      'The aim is to make testing part of the development workflow rather than leaving all validation until the end of a project.',
    ],
  },
];

const reasons = [
  {
    title: 'Testing That Reflects Your Requirements',
    text: 'Testing should reflect how your software is expected to work. We consider business workflows, acceptance criteria, integrations and important user interactions when assessing what needs to be tested.',
  },
  {
    title: 'A Practical Balance of Manual and Automated QA',
    text: 'Automation is useful for repeatable checks, while manual and exploratory testing help investigate behaviour that requires human judgement. Selecting the right balance helps avoid unnecessary automation and difficult-to-maintain test suites.',
  },
  {
    title: 'Clear Defect Reporting',
    text: 'A useful bug report should help developers reproduce and understand a problem. Testing findings can include reproduction steps, expected and actual results, environment details, severity and supporting evidence.',
  },
  {
    title: 'Software Engineering Understanding',
    text: 'Our experience in software development helps us consider application structure, APIs, integrations and technical dependencies during testing. This supports more informed discussions between QA and development teams.',
  },
  {
    title: 'Testing for New and Existing Applications',
    text: "QA can support software before its first release or help teams assess applications that are already in use. Testing requirements are based on the application's current state, planned changes and business priorities.",
  },
  {
    title: 'Clear Communication and Project Scope',
    text: 'We discuss the testing objectives, application requirements and expected outputs before work begins. This helps establish what will be tested, which environments are involved and what the final reporting should cover.',
  },
];

const processSteps = [
  {
    title: '1. Requirements and Discovery',
    text: 'We discuss your application, business objectives, technical environment and testing concerns. This helps identify the required testing scope, priorities and expected outcomes. Discovery is paid; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Application and Risk Assessment',
    text: 'We review the relevant application functionality, user journeys, integrations and existing testing arrangements. This helps identify areas that need attention and prioritise testing based on their potential impact.',
  },
  {
    title: '3. Test Strategy and Planning',
    text: 'We define the testing approach, coverage requirements, test scenarios and suitable tools. The plan identifies which checks should be manual, automated or supported by specialist testing methods.',
  },
  {
    title: '4. Test Environment and Preparation',
    text: 'We prepare the agreed testing environment, test data and access requirements. Where automation is included, we also establish the relevant framework and execution arrangements.',
  },
  {
    title: '5. Test Execution',
    text: 'We perform the agreed functional, exploratory, regression, API, performance or mobile tests. Results are recorded so that issues can be reviewed and investigated.',
  },
  {
    title: '6. Defect Reporting and Retesting',
    text: 'We document identified defects and share the findings with your development team. Once fixes are available, relevant tests are repeated to check whether the reported issues have been resolved.',
  },
  {
    title: '7. Final Reporting and Handover',
    text: 'We provide the agreed testing results, defect information and relevant documentation. This gives your team a clearer view of completed coverage, outstanding issues and the findings to consider before release.',
  },
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

function H2({ children }) {
  return (
    <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
  );
}

function P({ children, className = '' }) {
  return <p className={`mt-5 font-body text-lg leading-8 text-slate-600 ${className}`}>{children}</p>;
}

function Paragraphs({ blocks = [] }) {
  return blocks.map((text) => (
    <p key={text} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
      {text}
    </p>
  ));
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function QaSoftwareTestingPage() {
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
              QA Software Testing Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Software defects can affect customer trust, disrupt business operations and delay product releases.
              Without a clear testing process, problems may reach production before your team has a chance to identify
              them.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides QA software testing services for UK businesses that need to improve application
              quality and release software with greater confidence. We combine manual testing, test automation and
              technical validation to identify defects, check important user journeys and assess how applications
              perform.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are developing new software or maintaining an existing application, our software QA testing
              services can support your development process. We work across functional testing, regression testing, API
              and integration testing, performance testing and mobile QA.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Discuss your software testing requirements with Clickmasters.
            </p>
            <div className="mt-4 flex flex-col items-start gap-3 font-body text-lg text-white sm:flex-row sm:flex-wrap sm:gap-x-8">
              <p>
                Email:{' '}
                <a href="mailto:sales@clickmasterssoftwaredevelopmentcompany.co.uk" className={heroLinkClass}>
                  sales@clickmasterssoftwaredevelopmentcompany.co.uk
                </a>
              </p>
              <p>
                Phone:{' '}
                <a href="tel:+447988576086" className={heroLinkClass}>
                  +44 7988 576086
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a software development company with 10+ years of experience, 200+ projects delivered, 50+
              clients served and experience across 12+ industries.
            </P>
            <P>
              Our software engineering experience helps us understand how applications are developed, integrated and
              maintained. This allows us to approach QA with an understanding of both the software and the business
              processes it supports.
            </P>
            <P>
              We help businesses identify testing requirements, assess application behaviour and choose suitable manual
              and automated testing methods. Our focus is on practical testing, clear defect reporting and useful
              feedback that supports better development decisions.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our QA Software Testing Services</H2>
          <P className="max-w-5xl">
            Our QA software testing services cover the main areas that affect application functionality, reliability and
            user experience. We select testing methods based on your software, requirements, technical environment and
            release priorities.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Paragraphs blocks={s.intro} />
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Paragraphs blocks={s.outro} />
                {s.link && (
                  <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                    {s.link.before}
                    <Link href={s.link.href} className={linkClass}>
                      {s.link.label}
                    </Link>
                  </p>
                )}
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
          <p className="mt-10 font-heading text-xl font-semibold text-primary">You own the software we build for you.</p>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our QA Software Testing Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <p className="mt-4 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">{step.text}</p>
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
            {qaFaqs.map((f, i) => (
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
                  <Paragraphs blocks={[f.answer]} />
                </div>
              </details>
            ))}
          </div>
          <P className="max-w-5xl">
            For a wider overview, explore our{' '}
            <Link href={PARENT} className={linkClass}>
              testing and QA services
            </Link>
            .
          </P>
        </div>
      </section>
    </main>
  );
}
