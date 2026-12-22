// components/landing/sub-services/DataScienceAnalyticsPage.jsx
// Dedicated content for /data-services/data-science-analytics
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const DATA_SCIENCE_ANALYTICS_SLUG = 'data-science-analytics';
export const DATA_SCIENCE_ANALYTICS_META_TITLE = 'Data Science and Analytics Services UK | Clickmasters';
export const DATA_SCIENCE_ANALYTICS_META_DESCRIPTION =
  'Data science and analytics services for UK businesses. Dashboards, pipelines, forecasting and reporting from Clickmasters. Paid discovery available.';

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
export const dataScienceAnalyticsFaqs = [
  {
    number: '1.',
    question: 'What are data science and analytics services?',
    answer: [
      'Data science and analytics services help businesses collect, organise and examine information to understand performance and support decisions. They can include data analysis, business intelligence, data engineering, statistical modelling, forecasting and reporting.',
    ],
  },
  {
    number: '2.',
    question: 'What is the difference between data science, data analytics and business intelligence?',
    answer: [
      'Data analytics examines information to answer business questions. Business intelligence focuses on reporting, dashboards and performance measures. Data science uses statistical and computational methods to investigate complex patterns and develop predictive models. These disciplines can work together in one project.',
    ],
  },
  {
    number: '3.',
    question: 'How much do data science and analytics services cost in the UK?',
    answer: [
      'Costs depend on project scope, data quality, the number of systems involved, platform requirements and the work needed to develop and validate the solution. We discuss your requirements and provide a project scope and cost estimate. Discovery is paid; if you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '4.',
    question: 'How long does a data analytics project take?',
    answer: [
      'The timeframe depends on the complexity of the data, integrations, required outputs and testing. A focused reporting project will involve different work from a complete data platform or predictive modelling solution. We establish a realistic delivery plan after reviewing your requirements.',
    ],
  },
  {
    number: '5.',
    question: 'Can you integrate data from our existing systems?',
    answer: [
      'Yes, subject to technical access and compatibility. Projects can involve databases, spreadsheets, APIs, CRM and finance platforms, and other business applications. We assess the available data and integration options before confirming the approach.',
    ],
  },
  {
    number: '6.',
    question: 'What technologies do you use for data science and analytics?',
    answer: [
      'Technology depends on the project. Relevant tools may include Python, SQL, pandas, scikit-learn, dbt, Airflow, Snowflake, BigQuery, Redshift, Power BI, Tableau and Metabase. We select tools according to your requirements and existing environment.',
    ],
  },
  {
    number: '7.',
    question: 'How do you protect business data during an analytics project?',
    answer: [
      'We consider access permissions, data handling, secure processing, privacy requirements and appropriate controls during solution design and delivery. The exact measures depend on the type of data, project environment and applicable legal obligations. Requirements are discussed before work begins.',
    ],
  },
  {
    number: '8.',
    question: 'Do you provide support after an analytics solution is delivered?',
    answer: [
      'Support can be included in the agreed engagement. Depending on the arrangement, this may cover troubleshooting, pipeline monitoring, dashboard changes, data quality improvements and further development. The scope and duration of support are agreed before the project starts.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const dataScienceAnalyticsFaqSchemaItems = dataScienceAnalyticsFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

const stats = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
];

// Each service is a list of blocks rendered in order:
// { p } paragraph (rich text allowed) or { list } bullet list.
const services = [
  {
    title: 'Data Analytics and Business Intelligence',
    blocks: [
      {
        p: 'Make business information easier to understand and use. We bring data from relevant sources together and turn it into reports and insights that help teams review performance and make informed decisions.',
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Reviewing business data to identify trends, patterns and performance issues.',
          'Defining key performance indicators (KPIs) and consistent reporting measures.',
          'Building management, executive and operational dashboards.',
          'Automating recurring reports that would otherwise require manual work.',
          'Creating self-service reporting so authorised users can explore relevant information.',
          'Using tools such as Power BI, Tableau, Looker or Metabase where they suit the project.',
        ],
      },
      {
        p: [
          'Explore our ',
          { text: 'business intelligence', href: `${SITE}/data-services/business-intelligence` },
        ],
      },
    ],
  },
  {
    title: 'Data Science and Statistical Analysis',
    blocks: [
      {
        p: 'Use statistical methods to investigate business questions and understand patterns in your data. Data science can help when standard reporting does not provide enough detail to explain behaviour or support more complex decisions.',
      },
      { p: 'Depending on the project, our work may include:' },
      {
        list: [
          'Exploratory data analysis to understand the structure and quality of a dataset.',
          'Descriptive and inferential statistical analysis.',
          'Regression and correlation analysis.',
          'Customer, product and operational segmentation.',
          'Trend and cohort analysis.',
          'Hypothesis testing and analysis of relationships between variables.',
          'Identifying unusual patterns, anomalies and potential areas for further investigation.',
        ],
      },
      {
        p: 'We use methods that fit the question being investigated. Not every business problem needs machine learning; a well-designed statistical analysis may provide a more suitable answer.',
      },
    ],
  },
  {
    title: 'Predictive Analytics and Forecasting',
    blocks: [
      {
        p: 'Use historical information to estimate future outcomes and plan with greater confidence. Predictive analytics can help businesses explore likely trends, assess risks and make decisions using evidence rather than relying only on assumptions.',
      },
      { p: 'Potential applications include:' },
      {
        list: [
          'Sales and revenue forecasting.',
          'Customer churn and retention analysis.',
          'Demand and inventory forecasting.',
          'Lead scoring and customer segmentation.',
          'Risk indicators and anomaly detection.',
          'Predictive maintenance and operational planning.',
        ],
      },
      {
        p: 'We assess data suitability, select an appropriate modelling approach and evaluate model performance before recommending how it should be used. Results depend on the quality, quantity and relevance of the available data. Predictions are estimates, not guaranteed outcomes.',
      },
    ],
  },
  {
    title: 'Data Engineering and Pipeline Development',
    blocks: [
      {
        p: 'Reliable analytics starts with reliable data. We develop data pipelines that collect information from relevant sources, transform it into a consistent format and make it available for reporting and analysis.',
      },
      { p: 'This can involve:' },
      {
        list: [
          'ETL and ELT pipeline development.',
          'Data ingestion from databases, APIs and business applications.',
          'Data cleansing, transformation and standardisation.',
          'Automated data workflows and scheduled processing.',
          'Data validation and quality checks.',
          'Pipeline monitoring and error handling.',
          'Integration with analytics and reporting platforms.',
        ],
      },
      {
        p: [
          'Depending on your requirements, technologies may include Python, SQL, Airbyte, Fivetran, dbt, Apache Airflow or Prefect. Learn more about our ',
          { text: 'data engineering', href: `${SITE}/data-services/data-engineering` },
          ' services.',
        ],
      },
    ],
  },
  {
    title: 'Data Warehouse and Lakehouse Development',
    blocks: [
      {
        p: 'Bring information from separate systems into a structured environment designed for analysis. A data warehouse or lakehouse can help establish consistent data models and provide a reliable foundation for reporting and advanced analytics.',
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Data warehouse architecture and platform selection.',
          'Data lake and lakehouse design where appropriate.',
          'Dimensional modelling, including fact and dimension tables.',
          'Data integration and transformation.',
          'Centralised reporting models and metric definitions.',
          'Data access, performance and scalability considerations.',
          'Documentation of data structures and workflows.',
        ],
      },
      {
        p: [
          'Depending on the project, platforms may include Snowflake, Google BigQuery, Amazon Redshift or Databricks. We select the architecture based on your data, existing infrastructure and business needs. Explore our ',
          { text: 'Data Warehousing', href: `${SITE}/data-services/data-warehousing` },
          ' services.',
        ],
      },
    ],
  },
  {
    title: 'Data Visualisation and Dashboard Development',
    blocks: [
      {
        p: 'Make complex information easier for people to understand. We create dashboards and visual reports that present relevant metrics, trends and comparisons in a clear format.',
      },
      { p: 'Solutions may include:' },
      {
        list: [
          'Executive dashboards for business performance.',
          'Financial and sales reporting.',
          'Operational performance dashboards.',
          'Customer and product analytics views.',
          'Interactive charts, filters and drill-downs.',
          'Automated data refresh and reporting.',
          'Custom dashboard interfaces where standard BI tools are not suitable.',
        ],
      },
      {
        p: 'We consider who will use each dashboard and what decisions it needs to support. This helps keep reports focused on useful information rather than filling screens with unnecessary charts.',
      },
    ],
  },
  {
    title: 'Customer and Business Performance Analytics',
    blocks: [
      {
        p: 'Understand how customers, products and business activities perform over time. We analyse relevant data to help identify patterns, investigate changes and highlight areas that may need attention.',
      },
      { p: 'Depending on the available information, this can include:' },
      {
        list: [
          'Customer behaviour and segmentation analysis.',
          'Cohort and repeat-purchase analysis.',
          'Customer retention and churn indicators.',
          'Product usage and feature adoption analysis.',
          'Sales and revenue performance.',
          'Operational trends and resource utilisation.',
          'Customer journey and engagement analysis.',
        ],
      },
      {
        p: 'Findings can be presented through reports, dashboards or analytical models to help teams decide where further action may be useful.',
      },
    ],
  },
  {
    title: 'Data Strategy and Analytics Consulting',
    blocks: [
      {
        p: 'Build a practical plan for using business data more effectively. If you are unsure which tools, platforms or analytical methods you need, we can help assess your current position and define suitable next steps.',
      },
      { p: 'A data strategy engagement may include:' },
      {
        list: [
          'Reviewing existing systems, data sources and reporting processes.',
          'Assessing data availability, quality and accessibility.',
          'Identifying gaps between current capabilities and business goals.',
          'Recommending suitable architecture and technology options.',
          'Defining priorities for analytics and data development.',
          'Preparing a phased implementation roadmap.',
        ],
      },
      {
        p: 'The recommendations are based on your requirements, technical environment, budget and available resources rather than a fixed technology stack.',
      },
    ],
  },
];

const reasons = [
  {
    title: 'Business Requirements Come First',
    text: [
      'We begin by understanding the decisions your business needs to make and the problems it wants to solve. This helps us recommend suitable analytics work instead of starting with tools or models that may not be necessary.',
    ],
  },
  {
    title: 'Solutions That Fit Existing Systems',
    text: [
      'Your data may already sit across databases, spreadsheets, CRM platforms, finance tools and business applications. We consider these existing systems when planning integrations and architecture, helping avoid unnecessary disruption.',
    ],
  },
  {
    title: 'Attention to Data Quality',
    text: [
      'Incomplete, duplicated or inconsistent information can lead to misleading reports and unreliable models. We consider data profiling, validation and quality checks as part of the work so issues can be identified and addressed.',
    ],
  },
  {
    title: 'Clear Technical Communication',
    text: [
      'Data projects can involve complex decisions about platforms, pipelines and analytical methods. We explain the options, trade-offs and project requirements in clear language so stakeholders can understand what is being developed and why.',
    ],
  },
  {
    title: 'Practical Delivery and Documentation',
    text: [
      'A solution should be understandable and maintainable after development. We consider testing, technical documentation, user guidance and knowledge transfer as part of project delivery.',
    ],
  },
  {
    title: 'Software Ownership',
    text: ['You own the software we build for you.'],
  },
  {
    title: 'Security and Responsible Data Handling',
    text: [
      'We consider data access, permissions, secure processing and privacy requirements when designing a solution. Where personal data is involved, the project should account for applicable obligations under UK GDPR and the Data Protection Act 2018. Specific compliance responsibilities depend on the data, purpose and organisations involved.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Business and Data Discovery',
    text: [
      'We discuss your objectives, reporting needs, current challenges and expected outcomes. We identify the people who will use the solution and the systems that may need to connect.',
    ],
  },
  {
    title: '2. Data Assessment',
    text: [
      'We review available data sources, formats, access and quality. This helps identify missing information, inconsistent records, integration requirements and any issues that could affect the project.',
    ],
  },
  {
    title: '3. Solution Planning and Architecture',
    text: [
      'We define the proposed approach, including data flows, platform requirements, analytical methods and reporting needs. We explain key decisions and agree the project scope before development.',
    ],
  },
  {
    title: '4. Data Engineering and Development',
    text: [
      'We build the required integrations, pipelines, data models, warehouse components, dashboards or analytical models. Work is organised around the agreed requirements and reviewed as development progresses.',
    ],
  },
  {
    title: '5. Testing and Validation',
    text: [
      'We check data transformations, pipeline behaviour, calculations, dashboard outputs and model performance where applicable. Issues are addressed before the solution moves into deployment.',
    ],
  },
  {
    title: '6. Deployment and Handover',
    text: [
      'We prepare the solution for its intended environment and provide relevant documentation and guidance. We review how the system works and explain how users can access and maintain it.',
    ],
  },
  {
    title: '7. Ongoing Support',
    text: [
      'Where included in the agreed engagement, we can provide further support for the delivered solution. This may cover troubleshooting, pipeline improvements, reporting changes and updates as business requirements develop.',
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

export default function DataScienceAnalyticsPage() {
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
              Data Science and Analytics Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Turn disconnected business data into clear insights that support better decisions. Clickmasters provides
              data science and analytics services for UK businesses that want to improve reporting, understand
              performance, connect information across systems and make better use of their data.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We help businesses assess their data, develop reliable pipelines, build analytics platforms, create useful
              dashboards and apply predictive models where they make sense. Whether you need to replace manual
              reporting, bring information together or understand what may happen next, we can help define and deliver
              the right solution.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Explore our{' '}
              <Link href={`${SITE}/data-services`} className={heroLinkClass}>
                data services
              </Link>{' '}
              or talk to Clickmasters about your data project.{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                Contact
              </Link>{' '}
              our team at sales@clickmasterssoftwaredevelopmentcompany.co.uk or call +44 7988 576086.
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
              Clickmasters is a software development company with more than 10 years of experience delivering digital
              solutions.
            </P>
          </div>
          <dl className="mt-10 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-heading text-3xl md:text-4xl font-bold text-accent">{s.value}</span>
                  <span className="mt-1 block font-body text-base text-slate-600">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="max-w-5xl">
            <P className="mt-10">
              Our work brings together software engineering, data handling, analytics and cloud capabilities. This
              helps us consider the full technical picture, from how information is collected and stored to how teams
              access and use it.
            </P>
            <P>
              We take time to understand your business goals, existing systems and data requirements before
              recommending an approach. The aim is to build a solution that fits your needs, works with your existing
              environment and gives your team information it can use.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Data Science and Analytics Services</H2>
          <P className="max-w-5xl">
            We provide data analytics, data science and supporting data engineering services. Each engagement is
            shaped around your business objectives, available data and technical requirements.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.blocks.map((b, i) =>
                  b.list ? (
                    <Bullets key={i} items={b.list} />
                  ) : (
                    <p key={i} className={cardText}>
                      <Rich parts={b.p} />
                    </p>
                  )
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters</H2>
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
          <H2>Our Data Science and Analytics Process</H2>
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

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {dataScienceAnalyticsFaqs.map((f, i) => (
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

      {/* Final CTA */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
              Discuss Your Data Science and Analytics Project
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              If your business needs more reliable reporting, connected data or better insight into performance, speak
              with Clickmasters. Tell us what you want to understand or improve, and we can discuss a suitable approach.
            </p>
            <p className="mt-6 font-body text-lg leading-8 text-white/90">
              Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk
              <br />
              Phone: +44 7988 576086
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
