// components/landing/sub-services/PerformanceTestingPage.jsx
// Dedicated content for /testing-and-qa/performance-testing
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each service page linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const PERFORMANCE_TESTING_SLUG = 'performance-testing';
export const PERFORMANCE_TESTING_META_TITLE = 'Performance Testing Services UK | Clickmasters';
export const PERFORMANCE_TESTING_META_DESCRIPTION =
  'Clickmasters provides performance testing services for UK businesses, including load, stress, spike, API and database performance testing.';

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
    question: 'What are performance testing services?',
    answer:
      'Performance testing services assess how software behaves under different workloads. They help identify slow response times, capacity limits, resource bottlenecks and stability issues across applications, websites, APIs and databases.',
  },
  {
    question: 'What is the difference between performance testing and load testing?',
    answer:
      'Performance testing is the broader practice of assessing speed, stability, scalability and resource use. Load testing is one type of performance test that measures how a system behaves under expected and increased workloads.',
  },
  {
    question: 'What are the main types of performance testing?',
    answer:
      'Common types include load, stress, spike, soak and endurance testing. Each examines a different aspect of system behaviour, from normal demand to sustained usage and sudden traffic increases.',
  },
  {
    question: 'Which performance testing metrics should businesses monitor?',
    answer:
      'Common metrics include response time, latency, throughput, concurrent users, error rate, CPU and memory usage, and database performance. Percentiles such as P95 and P99 also help show how slower requests affect users.',
  },
  {
    question: 'How do you create realistic load-testing scenarios?',
    answer:
      'We consider real user journeys, expected traffic, transaction patterns, concurrent sessions, arrival rates and think time between actions. The scenarios should reflect how people use the application rather than repeatedly sending identical requests to one endpoint.',
  },
  {
    question: 'How do you select suitable tools for software performance testing?',
    answer:
      'We select suitable tools based on the application architecture, testing objectives, workload requirements and reporting needs. The chosen approach should support realistic test scenarios and provide useful information about application performance.',
  },
  {
    question: 'How long does performance testing take?',
    answer:
      'The time required depends on application complexity, test coverage, environment readiness, test data and the number of scenarios. A focused API assessment may require less work than testing a distributed platform under several workload conditions. We confirm the scope and expected delivery schedule during discovery.',
  },
  {
    question: 'How much do performance testing services cost?',
    answer:
      'Costs depend on the system being tested, test types, workload complexity, monitoring requirements and reporting scope. A focused performance assessment will differ from a wider programme covering APIs, databases, frontend performance and regression testing. We discuss requirements before providing a project estimate. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
];

export const performanceTestingFaqSchemaItems = faqs;

// Each service: intro paragraphs, bullets, closing paragraph.
const services = [
  {
    title: 'Load Testing',
    intro: [
      'Load testing measures how an application performs under expected and increased user demand. It helps businesses understand whether their systems can support normal activity and anticipated traffic peaks.',
      'Our load testing services include:',
    ],
    items: [
      'Simulating concurrent users and realistic user journeys.',
      'Measuring response times, throughput and failed requests.',
      'Testing APIs, websites, applications and key transactions.',
      'Monitoring CPU, memory, network and database activity.',
      'Identifying performance degradation as demand increases.',
    ],
    outro: [
      'This helps you assess whether your application can handle expected usage without unacceptable delays or errors.',
    ],
  },
  {
    title: 'Stress and Spike Testing',
    intro: [
      'Stress testing examines how a system behaves beyond its expected operating capacity. Spike testing checks how it responds to sudden increases or decreases in demand.',
      'We assess:',
    ],
    items: [
      'System behaviour as user numbers and request rates increase.',
      'The point at which response times or error rates become unacceptable.',
      'How applications behave when resources become constrained.',
      'Recovery after traffic levels return to normal.',
      'Whether bottlenecks affect the wider application or connected services.',
    ],
    outro: ['These tests help reveal capacity limits and weaknesses that may not appear during normal usage.'],
  },
  {
    title: 'Soak and Endurance Testing',
    intro: [
      'Some performance problems develop only after an application has been running under sustained demand. Soak testing, also known as endurance testing, helps identify these issues.',
      'We can examine:',
    ],
    items: [
      'Application behaviour over extended test periods.',
      'Memory growth and possible memory leaks.',
      'Database connections and connection pool usage.',
      'Thread pool exhaustion and resource contention.',
      'Changes in response times, throughput and error rates.',
    ],
    outro: [
      'This is useful for SaaS platforms, enterprise applications and services that need to operate reliably over long periods.',
    ],
  },
  {
    title: 'API Performance Testing',
    intro: [
      'Slow APIs can affect websites, mobile applications, integrations and other connected services. API performance testing helps identify delays and capacity limitations at the service level.',
      'Our assessments can include:',
    ],
    items: [
      'Measuring API response times and request throughput.',
      'Testing concurrent API requests.',
      'Reviewing error rates and response consistency.',
      'Examining database queries and external API dependencies.',
      'Assessing authentication and data-processing operations under load.',
    ],
    outro: [
      'We use the findings to help identify whether delays originate in the API, database, infrastructure or connected services.',
    ],
  },
  {
    title: 'Database Performance Testing and Profiling',
    intro: [
      'Database performance can become a major bottleneck as data volumes and application activity increase. We examine database behaviour to help locate inefficient operations and resource constraints.',
      'Activities may include:',
    ],
    items: [
      'Profiling slow database queries.',
      'Reviewing query execution and indexing.',
      'Identifying inefficient query patterns, including N+1 queries.',
      'Examining connection pool usage and database resource consumption.',
      'Assessing how database performance changes under concurrent demand.',
    ],
    outro: ['The results help developers prioritise query, indexing and database configuration improvements.'],
  },
  {
    title: 'Website and Frontend Performance Testing',
    intro: [
      'A website can have fast backend responses but still feel slow because of browser rendering, JavaScript execution or large page resources. We assess the experience from both technical and user perspectives.',
      'Our work may include:',
    ],
    items: [
      'Reviewing page load behaviour and network activity.',
      'Assessing JavaScript execution and main-thread blocking.',
      'Identifying render-blocking resources and inefficient assets.',
      'Reviewing Core Web Vitals, including LCP, INP and CLS.',
      'Using browser profiling to investigate frontend bottlenecks.',
    ],
    outro: ['Where relevant, we use suitable tools to help explain how frontend performance affects visitors.'],
  },
  {
    title: 'Performance Benchmarking and Regression Testing',
    intro: [
      'Benchmarking establishes a performance baseline that can be used to compare future results. Regression testing checks whether new code, releases or configuration changes have made an application slower.',
      'We can:',
    ],
    items: [
      'Establish baseline response times and throughput.',
      'Compare performance across builds and releases.',
      'Track changes in P50, P90, P95 and P99 response times.',
      'Identify increases in errors or resource consumption.',
      'Help define performance budgets and CI/CD quality gates.',
    ],
    outro: ['This gives development teams a repeatable way to monitor performance as software changes.'],
  },
];

const reasons = [
  {
    title: 'Testing Based on Your Business Requirements',
    text: 'Performance targets should reflect how your application is used. We consider expected traffic, critical user journeys, transaction volumes and business priorities when planning tests.',
  },
  {
    title: 'Clear, Actionable Findings',
    text: 'A test result is useful only when your team understands what it means. We explain the findings, highlight the most important bottlenecks and provide practical recommendations for improvement.',
  },
  {
    title: 'A Wider View of Application Performance',
    text: 'Performance issues do not always originate in application code. We consider the interaction between frontend components, APIs, databases, infrastructure and external dependencies when assessing system behaviour.',
  },
  {
    title: 'Testing That Supports Development',
    text: 'Performance testing can be included in release planning and ongoing development. Where appropriate, we help define repeatable checks and thresholds that can support CI/CD workflows and identify regressions earlier.',
  },
  {
    title: 'Experience Across Different Software Projects',
    text: 'Our experience across 12+ industries helps us understand that performance requirements vary between platforms. A customer-facing website, SaaS product and transaction-heavy enterprise system each need an appropriate testing approach.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We discuss your application, performance concerns, architecture and business objectives. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Performance Planning',
    text: 'We identify critical user journeys, expected traffic, concurrent users, workload patterns and performance acceptance criteria. We also agree on the test scope, environment and relevant risks.',
  },
  {
    title: '3. Test Design and Environment Preparation',
    text: 'We select suitable testing tools, prepare test data and develop workload scenarios. Where possible, we use a production-like environment and review any differences that could affect the results.',
  },
  {
    title: '4. Test Execution and Monitoring',
    text: 'We run the agreed load, stress, spike, soak or other performance tests. During execution, we monitor response times, throughput, errors and available application, database and infrastructure metrics.',
  },
  {
    title: '5. Analysis and Reporting',
    text: 'We review the results to identify bottlenecks, capacity limits and performance patterns. You receive a clear explanation of the findings, supporting metrics and prioritised recommendations.',
  },
  {
    title: '6. Optimisation and Retesting',
    text: 'Your development team can use the findings to make improvements. We can then repeat relevant tests to compare results against the original baseline and assess whether the changes have addressed the identified issues.',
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

export default function PerformanceTestingPage() {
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
              Performance Testing Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Slow applications, unreliable APIs and unexpected system failures can affect customer trust and business
              operations. Clickmasters provides performance testing services to help UK businesses understand how their
              software behaves under real-world conditions, identify performance bottlenecks and prepare applications
              for changing demand.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We assess response times, throughput, concurrent users, resource usage and system stability across
              websites, applications, APIs and databases. Our testing helps you understand where performance problems
              occur, what causes them and which improvements should be prioritised.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are preparing for a new launch, handling growing traffic or investigating slow response
              times, we can help you make informed decisions about application performance.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Discuss your performance testing requirements:
            </p>
            <div className="mt-3 flex flex-col gap-2 font-body text-lg text-white sm:flex-row sm:gap-8">
              <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                {EMAIL}
              </a>
              <a href={PHONE_HREF} className={heroLinkClass}>
                {PHONE}
              </a>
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
              We understand how application architecture, databases, APIs, infrastructure and frontend components affect
              software performance. This allows us to assess performance issues in the context of how your system is
              built and used.
            </P>
            <P>
              Our approach focuses on clear test objectives, realistic workloads, measurable findings and practical
              recommendations. You receive information that helps your team understand system limitations and decide what
              to improve before performance issues affect users.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Performance Testing Services</H2>
          <P className="max-w-5xl">
            Our software performance testing services cover the main areas that influence application speed, stability
            and scalability. We can assess an existing system, test a new release or help establish performance
            baselines for future development.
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
          <P className="max-w-5xl">
            For related quality assurance support, explore our{' '}
            <Link href="/testing-and-qa/qa-software-testing" className={linkClass}>
              QA software testing services
            </Link>{' '}
            and{' '}
            <Link href="/testing-and-qa/automated-testing" className={linkClass}>
              automation testing services
            </Link>
            . You can also view our{' '}
            <Link href="/testing-and-qa" className={linkClass}>
              testing and QA services
            </Link>
            .
          </P>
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
          <H2>Our Performance Testing Process</H2>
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
            Discuss Your Performance Testing Requirements
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            If your application is experiencing slow response times, struggling with increased traffic or needs
            performance testing before release, contact Clickmasters to discuss your requirements.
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
    </main>
  );
}
