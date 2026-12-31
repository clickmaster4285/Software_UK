// app/(landing)/blog/custom-software-development-timeline-uk/page.js
// Static blog post: "Custom Software Development Timelines in the UK: What Business Leaders Can Expect".
// Takes precedence over the dynamic /blog/[id] route for this slug.
// trailingSlash is false in next.config.mjs, so the trailing-slash URL
// 308-redirects here; canonical and og:url point at the URL that answers 200.
// The JSON-LD below is kept exactly as supplied, with datePublished and
// dateModified added to the BlogPosting (actual publish date).
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { FaqSection } from '@/components/landing/main-service/FaqSection';

// Same content width as the service pages (e.g. /software-development).
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
const POST_URL = `${SITE}/blog/custom-software-development-timeline-uk`;
const TITLE = 'Custom Software Development Timelines in the UK: What Business Leaders Can Expect';
const META_TITLE = 'Custom Software Development Timeline in the UK | Clickmasters';
const DESCRIPTION =
  'Explore typical UK custom software development timelines, from focused business tools to enterprise platforms, and the factors that affect delivery.';
const PUBLISHED = '2026-12-17';

export const metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  keywords: [
    'custom software development timeline UK',
    'custom software development time',
    'custom software development UK',
    'software development project timeline',
    'MVP development timeline UK',
    'enterprise software development timeline',
    'custom business application development',
    'custom application development UK',
  ],
  alternates: { canonical: POST_URL },
  openGraph: {
    type: 'article',
    title: META_TITLE,
    description: DESCRIPTION,
    url: POST_URL,
    publishedTime: PUBLISHED,
  },
};

// JSON-LD schema, exactly as supplied (plus datePublished / dateModified).
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/custom-software-development-timeline-uk#article',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/custom-software-development-timeline-uk',
      },
      headline: 'Custom Software Development Timelines in the UK: What Business Leaders Can Expect',
      description:
        'Explore typical UK custom software development timelines, from focused business tools to enterprise platforms, and the factors that affect delivery.',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/custom-software-development-timeline-uk',
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-GB',
      author: {
        '@type': 'Organization',
        name: 'Clickmasters Software Development Company',
        url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Clickmasters Software Development Company',
        url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
      },
      articleSection: 'Software Development',
      keywords: [
        'custom software development timeline UK',
        'custom software development time',
        'custom software development UK',
        'software development project timeline',
        'MVP development timeline UK',
        'enterprise software development timeline',
        'custom business application development',
        'custom application development UK',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'Custom Software Development',
        },
        {
          '@type': 'Thing',
          name: 'Software Development Timelines',
        },
        {
          '@type': 'Thing',
          name: 'UK Software Development',
        },
      ],
      hasPart: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/custom-software-development-timeline-uk#faq',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/custom-software-development-timeline-uk#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How long does custom software development take in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Custom software development can take around 6–12 weeks for a focused internal application, 3–6 months for a broader business application, and 6–12 months or longer for complex enterprise platforms. The actual timeline depends on functionality, integrations, testing and project requirements.',
          },
        },
        {
          '@type': 'Question',
          name: 'What factors affect custom software development timelines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Project scope, application complexity, third-party integrations, data migration, security requirements and stakeholder approvals all influence delivery time. Changes to agreed requirements during development can also extend the schedule.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does custom software development take longer than off-the-shelf software implementation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Custom software generally requires more initial development because it is designed around specific business requirements. Off-the-shelf solutions may be deployed more quickly, but additional configuration and integration can still take time.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can custom software be delivered in stages?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. A project can be divided into planned releases, with essential functionality introduced first and additional features delivered later. Each release still requires appropriate testing and approval before operational use.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does it take to build an MVP in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A relatively focused minimum viable product (MVP) may take approximately 8–16 weeks. Its delivery period depends on the core functionality, design requirements, integrations and testing needed before the initial release.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does the number of integrations increase development time?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Connecting software with CRMs, accounting platforms, payment providers, inventory systems and external APIs introduces additional development and testing requirements. The condition and documentation of existing systems can also affect the schedule.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is testing included in the software development timeline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Testing should be included in the overall project schedule. It covers functionality, integration, security, performance and user acceptance, helping establish whether the application is ready for its intended business environment.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can an enterprise software project take more than 12 months?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Large enterprise platforms may require more than 12 months, particularly when they involve multiple departments, complex integrations, substantial data migration, regulatory requirements and extensive operational testing.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does custom software development cost depend on the project timeline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Time and cost are closely connected, as longer projects may require additional development, testing and specialist resources. However, total cost also depends on technical complexity, functionality, integrations and the level of ongoing support required.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens if custom software development takes longer than expected?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delays may result from changing requirements, technical dependencies, integration problems or delayed approvals. The project schedule may need to be revised to account for the additional work while maintaining quality, security and agreed functionality.',
          },
        },
      ],
    },
  ],
};

// Visible FAQs, taken from the FAQPage schema above so both match word for
// word. The site's FaqSection numbers each item (01–10) itself.
const faqs = schema['@graph'][1].mainEntity.map((q) => ({
  question: q.name,
  answer: q.acceptedAnswer.text,
}));

const timelines = [
  [
    'Focused internal tool',
    '6–12 weeks',
    'A defined business task, limited user groups and straightforward data',
  ],
  [
    'Minimum viable product (MVP)',
    '8–16 weeks',
    'Core product functionality prepared for an initial market release',
  ],
  [
    'Custom business application',
    '3–6 months',
    'Multiple workflows, user roles, dashboards and selected integrations',
  ],
  [
    'Customer or supplier portal',
    '3–6 months',
    'Secure accounts, records, document exchange and external user access',
  ],
  [
    'Enterprise platform',
    '6–12+ months',
    'Complex permissions, substantial integrations, migration and governance',
  ],
];

const stages = [
  [
    'Discovery and Requirements',
    'This stage establishes the business problem, intended users, essential functions, existing systems and delivery constraints. It commonly takes one to three weeks for a defined project, although complex organisations may need longer to reach agreement across departments.',
    'Clear requirements reduce uncertainty around scope and acceptance criteria. Delayed decisions or competing stakeholder expectations can extend the schedule.',
  ],
  [
    'Solution Architecture and Interface Design',
    'The technical architecture defines the application structure, data model, integrations, hosting requirements and security controls. User experience and interface design establish the journeys and screens through which staff or customers interact with the system.',
    'A focused project may complete this work in two to four weeks. Larger applications may need additional design and validation, particularly where several user groups or operational processes are involved.',
  ],
  [
    'Development and Integration',
    'Development is usually the largest part of the timeline. The team builds the agreed functionality, connects databases and external services, and prepares the application for its intended environment.',
    'A contained application may require four to eight weeks of development. A multi-feature platform can take several months. Integrations with accounting packages, payment providers, CRMs, stock systems or third-party APIs add work because each connection needs configuration, error handling and testing.',
  ],
  [
    'Quality Assurance and Testing',
    'Testing checks whether the software works as intended across its key functions and supported environments. Depending on the project, this includes functional, integration, performance, security and compatibility testing, followed by user acceptance checks.',
    'Testing should take place throughout development. Time for feedback and corrections helps reduce the risk of disruption after release.',
  ],
  [
    'Deployment and Launch',
    'The final stage prepares the application for live use. It may include production configuration, data migration, access permissions, staff preparation, monitoring and a controlled release. A straightforward launch may take one to two weeks; data-heavy or business-critical systems can require a longer transition.',
  ],
];

const factors = [
  'Scope and functionality: More workflows, user roles, reports and permissions increase design, development and testing effort.',
  'Integration requirements: Each external system introduces dependencies, documentation requirements and additional testing.',
  'Data quality and migration: Incomplete, duplicated or inconsistent records can require cleaning and validation before transfer.',
  'Decision-making: Delayed approvals, unavailable stakeholders and changing priorities can interrupt work.',
  'Security and compliance: Personal data, sensitive records and sector-specific obligations may require additional controls, reviews and evidence.',
  'Availability of existing documentation: A well-documented system is generally easier to assess and connect than a legacy application with limited technical information.',
];

const linkClass = 'font-medium text-accent underline underline-offset-4 hover:opacity-80';

function H2({ children }) {
  return (
    <h2 className="font-heading mt-14 first:mt-0 text-2xl md:text-3xl font-bold tracking-tight text-primary">
      {children}
    </h2>
  );
}

function H3({ children }) {
  return <h3 className="font-heading mt-10 text-xl md:text-2xl font-semibold text-primary">{children}</h3>;
}

function P({ children }) {
  return <p className="mt-5 font-body text-lg leading-8 text-slate-600">{children}</p>;
}

function List({ items }) {
  return (
    <ul className="mt-5 list-disc space-y-3 pl-6 font-body text-lg leading-8 text-slate-600 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Table({ head, rows }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full min-w-[720px] border-collapse text-left font-body text-base">
        <thead className="bg-primary text-white">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-4 font-heading font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-slate-200 even:bg-slate-50">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`px-5 py-4 align-top leading-7 ${i === 0 ? 'font-semibold text-primary' : 'text-slate-600'}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CustomSoftwareDevelopmentTimelinePage() {
  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      {/* Hero */}
      <section className="page-hero h-auto! min-h-[45vh] pt-32 pb-16">
        <div className="container max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center justify-center gap-2 text-sm text-white/80"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden>»</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span aria-hidden>»</span>
            <span className="font-medium text-white">{TITLE}</span>
          </nav>
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white">
            Software Development
          </span>
          <h1 className="mt-6">{TITLE}</h1>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/80">
            <span>By Clickmasters</span>
            <span aria-hidden>•</span>
            <Calendar className="h-4 w-4" aria-hidden />
            <time dateTime={PUBLISHED}>17 December 2026</time>
          </p>
        </div>
      </section>

      <article>
        <div className="bg-linear-to-b from-white to-slate-50 py-16 md:py-24">
          <div className={WIDE}>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-lg">
              {/* Intro */}
              <p className="font-body text-xl leading-relaxed text-text-body">
                Custom software is a significant business investment. For owners and senior decision-makers, the
                delivery date affects budgets, operational planning, customer commitments and expected returns. A
                realistic timeline must account for more than coding time.
              </p>
              <P>
                For a UK business, a focused internal application may take around 6–12 weeks, while a broader business
                platform commonly requires 3–6 months. Large systems with multiple integrations, complex data
                requirements or strict compliance needs can take 6–12 months or longer. These are planning ranges, not
                guaranteed delivery dates; the agreed scope and project conditions determine the actual schedule.
              </P>
              <P>
                Clickmasters is a UK software development company working with organisations that need software
                aligned with their operations. Its{' '}
                <Link href="/software-development/custom-software-development" className={linkClass}>
                  custom software development services
                </Link>{' '}
                cover custom applications, MVPs, enterprise platforms, integrations and related development
                requirements.
              </P>

              <H2>Typical Custom Software Development Timelines</H2>
              <P>
                The scale and operational purpose of a system have a direct effect on its delivery period. The
                following ranges provide a broad planning reference for UK businesses.
              </P>
              <Table head={['Software Project', 'Indicative Timeline', 'Typical Scope']} rows={timelines} />
              <P>
                A simple tool is not automatically quick if it relies on unreliable data or an undocumented legacy
                system. A larger application can also be released in stages, putting priority functionality into use
                before every planned feature is complete.
              </P>

              <H2>The Main Stages That Shape the Delivery Schedule</H2>
              <P>
                A custom software project includes several connected stages. Some can overlap, but each contributes to
                the quality and readiness of the final application.
              </P>
              {stages.map(([heading, ...paragraphs]) => (
                <div key={heading}>
                  <H3>{heading}</H3>
                  {paragraphs.map((text) => (
                    <P key={text}>{text}</P>
                  ))}
                </div>
              ))}

              <H2>Factors That Can Extend or Reduce a Project Timeline</H2>
              <P>Several business and technical conditions influence the delivery date:</P>
              <List items={factors} />
              <P>
                Two projects described as a CRM or customer portal can therefore have very different delivery periods.
                The label describes the product category, not the work involved.
              </P>

              <H2>Why a Phased Release Can Matter to Business Operations</H2>
              <P>
                A single launch date is not the only way to measure progress. For some organisations, releasing a
                stable first version with the most important functions can provide operational value earlier than
                waiting for a complete long-term feature list.
              </P>
              <P>
                A phased release may separate essential functionality from later enhancements. For example, a business
                application could initially cover user access, core records and reporting, with additional integrations
                or automation introduced in a later phase. This approach can make progress more visible while giving
                the business an opportunity to assess the application in real working conditions.
              </P>
              <P>
                Phasing does not remove the need for testing, security or planning. Each release needs agreed
                acceptance criteria and a clear view of its operational impact.
              </P>

              <H2>Planning the Investment Alongside the Timeline</H2>
              <P>
                Time and cost are closely connected. A longer project may involve more engineering effort, additional
                specialist input, extended testing or a greater number of integrations. However, duration alone does
                not determine value. The commercial assessment should consider the operational problem being
                addressed, the expected benefits, ownership arrangements and ongoing support requirements.
              </P>
              <P>
                Clickmasters publishes starting prices of £8,000 for MVP development, £25,000 for custom application
                development and £60,000 for enterprise platform development. These are starting points rather than
                quotations for every project. The final cost and delivery schedule depend on the agreed scope,
                technical requirements and delivery conditions.
              </P>
              <P>
                For business leaders, the useful comparison is between the total investment and the expected business
                impact, including reduced manual work, improved service delivery, better information flow or support
                for future growth.
              </P>

              <H2>A Realistic Delivery Expectation</H2>
              <P>
                For many UK businesses, a focused custom application can be planned in weeks, while a substantial
                operational platform is more likely to require several months. Enterprise-scale systems may extend
                beyond a year where integrations, migration, security and organisational approvals are significant.
              </P>
              <P>
                The most dependable estimate is one based on documented requirements, an agreed first release, known
                dependencies and time allocated for testing and launch. A supplier should be able to explain the
                assumptions behind its estimate and identify the conditions that could change it.
              </P>
              <P>
                Custom software is not simply a development task; it is an operational investment. A realistic
                delivery schedule gives decision-makers a clearer basis for budgeting, internal planning and evaluating
                the long-term value of the finished system.
              </P>
            </div>
          </div>
        </div>

        {/* FAQs — the site's standard FAQ section, as on /software-development */}
        <FaqSection faqs={faqs} title="Frequently Asked Questions" subtitle={null} showActions={false} />
      </article>
    </main>
  );
}
