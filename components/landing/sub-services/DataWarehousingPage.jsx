// components/landing/sub-services/DataWarehousingPage.jsx
// Dedicated content for /data-services/data-warehousing
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const DATA_WAREHOUSING_SLUG = 'data-warehousing';
export const DATA_WAREHOUSING_META_TITLE = 'Data Warehousing Services UK | Clickmasters';
export const DATA_WAREHOUSING_META_DESCRIPTION =
  'Data warehousing services for UK businesses. Snowflake, BigQuery and Redshift implementation, data modelling and migration from Clickmasters.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Rich text: an array of plain strings and { text, href } link segments.
function Rich({ parts, className = linkClass }) {
  if (typeof parts === 'string') return parts;
  return parts.map((part, i) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Link key={i} href={part.href} className={className}>
        {part.text}
      </Link>
    )
  );
}

// Visible FAQs (numbered as supplied). Each answer is a list of paragraphs.
// The FAQPage schema uses the same questions and answers without the list number.
export const dataWarehousingFaqs = [
  {
    number: '1.',
    question: 'What do data warehousing services include?',
    answer: [
      'Data warehousing services can include architecture planning, platform implementation, data integration, ETL/ELT pipelines, data modelling, migration, performance optimisation and ongoing maintenance. The exact scope depends on your existing systems and reporting requirements.',
    ],
  },
  {
    number: '2.',
    question: 'How much do data warehousing services cost in the UK?',
    answer: [
      'The cost depends on the warehouse platform, number of data sources, data volume, integration complexity, modelling requirements and migration work. We first establish the scope through a paid discovery engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '3.',
    question: 'Which data warehouse platform should my business choose?',
    answer: [
      'Snowflake, Google BigQuery and Amazon Redshift each suit different workloads and cloud environments. The right choice depends on your existing infrastructure, data volume, query patterns, team skills, integration needs and budget. We assess these factors before recommending a platform.',
    ],
  },
  {
    number: '4.',
    question: 'Can you connect a data warehouse to our existing business systems?',
    answer: [
      'Yes. A warehouse can integrate with suitable databases, applications, files and APIs. We assess how your systems store and expose data, then design the required ingestion, transformation and validation processes.',
    ],
  },
  {
    number: '5.',
    question: 'What is the difference between a data warehouse, data lake and lakehouse?',
    answer: [
      'A data warehouse stores structured and prepared data for reporting and analysis. A data lake can hold larger volumes of raw data in different formats. A lakehouse combines aspects of both approaches, supporting varied data while providing warehouse-style management and analytics capabilities.',
    ],
  },
  {
    number: '6.',
    question: 'Can you migrate our existing data warehouse?',
    answer: [
      'Yes. We can assess the current environment, plan the target architecture, migrate data and transformation logic, and validate the new platform. Where appropriate, both environments can run in parallel before the final cutover.',
    ],
  },
  {
    number: '7.',
    question: 'How do you maintain data quality and security?',
    answer: [
      'We can implement data validation, reconciliation, access controls, role-based permissions and appropriate monitoring. The design also considers data handling, retention and applicable data protection requirements. Specific controls depend on the platform and the sensitivity of the information.',
    ],
  },
  {
    number: '8.',
    question: 'Do you provide ongoing data warehouse support?',
    answer: [
      'Ongoing support can be agreed according to your requirements. It may include monitoring, query optimisation, pipeline issue resolution, platform maintenance, cost reviews and changes as your data needs develop.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const dataWarehousingFaqSchemaItems = dataWarehousingFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of blocks rendered in order:
// { p } paragraph (rich text allowed) or { list } bullet list.
// List items are plain strings or { label, text } for "Label: text" items.
const services = [
  {
    title: '1. Data Warehouse Architecture and Implementation',
    blocks: [
      {
        p: "A reliable warehouse starts with an architecture that fits the organisation's data, reporting requirements and expected workloads. We design and implement data warehouse environments that bring information together in a structured, accessible form.",
      },
      { p: 'Our implementation work can include:' },
      {
        list: [
          'Reviewing existing systems, data sources and reporting requirements.',
          'Selecting a suitable cloud or existing warehouse platform.',
          'Designing databases, schemas, datasets and storage structures.',
          'Configuring development, testing and production environments.',
          'Setting up access controls and appropriate security policies.',
          'Preparing the environment for reporting and analytical workloads.',
        ],
      },
      {
        p: 'We consider data volume, query patterns, concurrency, integration needs and operating costs before recommending an architecture.',
      },
    ],
  },
  {
    title: '2. Snowflake, BigQuery and Redshift Implementation',
    blocks: [
      {
        p: 'The right platform depends on your cloud environment, workload, technical requirements and cost model. We help businesses implement and configure suitable data warehouse platforms.',
      },
      { p: 'Our platform capabilities include:' },
      {
        list: [
          {
            label: 'Snowflake:',
            text: 'Account and database configuration, virtual warehouse sizing, role-based access control, resource monitoring and data sharing.',
          },
          {
            label: 'Google BigQuery:',
            text: 'Project and dataset organisation, partitioning, clustering, scheduled queries, access management and budget monitoring.',
          },
          {
            label: 'Amazon Redshift:',
            text: 'Warehouse configuration, schema design, workload considerations and integration with AWS data environments.',
          },
        ],
      },
      {
        p: 'We help you compare platform options based on your existing infrastructure and business needs. The objective is to select a suitable solution, not to recommend the same technology for every organisation.',
      },
    ],
  },
  {
    title: '3. Data Modelling and Warehouse Schema Design',
    blocks: [
      {
        p: 'A warehouse needs a clear data model so that different teams can work with consistent information. We design analytical schemas that organise business events, measures and descriptive data for reporting.',
      },
      { p: 'Our data modelling work can include:' },
      {
        list: [
          {
            label: 'Star schema design:',
            text: 'Fact tables store measurable business events, while dimension tables describe details such as customers, products and dates.',
          },
          {
            label: 'Dimension modelling:',
            text: 'Define the grain, relationships, attributes and measures used in reports.',
          },
          {
            label: 'Slowly changing dimensions:',
            text: 'Use approaches such as SCD Type 1 or Type 2 when historical changes need to be handled.',
          },
          {
            label: 'Medallion architecture:',
            text: 'Organise data into Bronze raw, Silver cleaned and Gold business-ready layers where appropriate.',
          },
          {
            label: 'Data transformation models:',
            text: 'Use SQL and suitable transformation tools to prepare consistent datasets.',
          },
        ],
      },
      { p: 'These models help reduce conflicting figures and make business reporting easier to maintain.' },
    ],
  },
  {
    title: '4. Data Integration and ETL/ELT Pipelines',
    blocks: [
      {
        p: 'A data warehouse is only useful when information reaches it reliably. We help connect databases, business applications, files and APIs, then prepare the incoming data for analysis.',
      },
      { p: 'Depending on the source systems and target platform, our work can include:' },
      {
        list: [
          'ETL and ELT pipeline design.',
          'Batch and scheduled data ingestion.',
          'Incremental data loading and change handling.',
          'Data mapping, transformation and validation.',
          'Database and API integrations.',
          'Error handling and pipeline monitoring.',
          'Data reconciliation and duplicate checks.',
        ],
      },
      {
        p: [
          'We use suitable SQL, Python and integration tools according to the project. Where required, we can work with existing SSIS or Informatica processes and assess how they should be maintained or migrated. Our ',
          { text: 'Data Engineering', href: `${SITE}/data-services/data-engineering` },
          ' services also support the development of reliable data pipelines and processing workflows.',
        ],
      },
    ],
  },
  {
    title: '5. Data Warehouse Migration and Modernisation',
    blocks: [
      {
        p: 'An existing warehouse may become difficult to maintain, expensive to operate or unsuitable for new reporting needs. We help businesses assess their current environment and plan a controlled migration or modernisation.',
      },
      { p: 'Migration activities can include:' },
      {
        list: [
          'Reviewing the existing warehouse, schemas, queries and dependencies.',
          'Assessing the target platform and migration requirements.',
          'Mapping tables, fields and transformation logic.',
          'Updating SQL and ETL/ELT processes.',
          'Migrating historical and current data.',
          'Comparing record counts, totals and key business measures.',
          'Running old and new environments in parallel where appropriate.',
          'Planning cutover and legacy system retirement.',
        ],
      },
      {
        p: 'Validation is an important part of migration. We check that the new environment produces reliable results before the previous system is retired.',
      },
    ],
  },
  {
    title: '6. Query Performance and Cost Optimisation',
    blocks: [
      {
        p: 'Slow queries and poorly configured workloads can affect reporting and increase cloud costs. We review how the warehouse is used and identify practical ways to improve performance and resource use.',
      },
      { p: 'Depending on the platform, optimisation may include:' },
      {
        list: [
          'Profiling queries and reviewing execution behaviour.',
          'Improving SQL and data model design.',
          'Applying suitable partitioning and clustering.',
          'Reviewing materialised views and caching options.',
          'Adjusting compute and warehouse sizing.',
          'Configuring auto-suspend and resource monitoring where supported.',
          'Reviewing storage, workload patterns and usage costs.',
        ],
      },
      {
        p: 'The right changes depend on actual query patterns and platform configuration. We assess the workload before recommending optimisation work rather than promising a fixed percentage of savings.',
      },
    ],
  },
];

const reasons = [
  {
    title: 'Experience across software and data projects',
    text: [
      'Our experience includes 10+ years and 200+ delivered projects across 12+ industries. This provides a foundation in software development and technology delivery. We consider the systems around your warehouse, not only the storage platform.',
    ],
  },
  {
    title: 'Architecture based on your requirements',
    text: [
      'We assess your data sources, workloads, reporting needs and existing infrastructure before recommending a solution. This helps avoid unnecessary complexity and unsuitable platform choices.',
    ],
  },
  {
    title: 'Clear technical communication',
    text: [
      'We explain architecture decisions, project scope and technical requirements in straightforward language. You can understand what is being built, why it is needed and how the work will progress.',
    ],
  },
  {
    title: 'Data quality and security considerations',
    text: [
      'We consider validation, access permissions, data handling and documentation during design and implementation. Where personal data is involved, the solution should account for applicable data protection requirements, including UK GDPR.',
    ],
  },
  {
    title: 'Practical delivery',
    text: ['We focus on useful deliverables, maintainable implementation and clear handover.'],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: [
      'We discuss your business goals, current data environment, source systems, reporting needs and technical constraints. Discovery is a paid engagement that establishes the requirements and proposed scope. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Assessment and Architecture',
    text: [
      'We review the available data sources and existing infrastructure, then recommend a suitable warehouse architecture, platform and data model. You receive a clear view of the proposed solution and its scope.',
    ],
  },
  {
    title: '3. Implementation and Integration',
    text: [
      'We configure the warehouse, develop the required schemas and build data ingestion and transformation processes. Access controls and relevant data quality checks are included in the implementation.',
    ],
  },
  {
    title: '4. Testing and Validation',
    text: [
      'We test data flows, queries, permissions and reporting outputs. For migrations, we compare the old and new environments to identify differences that need attention before cutover.',
    ],
  },
  {
    title: '5. Deployment and Handover',
    text: [
      'We prepare the environment for use, provide relevant technical documentation and explain how the solution is structured. Any ongoing maintenance, optimisation or support requirements can be agreed as part of the project scope.',
    ],
  },
];

// Case studies: each body is a list of { p } paragraphs or { list } bullet lists.
const caseStudies = [
  {
    title: 'Multi-Tenant Data Platform – UK Business Intelligence SaaS',
    href: `${SITE}/case-studies/multi-tenant-data-platform-bi-saas`,
    blocks: [
      {
        p: 'A UK business intelligence SaaS startup had an MVP using a shared Metabase environment. Its 45 trial customers shared the same server, creating data isolation and scaling concerns.',
      },
      {
        p: 'Clickmasters reworked the platform using separate PostgreSQL databases for each tenant, AWS RDS, Terraform, Python/FastAPI and Next.js, with Apache Superset included in the wider platform architecture.',
      },
      { p: 'Project outcomes:' },
      {
        list: [
          'Re-architecture completed in 12 weeks.',
          '45 customers migrated within a 72-hour migration window.',
          'UK GDPR audit completed with zero findings.',
          'Series A technical due diligence reported no data-isolation or GDPR findings.',
        ],
      },
    ],
  },
  {
    title: 'SaaS Data Platform – UK Market Research Agency',
    href: `${SITE}/case-studies/saas-data-platform-market-research`,
    blocks: [
      {
        p: 'A UK market research agency handling more than 200 surveys each year relied on disconnected tools and manual reporting. The project involved building a data platform to process survey information, prepare analysis and generate reports.',
      },
      {
        p: 'The solution used React, Python/FastAPI, PostgreSQL, AWS and reporting tools including python-pptx, openpyxl and WeasyPrint. It included data cleaning, cross-tabulation, dashboards with more than 40 chart types and automated report generation.',
      },
      { p: 'Project outcomes:' },
      {
        list: [
          'Report preparation reduced from 3.5 days to 4 hours.',
          'PowerPoint slide creation reduced from 8 hours to 12 minutes.',
          '8.2% of suspect survey responses were flagged for review.',
        ],
      },
    ],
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

function Bullets({ items, className = 'text-slate-600 marker:text-accent' }) {
  return (
    <ul className={`mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 ${className}`}>
      {items.map((item) =>
        typeof item === 'string' ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.label}>
            <strong className="font-semibold text-primary">{item.label}</strong> {item.text}
          </li>
        )
      )}
    </ul>
  );
}

function Blocks({ blocks }) {
  return blocks.map((b, i) =>
    b.list ? (
      <Bullets key={i} items={b.list} />
    ) : (
      <p key={i} className={cardText}>
        <Rich parts={b.p} />
      </p>
    )
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function DataWarehousingPage() {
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
              Data Warehousing Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides data warehousing services that help UK businesses bring information from different
              systems into one reliable place for reporting, analysis and better decisions. We design and build data
              warehouse solutions around your data sources, business requirements and existing technology.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              If your teams rely on disconnected databases, manual spreadsheets or reports that show conflicting
              figures, a well-designed data warehouse can give them a more consistent view of business performance.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our services cover warehouse architecture, Snowflake and BigQuery implementation, Amazon Redshift, data
              modelling, migration, query optimisation and cost management. We focus on building a data environment
              that is practical to operate, secure and ready to support your reporting needs as the business grows.
              Explore our wider{' '}
              <Link href={`${SITE}/data-services`} className={heroLinkClass}>
                Data Services
              </Link>{' '}
              to see how data warehousing fits within our broader capabilities.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your data warehousing requirements:{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              or email sales@clickmasterssoftwaredevelopmentcompany.co.uk | +44 7988 576086
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a software development and technology company with 200+ Projects, 50+ Clients, 10+ Years
              and 12+ Industries.
            </P>
            <P>
              Our work combines software engineering, data platforms, cloud infrastructure and quality assurance. This
              helps us consider the wider systems around a data warehouse, including source applications,
              integrations, access requirements and the reporting tools that use the data.
            </P>
            <P>
              We work with businesses to understand their data challenges, recommend a suitable technical approach and
              deliver solutions that support their operational and analytical needs.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Data Warehousing Services</H2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Blocks blocks={s.blocks} />
              </article>
            ))}
          </div>
          <P className="mt-10 max-w-5xl">
            A well-structured warehouse can also provide a more reliable foundation for reporting through our{' '}
            <Link href={`${SITE}/data-services/business-intelligence`} className={linkClass}>
              Business Intelligence
            </Link>{' '}
            services and for advanced analysis through our{' '}
            <Link href={`${SITE}/data-services/data-science-analytics`} className={linkClass}>
              Data Science and Analytics
            </Link>{' '}
            services.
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
                {r.text.map((text, i) => (
                  <p key={i} className="mt-3 font-body text-base leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Data Warehousing Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                {step.text.map((text, i) => (
                  <p key={i} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((cs) => (
              <article
                key={cs.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">
                  <Link href={cs.href} className={linkClass}>
                    {cs.title}
                  </Link>
                </h3>
                <Blocks blocks={cs.blocks} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {dataWarehousingFaqs.map((f, i) => (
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
                  {f.answer.map((text, j) => (
                    <p key={j} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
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
