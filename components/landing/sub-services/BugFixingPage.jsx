// components/landing/sub-services/BugFixingPage.jsx
// Dedicated content for /testing-and-qa/bug-fixing
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each service page linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const BUG_FIXING_SLUG = 'bug-fixing';
export const BUG_FIXING_META_TITLE = 'Bug Fixing Services UK | Clickmasters';
export const BUG_FIXING_META_DESCRIPTION =
  'Clickmasters provides bug fixing services for UK businesses, resolving website errors, application bugs, API failures, database issues and software defects.';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass =
  'break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs, numbered 1-8 on the page. Each answer is a list of paragraphs.
const faqs = [
  {
    question: 'What do software bug fixing services include?',
    answer: [
      'Software bug fixing services involve investigating, diagnosing and correcting defects in existing software. Depending on the issue, the work may include website errors, application crashes, API failures, database problems, incorrect functionality and production defects. Relevant testing is carried out after the correction.',
    ],
  },
  {
    question: 'Can you fix software developed by another company?',
    answer: [
      'Yes, we can assess software developed by another company. We first need to understand the technology, codebase, access arrangements and reported problem. After reviewing the available information, we can advise whether the defect can be addressed and what work may be required.',
    ],
  },
  {
    question: 'What types of application bugs can you fix?',
    answer: [
      'Depending on the system and the findings of the investigation, we can work on application crashes, login problems, incorrect calculations, frontend errors, backend exceptions, API failures, database issues, integration problems and intermittent defects.',
    ],
  },
  {
    question: 'How do you identify the root cause of a software bug?',
    answer: [
      'We start by understanding and reproducing the reported behaviour. We then examine relevant code, error messages, logs, requests and database activity to trace where the problem originates. The investigation helps determine an appropriate correction instead of relying on a surface-level workaround.',
    ],
  },
  {
    question: 'Do you test software after fixing a bug?',
    answer: [
      'Yes. We retest the affected functionality to check whether the original problem has been resolved. We also carry out relevant regression checks to look for unintended effects on related features. The scope of testing depends on the application and the agreed repair.',
    ],
  },
  {
    question: 'How long does it take to fix a software bug?',
    answer: [
      'The time depends on the cause, complexity and scope of the issue. A clearly reproducible frontend defect may need less investigation than an intermittent production error involving several systems. We assess the problem before providing an estimated delivery timeframe.',
    ],
  },
  {
    question: 'How much do bug fixing services cost?',
    answer: [
      'The cost depends on the time needed to investigate the issue, the complexity of the codebase, the affected components and the work required to verify the correction. We review the available information and discuss the scope before agreeing the work.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    question: 'What is the difference between bug fixing and software maintenance?',
    answer: [
      'Bug fixing focuses on correcting an existing defect that causes software to behave incorrectly. Software maintenance is broader and may include updates, dependency management, monitoring, security improvements and ongoing technical support. A maintenance arrangement may include bug fixes, but the two services are not the same.',
    ],
  },
];

// The FAQPage schema uses the same questions and answers without the list number.
export const bugFixingFaqSchemaItems = faqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service: intro paragraphs, then bullets.
const services = [
  {
    title: 'Website Bug Fixing',
    intro: [
      'Website errors can prevent visitors from completing important actions, finding information or contacting your business. We investigate website problems and repair the affected functionality.',
      'Our website bug fixing work can include:',
    ],
    items: [
      'Broken forms, buttons, links and navigation.',
      'JavaScript errors and frontend display problems.',
      'Mobile layout and browser compatibility issues.',
      'Form validation and submission failures.',
      'Broken website functionality after code or dependency changes.',
      'Errors affecting content, user interactions or connected services.',
    ],
  },
  {
    title: 'Application Bug Fixing',
    intro: [
      'Application bugs can interrupt business workflows, cause unexpected behaviour or prevent users from completing tasks. We investigate the affected features and work to restore their intended behaviour.',
      'Our application bug fixing services can cover:',
    ],
    items: [
      'Application crashes and unexpected errors.',
      'Login, registration and password-reset problems.',
      'Incorrect calculations or business logic.',
      'Failed validation and application state issues.',
      'Errors affecting mobile and web applications.',
      'Problems with existing features after software updates.',
    ],
  },
  {
    title: 'Backend and API Bug Fixing',
    intro: [
      'Backend defects can affect how applications process requests, manage information and communicate with other systems. We trace errors through the relevant application components to identify where the failure occurs.',
      'This work can include:',
    ],
    items: [
      'Server-side errors and application exceptions.',
      'Failed API requests and incorrect responses.',
      'Authentication and authorisation problems.',
      'Broken REST API or third-party integrations.',
      'Webhook delivery and processing errors.',
      'Request handling, error handling and retry issues.',
    ],
  },
  {
    title: 'Database Bug Fixing',
    intro: [
      'Database problems can lead to missing, duplicated or incorrect information. We investigate database-related faults and assess how queries, transactions and application logic affect the reported issue.',
      'Our work can include:',
    ],
    items: [
      'SQL query errors and failed database connections.',
      'Incorrect or duplicate records.',
      'Data validation and integrity problems.',
      'Transaction failures and database deadlocks.',
      'Slow queries affecting application functionality.',
      'Data synchronisation and record-processing errors.',
    ],
  },
  {
    title: 'Complex Software Bug Investigation',
    intro: [
      'Some defects are difficult to reproduce or appear only under specific conditions. These issues need a structured investigation rather than repeated changes based on guesswork.',
      'Depending on the problem, our investigation may cover:',
    ],
    items: [
      'Intermittent errors and inconsistent application behaviour.',
      'Race conditions and concurrent user activity.',
      'Memory leaks and excessive resource use.',
      'Performance regressions following code changes.',
      'Asynchronous processing and background tasks.',
      'Error logs, stack traces and application execution paths.',
    ],
  },
  {
    title: 'Production Bug Fixing',
    intro: [
      'A production defect can affect customers, transactions or essential business operations. We assess the impact of the issue and identify an appropriate corrective approach based on the available evidence and system requirements.',
      'Production bug fixing may involve:',
    ],
    items: [
      'Investigating errors affecting live functionality.',
      'Identifying the affected application component.',
      'Assessing the risks of a proposed code change.',
      'Preparing a focused correction or hotfix where appropriate.',
      'Checking affected functionality after deployment.',
      'Reviewing related behaviour for possible regressions.',
    ],
  },
];

const reasons = [
  {
    title: 'Experience across software projects',
    text: 'Our experience across different software projects helps us understand how application components interact. This supports a more informed investigation when the cause of a defect is not immediately clear.',
  },
  {
    title: 'Focus on the underlying cause',
    text: 'A temporary workaround may hide an error without resolving it. We investigate the conditions behind the reported problem and aim to correct the underlying defect where the available evidence allows.',
  },
  {
    title: 'Work with existing codebases',
    text: 'You do not necessarily need to return to the original developer to address a software problem. We can assess applications built by other teams and determine whether the reported issue can be repaired within the existing system.',
  },
  {
    title: 'Appropriate testing after repairs',
    text: 'A change can affect other parts of an application. We check the corrected functionality and carry out relevant regression tests to identify problems that may have been introduced by the repair.',
  },
  {
    title: 'Clear scope and communication',
    text: 'You should understand what is being investigated and what work is proposed. We discuss the reported issue, explain the findings and agree the repair scope before proceeding with the work.',
  },
  {
    title: 'Solutions based on the actual problem',
    text: 'Not every software issue requires a rebuild or major code change. Where a focused repair is suitable, we aim to address the affected functionality without introducing unnecessary work.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Understand the Problem',
    text: [
      'We discuss the issue, the affected functionality and its impact on your business. Relevant information may include screenshots, error messages, reproduction steps, recent changes and the environment where the problem occurs.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Reproduce and Investigate',
    text: [
      'We attempt to reproduce the defect and examine the relevant application behaviour. Where appropriate, this may involve reviewing source code, application logs, stack traces, database activity and API requests.',
      'Some intermittent problems need additional investigation before their cause can be established.',
    ],
  },
  {
    title: '3. Identify the Root Cause',
    text: [
      'Once we have enough evidence, we assess the underlying cause and the components involved. We explain the findings and recommend a suitable correction, including any relevant dependencies or risks.',
    ],
  },
  {
    title: '4. Agree the Repair Scope',
    text: [
      'We discuss the proposed work, requirements and estimated effort before implementation. If the investigation identifies a wider issue than originally reported, we explain the additional work rather than silently expanding the scope.',
    ],
  },
  {
    title: '5. Implement the Fix',
    text: [
      'We make the agreed changes to the relevant code or configuration. The correction is intended to address the defect while preserving the existing functionality and behaviour of the application.',
    ],
  },
  {
    title: '6. Retest and Check for Regressions',
    text: [
      'We test the affected feature against the reported problem and carry out relevant regression checks. The aim is to confirm that the correction works under the agreed conditions and has not disrupted related functionality.',
    ],
  },
  {
    title: '7. Validate and Deliver',
    text: [
      'We review the completed repair and, where appropriate, validate the change in the target environment. We communicate the outcome and identify any remaining issues or recommended follow-up work.',
    ],
  },
];

const relatedServices = [
  { label: 'QA software testing services', href: '/testing-and-qa/qa-software-testing' },
  { label: 'automation testing services', href: '/testing-and-qa/automated-testing' },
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

function ContactLinks({ className = '' }) {
  return (
    <div className={`flex flex-col gap-2 font-body text-white/85 sm:flex-row sm:gap-8 ${className}`}>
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
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function BugFixingPage() {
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
              Bug Fixing Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              When software stops working as expected, it can disrupt your operations, frustrate customers and delay
              important work. Clickmasters provides bug fixing services for UK businesses that need existing websites,
              applications and software systems investigated and repaired.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We help identify the cause of software errors, correct faulty functionality and test changes to reduce
              the risk of further problems. Whether you are dealing with a broken website feature, application crash,
              failed API integration or difficult production bug, we can assess the issue and recommend a suitable fix.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach focuses on resolving the underlying problem rather than applying temporary workarounds. We
              can also assess software developed by another team, subject to an initial review of the codebase and
              access requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Debugging means finding the cause of an error; bug fixing means applying and verifying the correction.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Need help with a software issue? Contact Clickmasters to discuss the problem and arrange an initial
              assessment.
            </p>
            <ContactLinks className="mt-3 text-lg" />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a software development company with more than 10 years of experience delivering software
              projects for businesses. We have delivered 200+ projects, served 50+ clients and worked across 12+
              industries.
            </P>
            <P>
              Our development experience helps us understand how different parts of an application work together. This
              matters when a visible error is caused by something deeper, such as a database transaction, an API
              response, application logic or an interaction between connected systems.
            </P>
            <P>
              We work with businesses that need technical problems investigated clearly and addressed with a practical
              solution. Our focus is on understanding the existing software, agreeing the repair scope and checking
              that the corrected functionality works as expected.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Bug Fixing Services</H2>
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
          <H2>Our Bug Fixing Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <div className="max-w-4xl">
                  <Paragraphs blocks={step.text} />
                </div>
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
                  <Paragraphs blocks={f.answer} />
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
            Discuss Your Software Bug with Clickmasters
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            If an existing website or application is not working as expected, contact our team to discuss the problem
            and your requirements.
          </p>
          <ContactLinks className="mt-8 items-center sm:justify-center" />
        </div>
      </section>

      {/* Related services */}
      <section className="bg-background py-12 md:py-16">
        <div className={WIDE}>
          <p className="font-heading text-xl font-bold text-primary">Explore our related services:</p>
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
