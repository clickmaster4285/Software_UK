// components/landing/sub-services/DataEngineeringPage.jsx
// Dedicated content for /data-services/data-engineering
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { ClosingContact, DataProtection, HeroContactButton, ServiceBreadcrumb } from './ServicePageLayout';

export const DATA_ENGINEERING_SLUG = 'data-engineering';
export const DATA_ENGINEERING_META_TITLE = 'Data Engineering Services UK | Clickmasters';
export const DATA_ENGINEERING_META_DESCRIPTION =
  'Data engineering services for UK businesses. ETL and ELT pipelines, data integration, warehousing and cloud data infrastructure from Clickmasters.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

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
export const dataEngineeringFaqs = [
  {
    number: '1.',
    question: 'What do data engineering services include?',
    answer: [
      'Data engineering services include designing and developing the systems that collect, integrate, transform, validate and deliver business data. They can cover ETL and ELT pipelines, data integration, data storage, streaming, data quality, monitoring and cloud infrastructure.',
    ],
  },
  {
    number: '2.',
    question: 'How much do data engineering services cost in the UK?',
    answer: [
      'The cost depends on the number of data sources, data quality, integration complexity, platform requirements, processing needs and project scope. We discuss these requirements during a paid discovery engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '3.',
    question: 'How long does a data engineering project take?',
    answer: [
      'The timeframe depends on the existing infrastructure, number of integrations, data condition, architecture and testing requirements. A focused pipeline project will involve different work from a complete data platform migration. We establish the delivery plan after assessing the scope.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between ETL and ELT?',
    answer: [
      'ETL extracts data, transforms it and then loads it into the destination. ELT extracts and loads the data first, then transforms it within the destination platform. The choice depends on the data environment, processing needs, security requirements and available tools.',
    ],
  },
  {
    number: '5.',
    question: 'Can you integrate our existing databases and business applications?',
    answer: [
      'Yes. Data integration can connect suitable databases, APIs, files, CRM platforms, ERP systems and other business applications. The available access methods, data formats and integration requirements determine the technical approach.',
    ],
  },
  {
    number: '6.',
    question: 'Which technologies do you use for data engineering?',
    answer: [
      'The relevant technologies depend on the project. Our published capabilities include Python, SQL, Apache Spark, Apache Kafka, Snowflake, BigQuery, PostgreSQL, MySQL, SQL Server, MongoDB, Elasticsearch, Redis, Grafana and Terraform.',
    ],
  },
  {
    number: '7.',
    question: 'How do you protect data during engineering and migration?',
    answer: [
      "We consider data protection during architecture and implementation. Depending on the project, this can include access controls, secure data transfer, encryption, validation, data minimisation and appropriate retention practices. The specific measures depend on the information being processed and the client's responsibilities under applicable data protection law.",
    ],
  },
  {
    number: '8.',
    question: 'Do you provide ongoing data engineering support?',
    answer: [
      'Ongoing support can be agreed as part of the project. Depending on the requirements, it may include pipeline monitoring, integration updates, troubleshooting, performance reviews and maintenance. The scope and arrangements are agreed before the work begins.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const dataEngineeringFaqSchemaItems = dataEngineeringFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of blocks rendered in order:
// { p } paragraph (rich text allowed) or { list } bullet list.
// A list item may also be rich text (an array of parts).
const services = [
  {
    title: 'Data Engineering Consulting and Architecture',
    blocks: [
      {
        p: 'A suitable data architecture gives your business a clear way to collect, process, store and use information. We assess your existing environment and recommend an approach based on your data sources, workloads and technical requirements.',
      },
      { p: 'Our consulting can include:' },
      {
        list: [
          'Reviewing databases, applications, APIs and existing data pipelines.',
          'Identifying data silos, quality issues and processing bottlenecks.',
          'Planning data flows, storage and processing requirements.',
          'Assessing suitable technologies and architecture options.',
          'Defining an implementation approach and project scope.',
        ],
      },
      { p: 'This helps establish a practical technical direction before development begins.' },
    ],
  },
  {
    title: 'ETL and ELT Pipeline Development',
    blocks: [
      {
        p: 'ETL and ELT pipelines move information from source systems into a destination where it can be processed and used. We develop automated workflows that reduce manual data handling and support consistent data delivery.',
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Extracting information from databases, APIs, files and business applications.',
          'Transforming data to standardise formats and apply business rules.',
          'Loading processed or raw data into the required destination.',
          'Building scheduled and incremental data processing.',
          'Adding validation, error handling and pipeline logging.',
        ],
      },
      {
        p: 'ETL transforms data before loading it, while ELT loads data first and transforms it within the destination platform. The right approach depends on the source systems, processing requirements, data sensitivity and available infrastructure.',
      },
    ],
  },
  {
    title: 'Data Pipeline Development and Integration',
    blocks: [
      {
        p: 'Data pipeline development connects the systems that produce business information with the platforms and applications that need it. We build repeatable data flows that help organisations reduce manual transfers and work with more consistent information.',
      },
      { p: 'Our data integration services can include:' },
      {
        list: [
          'Connecting CRM, ERP, finance and operational systems.',
          'Integrating relational databases, APIs, SaaS platforms and files.',
          'Developing batch and scheduled data pipelines.',
          'Handling data mapping and transformation between systems.',
          'Managing incremental updates and changes in source data.',
          'Supporting legacy systems alongside newer applications.',
        ],
      },
      {
        p: 'We consider existing infrastructure wherever possible, so integration does not automatically require replacing the systems your business already uses.',
      },
    ],
  },
  {
    title: 'Data Warehouses, Data Lakes and Lakehouses',
    blocks: [
      {
        p: 'Different data workloads require different storage and processing approaches. We help develop data infrastructure that supports the way your organisation needs to access and use information.',
      },
      { p: 'Depending on the project, this can include:' },
      {
        list: [
          'Cloud-based data warehouse implementation.',
          'Data lake storage for structured and unstructured information.',
          'Lakehouse architecture for combined storage and analytical workloads.',
          'Data marts for specific departments or reporting needs.',
          'Data modelling and structured storage design.',
          'Integration with downstream applications and reporting tools.',
        ],
      },
      {
        p: [
          'For dedicated warehouse architecture and implementation, explore our ',
          { text: 'Data Warehousing', href: `${SITE}/data-services/data-warehousing` },
          ' services.',
        ],
      },
    ],
  },
  {
    title: 'Real-Time Data Processing and Streaming',
    blocks: [
      {
        p: 'Some business processes need information more frequently than a daily or hourly batch can provide. We develop streaming and event-driven data workflows where lower processing delays are important to the application.',
      },
      { p: 'Depending on the use case, this can include:' },
      {
        list: [
          'Processing events from applications and connected systems.',
          'Building streaming pipelines with technologies such as Apache Kafka.',
          'Supporting event-driven data movement.',
          'Processing continuous or micro-batch data flows.',
          'Handling event validation, processing errors and delivery requirements.',
        ],
      },
      {
        p: 'Not every workload needs real-time processing. We consider whether batch, incremental or streaming architecture offers the right balance of freshness, complexity and operating cost.',
      },
    ],
  },
  {
    title: 'Data Quality, Transformation and Governance',
    blocks: [
      {
        p: 'Data needs to be accurate, consistent and properly managed before teams can rely on it. We build quality checks and transformation rules into data workflows to help identify problems before they affect downstream systems.',
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Data profiling and validation.',
          'Duplicate detection and standardisation.',
          'Missing-value and format checks.',
          'Transformation and business-rule implementation.',
          'Data lineage and documentation.',
          'Access controls and data handling requirements.',
        ],
      },
      {
        p: [
          'We also consider data protection and privacy requirements when designing systems that process personal information. Reliable data also supports ',
          { text: 'Business Intelligence', href: `${SITE}/data-services/business-intelligence` },
          ' reporting and ',
          { text: 'Data Science and Analytics', href: `${SITE}/data-services/data-science-analytics` },
          ' work.',
        ],
      },
    ],
  },
  {
    title: 'Cloud Data Infrastructure and Migration',
    blocks: [
      {
        p: 'Existing data environments may become difficult to maintain as business requirements, data volumes and applications change. We help develop and modernise data infrastructure around suitable cloud and database technologies.',
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Planning data platform migrations.',
          'Moving data from legacy databases and existing environments.',
          'Developing infrastructure using suitable cloud services.',
          'Configuring data storage and processing components.',
          [
            'Using ',
            { text: 'Infrastructure as Code', href: `${SITE}/cloud-and-devops/infrastructure-as-code` },
            ' where appropriate.',
          ],
          'Reviewing resource use and processing requirements.',
        ],
      },
      {
        p: 'The technology stack depends on the project. Relevant technologies in our published capabilities include Python, SQL, Apache Spark, Apache Kafka, Snowflake, BigQuery, PostgreSQL, MySQL, SQL Server, MongoDB, Elasticsearch, Redis, Grafana and Terraform.',
      },
    ],
  },
  {
    title: 'Data Pipeline Monitoring and Maintenance',
    blocks: [
      {
        p: 'A data pipeline needs more than an initial successful run. It must be monitored so teams can identify failures, processing delays and unexpected changes in source data.',
      },
      { p: 'Depending on the agreed scope, we can implement:' },
      {
        list: [
          'Pipeline execution logs and monitoring.',
          'Automated error handling and retry processes.',
          'Data freshness and validation checks.',
          'Alerts for failed or delayed workflows.',
          'Documentation of pipeline dependencies.',
          'Performance reviews and agreed maintenance.',
        ],
      },
      {
        p: 'These measures help teams identify data issues earlier and understand how their data processes operate.',
      },
    ],
  },
];

const reasons = [
  {
    title: 'Software and Data Engineering Together',
    text: [
      'Data pipelines often need to connect with existing applications and business systems. Our software development capabilities help us consider the complete integration rather than treating data processing as an isolated task.',
    ],
  },
  {
    title: 'Architecture Based on Your Requirements',
    text: [
      'We consider your current infrastructure, data sources, processing needs and future plans before selecting an approach. This helps avoid unnecessary complexity and technology choices that do not suit the project.',
    ],
  },
  {
    title: 'Focus on Data Quality',
    text: [
      'We consider validation, transformation rules and error handling as part of the engineering work. These controls help reduce inconsistent records and make downstream data more dependable.',
    ],
  },
  {
    title: 'Clear Project Communication',
    text: [
      'We keep requirements, technical decisions and agreed deliverables clear throughout the engagement. You can review the proposed approach and discuss changes as the project develops.',
    ],
  },
  {
    title: 'Maintainable Solutions',
    text: ['We consider documentation, testing and handover so your team can understand the systems after delivery.'],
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
      'We discuss your business objectives, current data environment, source systems and technical challenges. Discovery is a paid engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Data Assessment and Architecture',
    text: [
      'We review the available data sources, existing pipelines, quality requirements and infrastructure. We then define a suitable architecture, technologies and delivery scope.',
    ],
  },
  {
    title: '3. Development and Integration',
    text: [
      'We build the agreed pipelines, data connections, transformations and storage components. Development is reviewed against the project requirements as work progresses.',
    ],
  },
  {
    title: '4. Testing and Data Validation',
    text: [
      'We test pipeline execution, data transformations, integrations and relevant access controls. We also check that information is transferred and processed according to the agreed rules.',
    ],
  },
  {
    title: '5. Deployment and Handover',
    text: [
      'We prepare the solution for deployment and provide relevant technical documentation and handover information. The release approach is planned around the systems and operational requirements involved.',
    ],
  },
  {
    title: '6. Ongoing Improvement',
    text: [
      'Where ongoing support is agreed, we can help review pipeline performance, address issues, update integrations and adapt the data environment as requirements change.',
    ],
  },
];

// Case studies: each body is a list of { p } paragraphs or { list } bullet lists.
const caseStudies = [
  {
    title: 'Multi-Tenant Data Platform for a UK Business Intelligence SaaS',
    href: `${SITE}/case-studies/multi-tenant-data-platform-bi-saas`,
    blocks: [
      {
        p: 'A UK business intelligence SaaS startup needed to replace an MVP where trial customers shared a single Metabase instance. The existing arrangement did not provide the level of tenant data isolation required for its business and security needs.',
      },
      {
        p: 'Clickmasters developed a separate-database architecture using PostgreSQL and AWS RDS, with Python, FastAPI, Terraform and Apache Superset. The project included migrating customer data, validating results and moving customers to the new environment.',
      },
      {
        p: 'The re-architecture was completed in 12 weeks. The published case study reports that the final UK GDPR audit had zero findings.',
      },
    ],
  },
  {
    title: 'SaaS Data Platform for a UK Market Research Agency',
    href: `${SITE}/case-studies/saas-data-platform-market-research`,
    blocks: [
      {
        p: 'A UK market research agency running more than 200 surveys each year relied on Qualtrics, Excel, Power BI and PowerPoint. Manual processing between these tools made analysis and client reporting time-consuming.',
      },
      {
        p: 'Clickmasters developed an end-to-end data platform with automated data cleaning, cross-tabulation, a real-time dashboard and automated report generation. The solution used React, Python, FastAPI, PostgreSQL and reporting technologies.',
      },
      { p: 'The results included:' },
      {
        list: [
          'Survey-to-client report time reduced from 3.5 days to 4 hours.',
          'Manual PowerPoint slide-building reduced from 8 hours to 12 minutes.',
          'Automated data quality checks identified 8.2% of survey responses as potentially suspect.',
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
      {items.map((item, i) => (
        <li key={i}>
          <Rich parts={item} />
        </li>
      ))}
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

export default function DataEngineeringPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <ServiceBreadcrumb path="/data-services/data-engineering" />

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
              Data Engineering Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides data engineering services that help UK businesses connect disconnected systems,
              automate data processing and build reliable data infrastructure. We design and develop data pipelines
              that collect, clean, transform and deliver information for business applications, reporting, analytics
              and AI.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              When data is spread across spreadsheets, databases, CRM platforms and business applications, teams can
              struggle with inconsistent records, slow reporting and manual work. Our data engineering solutions bring
              these sources together and create more dependable ways to manage business information.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              From ETL and ELT development to data integration, streaming and cloud data infrastructure, we build
              solutions around your existing systems and requirements.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your data engineering requirements:
            </p>
            <HeroContactButton />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a software development company with 200+ Projects, 50+ Clients, 10+ Years and 12+
              Industries.
            </P>
            <P>
              We bring software development and data capabilities together to address practical business and
              technical requirements. Our experience includes developing data platforms, integrating business systems
              and building applications that process and present business information.
            </P>
            <P>
              This combination helps us consider how data engineering connects with the wider software environment,
              including APIs, databases, application logic and cloud infrastructure.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Data Engineering Services</H2>
          <P className="max-w-5xl">
            We provide data engineering consulting, development and implementation for businesses that need to improve
            how information moves through their systems. Our work covers the data lifecycle, from connecting source
            systems to preparing reliable data for its intended use. Explore our wider Data Services to see how data
            engineering connects with other data capabilities.
          </P>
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
          <H2>Our Data Engineering Process</H2>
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

      <DataProtection />

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {dataEngineeringFaqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">
                    {`${f.number} ${f.question}`}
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

      <ClosingContact />
    </main>
  );
}
