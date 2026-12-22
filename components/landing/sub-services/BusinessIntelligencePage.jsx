// components/landing/sub-services/BusinessIntelligencePage.jsx
// Dedicated content for /data-services/business-intelligence
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const BUSINESS_INTELLIGENCE_SLUG = 'business-intelligence';
export const BUSINESS_INTELLIGENCE_META_TITLE = 'Business Intelligence Services UK | Clickmasters';
export const BUSINESS_INTELLIGENCE_META_DESCRIPTION =
  'Business intelligence services for UK businesses. BI consulting, dashboards, data integration and reporting from Clickmasters. Paid discovery available.';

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
export const businessIntelligenceFaqs = [
  {
    number: '1.',
    question: 'What are business intelligence services?',
    answer: [
      'Business intelligence services help organisations collect, connect, organise and report on business data. They can include BI consulting, data integration, data warehousing, data modelling, dashboard development, reporting automation and ongoing support.',
    ],
  },
  {
    number: '2.',
    question: 'What does a business intelligence consultant do?',
    answer: [
      'A business intelligence consultant reviews business reporting needs, existing data sources and technical requirements. They help define KPIs, assess suitable platforms and plan a solution that gives teams more reliable access to business information.',
    ],
  },
  {
    number: '3.',
    question: 'How much do business intelligence services cost in the UK?',
    answer: [
      'The cost depends on the number and condition of data sources, integration requirements, reporting complexity, platform choices and project scope. After a paid discovery engagement, we can define the required work and provide a project proposal. If you proceed, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '4.',
    question: 'How long does a BI implementation take?',
    answer: [
      'The timeframe depends on data quality, the number of systems involved, reporting requirements and the complexity of the solution. A focused reporting requirement will generally involve less work than a business-wide BI environment. We establish the expected delivery plan after reviewing the scope.',
    ],
  },
  {
    number: '5.',
    question: 'Can you connect business intelligence solutions to our existing systems?',
    answer: [
      'Yes, where the systems provide suitable access through databases, APIs, connectors or data exports. The integration approach depends on the software, available permissions, data formats and refresh requirements.',
    ],
  },
  {
    number: '6.',
    question: 'Which business intelligence platforms and technologies can be used?',
    answer: [
      'The right platform depends on your reporting needs, existing technology and budget. BI environments may use tools such as Power BI, Tableau, Looker or Metabase, alongside technologies such as SQL and data transformation tools. Platform selection should follow a review of your requirements.',
    ],
  },
  {
    number: '7.',
    question: 'How do you help keep business intelligence data accurate and secure?',
    answer: [
      'We can include data validation, consistent metric definitions, access controls and reporting checks within the agreed scope. The specific security approach depends on the systems, hosting environment, data sensitivity and access requirements.',
    ],
  },
  {
    number: '8.',
    question: 'Do you provide ongoing business intelligence support?',
    answer: [
      'Ongoing support can be agreed as part of the engagement. Depending on the requirements, it may cover reporting changes, data refresh issues, dashboard improvements, performance reviews and maintenance of the BI environment. The scope and support arrangements are agreed with the client.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const businessIntelligenceFaqSchemaItems = businessIntelligenceFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of blocks rendered in order:
// { p } paragraph (rich text allowed) or { list } bullet list.
const services = [
  {
    title: 'Business Intelligence Consulting',
    blocks: [
      {
        p: 'Our business intelligence consultants help you define what your organisation needs from its reporting environment before choosing tools or planning development.',
      },
      { p: 'We can help with:' },
      {
        list: [
          'Reviewing existing reports, databases and data sources.',
          'Identifying reporting gaps and conflicting business metrics.',
          'Defining KPIs and the information different teams need.',
          'Assessing suitable BI platforms and implementation options.',
          'Planning a practical BI solution around your business priorities.',
        ],
      },
      {
        p: 'This gives your project a clear direction and helps avoid investing in dashboards that do not answer the right questions.',
      },
    ],
  },
  {
    title: 'Data Integration and Preparation',
    blocks: [
      {
        p: [
          'Business information often sits across CRM, ERP, finance, sales and operational systems. We help bring relevant data together so reporting can use consistent information. Our ',
          { text: 'Data Engineering', href: `${SITE}/data-services/data-engineering` },
          ' capabilities support the preparation and movement of data between these systems.',
        ],
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Connecting databases, spreadsheets, business applications and APIs.',
          'Extracting and transforming information using ETL or ELT processes.',
          'Cleaning and validating data before it enters reports.',
          'Automating data pipelines and scheduled refreshes.',
          'Handling data mapping and transformation between systems.',
        ],
      },
      { p: 'The result is a more consistent data foundation for business intelligence and reporting.' },
    ],
  },
  {
    title: 'Data Warehousing and Data Modelling',
    blocks: [
      {
        p: [
          'A well-designed data warehouse organises information from different sources so it can be queried and analysed more effectively. We develop data structures that support your reporting needs and future changes. Our ',
          { text: 'Data Warehousing', href: `${SITE}/data-services/data-warehousing` },
          ' services cover the design and development of data environments for reporting and analysis.',
        ],
      },
      { p: 'Depending on the project, this can include:' },
      {
        list: [
          'Data warehouse and data mart design.',
          'SQL-based data storage and transformation.',
          'Fact tables, dimension tables and star schemas.',
          'Data models for financial and operational reporting.',
          'Data quality checks and validation.',
          'Documentation of data structures and relationships.',
        ],
      },
      {
        p: 'Where suitable, we can also use layered data architecture to organise raw, prepared and business-ready information.',
      },
    ],
  },
  {
    title: 'BI Dashboards and Reporting Solutions',
    blocks: [
      {
        p: [
          'We develop business intelligence dashboards and reports that help teams monitor performance without relying on repeated manual reporting. Our ',
          { text: 'Data Science and Analytics', href: `${SITE}/data-services/data-science-analytics` },
          ' services also support organisations that need to explore and interpret their business data.',
        ],
      },
      { p: 'Reporting capabilities can include:' },
      {
        list: [
          'Executive and management dashboards.',
          'Sales, finance and operational reporting.',
          'KPI tracking and performance comparisons.',
          'Interactive filters and drill-down views.',
          'Scheduled reports and automated updates.',
          'Data visualisation for trends and exceptions.',
        ],
      },
      {
        p: 'We focus on clear layouts and useful measures so users can understand the information and identify areas that need attention.',
      },
    ],
  },
  {
    title: 'Semantic Modelling and Reporting Governance',
    blocks: [
      {
        p: 'When departments calculate the same metric differently, reports can become difficult to trust. A semantic model provides a shared structure for business measures, relationships and reporting logic.',
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Defining consistent KPI calculations.',
          'Building reusable semantic models.',
          'Organising business measures and data relationships.',
          'Setting up role-based access where supported.',
          'Documenting metric definitions and reporting logic.',
          'Establishing data ownership and validation processes.',
        ],
      },
      {
        p: 'This helps teams work from consistent definitions instead of maintaining separate versions of the same figures.',
      },
    ],
  },
  {
    title: 'Self-Service and Embedded Business Intelligence',
    blocks: [
      {
        p: 'Some organisations need employees to explore approved data independently. Others want to make analytics available inside their own software or customer-facing platforms.',
      },
      { p: 'We can help with:' },
      {
        list: [
          'Self-service reporting for authorised business users.',
          'Reusable dashboards and report templates.',
          'Embedded analytics within applications or portals.',
          'Access controls based on user roles.',
          'Reporting interfaces designed around user requirements.',
        ],
      },
      {
        p: 'The aim is to make relevant information easier to access while keeping appropriate controls in place.',
      },
    ],
  },
  {
    title: 'BI Support and Optimisation',
    blocks: [
      {
        p: 'An existing BI environment may need improvements as data sources, reporting needs and user numbers change. We can help review and improve the parts that are no longer working effectively.',
      },
      { p: 'Support activities may include:' },
      {
        list: [
          'Reviewing report performance and data models.',
          'Investigating data refresh and integration issues.',
          'Updating dashboards and KPI calculations.',
          'Improving data validation and reporting processes.',
          'Maintaining technical documentation.',
          'Planning enhancements as business requirements change.',
        ],
      },
    ],
  },
];

const reasons = [
  {
    title: 'Business Requirements Come First',
    text: [
      'We begin by understanding the decisions your reports need to support. This helps keep the solution focused on useful information rather than adding dashboards without a clear purpose.',
    ],
  },
  {
    title: 'Connected Software and Data Capabilities',
    text: [
      'BI projects often involve more than reporting tools. Our software development experience helps us consider databases, APIs, application data and the systems that feed your reports.',
    ],
  },
  {
    title: 'Solutions Based on Your Existing Environment',
    text: [
      'Your organisation may already use databases, spreadsheets, CRM or ERP software. We consider those systems when planning an appropriate BI approach rather than assuming everything needs to be replaced.',
    ],
  },
  {
    title: 'Clear Communication and Project Visibility',
    text: [
      'You should understand what is being developed, why it is needed and what is expected at each stage. We keep requirements, deliverables and project decisions clear throughout the engagement.',
    ],
  },
  {
    title: 'Focus on Maintainability',
    text: [
      'A BI solution should remain understandable after implementation. We consider data structures, reporting logic and documentation so the work can be reviewed and extended as requirements change.',
    ],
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
      'We discuss your reporting challenges, business objectives, existing systems and the decisions your teams need to make. Discovery is a paid engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Data and Platform Assessment',
    text: [
      'We review relevant data sources, existing reports, data quality and technical requirements. We then identify a suitable approach based on your environment and project scope.',
    ],
  },
  {
    title: '3. Solution Design',
    text: [
      'We plan the data flow, reporting structure, data models, KPIs and dashboard requirements. You can review the proposed solution before development begins.',
    ],
  },
  {
    title: '4. Development and Integration',
    text: [
      'We build the required data connections, transformations, models and reports. Work is reviewed against the agreed requirements as development progresses.',
    ],
  },
  {
    title: '5. Testing and Validation',
    text: [
      'We check data accuracy, calculations, report behaviour, access permissions and relevant integrations. Business users can review the results and provide feedback.',
    ],
  },
  {
    title: '6. Deployment and Handover',
    text: [
      'We prepare the solution for release and provide relevant documentation and handover information. We address agreed changes and help ensure the solution is ready for its intended users.',
    ],
  },
  {
    title: '7. Ongoing Improvement',
    text: [
      'Where ongoing support is agreed, we can help maintain reporting, investigate issues and make improvements as your business needs develop.',
    ],
  },
];

const caseStudyResults = [
  'Survey-to-client report time reduced from 3.5 days to 4 hours.',
  'Manual slide-building time reduced from 8 hours to 12 minutes.',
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

export default function BusinessIntelligencePage() {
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
              Business Intelligence Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Turn disconnected business data into clear, reliable information your teams can use. Clickmasters
              provides business intelligence services that help organisations connect data sources, improve reporting
              and make better-informed decisions.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              If your reports rely on manual spreadsheets, different departments use conflicting figures, or managers
              struggle to get a clear view of performance, a well-planned BI solution can help. We develop business
              intelligence solutions around your systems, reporting needs and business goals.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              From data integration and modelling to dashboards and reporting, we help make business information easier
              to access, understand and use.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your business intelligence requirements:{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                Contact Clickmasters
              </Link>
              .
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
              Clickmasters is a software development company with 200+ Projects, 50+ Clients, 10+ Years and 12+
              Industries.
            </P>
            <P>
              We bring software development and data capabilities together to help businesses address practical
              reporting and information challenges. Our approach starts with understanding how your organisation uses
              data, which decisions it needs to support and what is preventing teams from getting reliable answers.
              Explore our wider{' '}
              <Link href={`${SITE}/data-services`} className={linkClass}>
                Data Services
              </Link>{' '}
              to understand how our data capabilities support business intelligence projects.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Business Intelligence Services</H2>
          <P className="max-w-5xl">
            We provide business intelligence consulting, development and implementation services based on your existing
            systems and reporting requirements.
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
          <H2>Our Business Intelligence Development Process</H2>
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
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">
              <Link href={`${SITE}/case-studies/saas-data-platform-market-research`} className={linkClass}>
                SaaS Data Platform for a UK Market Research Agency
              </Link>
            </h3>
            <p className={cardText}>
              A UK market research agency running more than 200 surveys per year had a fragmented data workflow across
              Qualtrics, Excel, Power BI and PowerPoint. Extensive manual work and the absence of a single source of
              truth made survey processing and client reporting time-consuming.
            </p>
            <p className={cardText}>
              Clickmasters built an end-to-end data pipeline with automated data cleaning and cross-tabulation, alongside
              a real-time dashboard featuring more than 40 chart types. The platform also automated the generation of
              PowerPoint and PDF reports.
            </p>
            <p className={cardText}>The results included:</p>
            <Bullets items={caseStudyResults} />
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {businessIntelligenceFaqs.map((f, i) => (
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
