// components/landing/sub-services/AutomatedTestingPage.jsx
// Dedicated content for /testing-and-qa/automated-testing
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each service page linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const AUTOMATED_TESTING_SLUG = 'automated-testing';
export const AUTOMATED_TESTING_META_TITLE = 'Automation Testing Services UK | Clickmasters';
export const AUTOMATED_TESTING_META_DESCRIPTION =
  'Clickmasters provides automation testing services for UK businesses, including automated UI, API, integration, regression and end-to-end testing.';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass =
  'break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs, numbered 1-8 on the page. The FAQPage schema uses the same
// questions and answers without the list number.
const faqs = [
  {
    question: 'What are automation testing services?',
    answer:
      'Automation testing services involve creating and running software tests with automated scripts and frameworks. They help businesses repeat important checks, verify application behaviour and find defects during development and before releases.',
  },
  {
    question: 'What is the difference between manual and automated testing?',
    answer:
      'Manual testing involves a person checking software and exploring its behaviour. Automated testing uses scripts to run defined checks repeatedly. Automation is useful for suitable repeatable tests, while manual testing remains valuable for exploratory work and scenarios that need human judgement.',
  },
  {
    question: 'Which tests should be automated first?',
    answer:
      "Start with stable, frequently repeated tests that cover important application features or business workflows. Regression checks and critical user journeys are often useful candidates. The right priorities depend on the application's risks and how often its features change.",
  },
  {
    question: 'Which tools do you use for test automation?',
    answer:
      'We can use Playwright, Selenium and Cypress, depending on the application and project requirements. Tool selection considers the existing technology environment, browser requirements, framework needs and long-term maintenance.',
  },
  {
    question: 'Can you improve an existing test automation framework?',
    answer:
      'Yes. An engagement can include reviewing an existing test suite, identifying unreliable or duplicated tests, investigating failures and recommending improvements. The work is agreed after understanding the current framework and its condition.',
  },
  {
    question: 'Can automated tests be integrated into a CI/CD pipeline?',
    answer:
      'Yes. Where required, automated tests can be connected to suitable stages of an existing CI/CD workflow. This allows agreed checks to run during development or before deployment, with results available to the team.',
  },
  {
    question: 'How much do automation testing services cost?',
    answer:
      'The cost depends on the application, testing scope, existing framework, required test coverage, integrations and ongoing support needs. We discuss these requirements before preparing a project proposal. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    question: 'Do you provide ongoing test automation maintenance?',
    answer:
      'Ongoing maintenance can be included in an agreed engagement. It may cover updating tests as the application changes, investigating failures, improving test reliability and extending the suite when new requirements arise. The support scope is agreed before work begins.',
  },
];

export const automatedTestingFaqSchemaItems = faqs;

const stats = [
  '10+ years of software development experience.',
  '200+ projects delivered.',
  '50+ clients served.',
  'Experience across 12+ industries.',
];

// Each service: intro paragraphs, bullets, closing paragraph.
const services = [
  {
    title: 'Test Automation Assessment and Strategy',
    intro: [
      'A useful automation plan starts with understanding what needs to be tested. We review your application and testing requirements to identify suitable areas for automation and practical improvements.',
      'This may include:',
    ],
    items: [
      'Reviewing existing automated tests and test coverage.',
      'Identifying important user journeys and business-critical functions.',
      'Finding repetitive checks that may benefit from automation.',
      'Reviewing test reliability, test data and maintenance concerns.',
      'Identifying gaps, duplication and areas of risk.',
      'Recommending a suitable automation approach and priorities.',
    ],
    outro: [
      'You receive a clearer view of where automation can support your testing process and what should be addressed first.',
    ],
  },
  {
    title: 'Automated Test Framework Development',
    intro: [
      "A well-structured test automation framework gives your team a consistent way to create, run and maintain tests. We develop frameworks around your application's requirements and the tools that suit the project.",
      'Our work can include:',
    ],
    items: [
      'Selecting an appropriate framework and test structure.',
      'Creating reusable test components and shared functions.',
      'Organising test scripts for easier maintenance.',
      'Setting up test data and repeatable test conditions.',
      'Creating clear test execution and failure reports.',
      'Using Playwright, Selenium or Cypress where suitable.',
    ],
    outro: [
      'The framework should make it easier to extend test coverage without creating unnecessary duplication or maintenance work.',
    ],
  },
  {
    title: 'Automated UI and End-to-End Testing',
    intro: [
      "UI and end-to-end tests check how an application behaves from the user's point of view. They can verify important workflows across different parts of a web application.",
      'Our automation can cover:',
    ],
    items: [
      'Login, registration and account workflows.',
      'Forms, navigation and user interactions.',
      'Important business processes and transaction journeys.',
      'Expected results after user actions.',
      'Cross-browser checks across relevant browsers such as Chrome, Firefox, Safari and Edge, where the application needs them.',
      'Complete workflows involving connected application features.',
    ],
    outro: [
      'We focus on meaningful user journeys rather than creating large numbers of tests that provide little practical value.',
    ],
  },
  {
    title: 'API and Integration Test Automation',
    intro: [
      'Applications often depend on APIs and connected services. Automated API and integration tests help check whether these components exchange information and behave as expected.',
      'Depending on the application, testing can include:',
    ],
    items: [
      'API requests and responses.',
      'Expected response data and status results.',
      'Authentication and access-related behaviour.',
      'Input validation and error handling.',
      'Interactions between application components.',
      'Data flow across connected services.',
    ],
    outro: ['These checks can help identify integration problems before they affect wider application workflows.'],
  },
  {
    title: 'Unit and Component Test Automation',
    intro: [
      'Unit and component tests check smaller parts of an application. They help developers identify problems close to the code where changes are made.',
      'Our work can include:',
    ],
    items: [
      'Testing individual functions and application logic.',
      'Checking component behaviour and user interactions.',
      'Verifying expected outputs and error conditions.',
      'Preparing repeatable test conditions.',
      'Reviewing assertions to ensure tests check meaningful results.',
      'Organising tests so they can be updated as the application changes.',
    ],
    outro: [
      'These tests complement broader integration and end-to-end checks. They do not replace testing of complete business workflows.',
    ],
  },
  {
    title: 'Automated Regression Testing',
    intro: [
      'Regression testing checks whether existing functionality still works after software changes. Automating suitable regression tests helps teams repeat important checks during development and before releases.',
      'This can include:',
    ],
    items: [
      'Identifying high-priority existing functionality.',
      'Automating repeatable regression scenarios.',
      'Checking critical user journeys after changes.',
      'Reviewing failed tests and unexpected results.',
      'Updating tests when application behaviour changes.',
      'Organising regression checks around release requirements.',
    ],
    outro: [
      'The focus is on protecting important functionality while keeping the regression suite relevant and manageable.',
    ],
  },
  {
    title: 'CI/CD Test Automation Integration',
    intro: [
      'Automated tests are more useful when they fit into the software delivery process. We can help integrate suitable test suites into existing continuous integration and continuous delivery workflows.',
      'This may include:',
    ],
    items: [
      'Running selected tests during development checks.',
      'Connecting automated tests to build and deployment stages.',
      'Configuring test execution for agreed release workflows.',
      'Making test results and failures visible to developers.',
      'Supporting quality checks before deployment.',
      'Reviewing which tests should run at different pipeline stages.',
    ],
    outro: [
      'The integration approach depends on your existing development tools, pipeline and application environment.',
    ],
  },
  {
    title: 'Existing Test Suite Improvement and Maintenance',
    intro: [
      'An existing automation suite may become unreliable as an application changes. We can review the current setup and identify practical ways to improve its usefulness.',
      'This may involve:',
    ],
    items: [
      'Investigating flaky or repeatedly failing tests.',
      'Reviewing outdated or duplicated scripts.',
      'Improving test structure and maintainability.',
      'Checking test data and execution conditions.',
      'Reviewing assertions and failure reports.',
      'Recommending changes to improve reliability and coverage.',
    ],
    outro: ['The goal is to make existing automation more useful before adding further complexity.'],
  },
];

const reasons = [
  {
    title: 'Software Development Knowledge',
    text: 'Our software development experience helps us consider how application components, user workflows and integrations affect testing requirements. This supports a more practical approach to automation.',
  },
  {
    title: 'Testing Based on Business Priorities',
    text: 'Not every test needs to be automated. We focus on repeatable checks and important workflows where automation can provide useful feedback and reduce repeated manual effort.',
  },
  {
    title: 'Maintainability Matters',
    text: 'Automated tests need to be updated as software changes. We consider framework structure, reusable components, test data and clear reporting to help make future maintenance more manageable.',
  },
  {
    title: 'Tools Selected for the Project',
    text: 'Playwright, Selenium and Cypress can support different automation requirements. We consider your application and existing environment before selecting an appropriate tool rather than recommending technology without a clear reason.',
  },
  {
    title: 'Clear Communication',
    text: 'We explain the agreed scope, testing approach and findings throughout the engagement.',
  },
  {
    title: 'Support for Different Project Stages',
    text: 'Whether you are developing a new application or improving an existing one, we can discuss the testing requirements and agree on a suitable scope.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Requirements and Application Review',
    text: 'We discuss your application, development workflow, current testing approach and main quality concerns. This helps establish the scope and priorities. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Test Planning and Tool Selection',
    text: 'We identify suitable automation candidates, define the required test coverage and select an appropriate framework and tools for the project.',
  },
  {
    title: '3. Framework and Test Development',
    text: 'We build or improve the automation framework and create tests for the agreed application features, components and user journeys.',
  },
  {
    title: '4. Execution and Validation',
    text: 'We run the tests, review failures and check that assertions verify the expected behaviour. We also address issues with test data, preconditions and execution where they affect reliability.',
  },
  {
    title: '5. CI/CD Integration and Reporting',
    text: 'Where included in the agreed scope, we connect automated tests to the existing delivery workflow and configure clear reporting so teams can review results. Reports show passed and failed tests, failure details and what needs attention.',
  },
  {
    title: '6. Review, Handover and Support',
    text: 'We review the completed work with you and provide the agreed documentation and handover. Any ongoing maintenance or support requirements are discussed as part of the engagement.',
  },
];

const relatedServices = [
  { label: 'QA software testing services', href: '/testing-and-qa/qa-software-testing' },
  { label: 'performance testing services', href: '/testing-and-qa/performance-testing' },
  { label: 'testing and QA services', href: '/testing-and-qa' },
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

export default function AutomatedTestingPage() {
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
              Automation Testing Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Unreliable tests, repeated manual checks and late defect discovery can slow software development and make
              releases harder to manage. Clickmasters provides automation testing services to help UK businesses check
              software more consistently, find issues earlier and improve confidence in their releases.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We build automated tests around your application, important user journeys and development process. Whether
              you need a new test suite or want to improve existing automation, we can help you choose what to automate
              and create a practical approach that your team can maintain.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Discuss your automation testing requirements with Clickmasters. Contact{' '}
              <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                {EMAIL}
              </a>{' '}
              or call{' '}
              <a href={PHONE_HREF} className={heroLinkClass}>
                {PHONE}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Automation Testing Services Backed by Software Development Experience</H2>
            <P>
              Clickmasters is a software development company with experience delivering digital products for businesses
              across different industries. Our work covers software engineering, application development and quality
              assurance.
            </P>
            <P>
              We bring this wider development knowledge to test automation. This helps us consider how an application
              works, how its components interact and where testing can provide useful feedback during development.
            </P>
            <P>Our experience includes:</P>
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
            <P>
              We focus on understanding your application and testing requirements before recommending an approach. The
              aim is to deliver automation that supports your software and development team, rather than adding scripts
              that become difficult to manage.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Automated Software Testing Services</H2>
          <P className="max-w-5xl">
            Our automated software testing services cover different parts of an application, from individual components
            to complete user journeys. We select the appropriate tests based on your application, risks and development
            needs.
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters for Test Automation Services?</H2>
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
          <H2>Our Automation Testing Process</H2>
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
            {faqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">
                    {`${i + 1}. ${f.question}`}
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
        </div>
      </section>

      {/* Closing contact section */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Discuss your automation testing requirements
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Tell us about your application, current testing process and the problems you want to address. Clickmasters
            can discuss the requirements and help define a suitable automation testing approach.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Email:</strong>{' '}
              <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                {EMAIL}
              </a>
            </p>
            <p>
              <strong className="text-white">Phone:</strong>{' '}
              <a href={PHONE_HREF} className={heroLinkClass}>
                {PHONE}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-background py-12 md:py-16">
        <div className={WIDE}>
          <p className="font-heading text-xl font-bold text-primary">Related services:</p>
          <ul className="mt-4 flex flex-col gap-3 font-body text-lg sm:flex-row sm:flex-wrap sm:gap-x-8">
            {relatedServices.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className={linkClass}>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
