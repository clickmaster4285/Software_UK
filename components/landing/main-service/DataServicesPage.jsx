// components/landing/main-service/DataServicesPage.jsx
// Dedicated content for /data-services (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const DATA_SERVICES_META_TITLE = 'Data Services UK | Clickmasters';
export const DATA_SERVICES_META_DESCRIPTION =
  'ClickMasters provides data management services in the UK, including data quality, integration, migration and database design.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const dataServicesSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services',
      name: 'Data Services UK | Clickmasters',
      description:
        'ClickMasters provides data management services in the UK, including data quality, integration, migration and database design.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services#service',
      name: 'Data Management Services',
      serviceType: 'Data Management Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services',
      description:
        'ClickMasters provides data management services in the UK, including data quality, integration, migration and database design.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Data Management Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Data Quality Management' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Data Integration Services' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Data Migration Services' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Database Design and Management' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services#breadcrumb',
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
          name: 'Data Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/data-services#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What are data management services?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Data management services help businesses organise, maintain, integrate and improve their information. They can include data quality work, cleansing, database changes, migration and integration between business applications.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can a business improve its data quality?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A business can start by identifying inaccurate, incomplete, duplicated and inconsistent records. It can then define data standards, apply validation rules, correct identified problems and review data quality regularly. The right checks depend on the information and how it is used.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between data management and data analytics?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Data management focuses on organising, maintaining and controlling information so it can be used reliably. Data analytics examines information to identify patterns, answer questions and support decisions. Reliable data management provides an important foundation for useful analysis.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you integrate data across CRM and ERP systems?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'CRM and ERP integration may be possible where the systems provide suitable integration methods. The work normally requires reviewing the applications, mapping the information that needs to be exchanged and testing how records move between them. The available options depend on the specific systems.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between data migration and data integration?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Data migration moves information from one system or storage environment to another, often as part of a replacement or upgrade. Data integration connects systems so they can exchange information. A project may require one or both.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does a data management project take?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is no single timeframe for every project. The work depends on the amount and condition of the data, the number of systems involved, integration requirements and the level of testing needed. A realistic delivery plan can be discussed after the requirements have been assessed.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do data management services cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the scope, data volume, existing systems, technical complexity and required deliverables. ClickMasters uses a paid discovery phase to understand the requirements before defining the proposed work and project cost.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the software developed for my project?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You own the software we build for you, subject to the agreed project terms. Third-party software, libraries and external services may have separate licence terms.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// `intro` / `outro` entries are paragraphs; `lead` is the line introducing the bullet list.
const services = [
  {
    title: 'Data Quality Management',
    intro: [
      'Poor-quality data can affect customer records, financial information, operational processes and business reports. We help identify data problems and plan improvements that make information more dependable.',
    ],
    lead: 'Depending on the project, data quality work can include:',
    items: [
      'Reviewing records for missing, inaccurate or inconsistent information.',
      'Identifying duplicate customer, product or business records.',
      'Applying agreed data formats and validation rules.',
      'Checking data for completeness, accuracy, consistency and validity.',
      'Cleansing records based on agreed business rules.',
      'Reviewing data after changes to check that important information has been retained.',
    ],
    outro: [
      'The aim is to reduce avoidable data errors and make information more useful to the people and systems that rely on it.',
    ],
  },
  {
    title: 'Data Integration Services',
    intro: [
      'When business applications operate separately, employees may need to enter the same information more than once. Different systems can also hold conflicting versions of a record.',
      'Data integration connects information across applications so that relevant systems can exchange and use it.',
    ],
    lead: 'Depending on your requirements, integration work may involve:',
    items: [
      'Connecting business applications and databases.',
      'Reviewing how information moves between systems.',
      'Mapping fields and data formats between applications.',
      'Using APIs where supported by the systems involved.',
      'Handling data validation and errors during transfers.',
      'Testing that connected systems exchange the expected information.',
    ],
    outro: [
      <>
        This can help reduce manual data handling and improve consistency across your business applications. For
        related integration requirements, explore our{' '}
        <Link href="/software-development/api-development-integration" className={linkClass}>
          API Development and Integration services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Data Migration Services',
    intro: [
      'Moving information to a new database or application requires careful planning. Records must be mapped correctly, important relationships preserved and the migrated information checked before a new system is relied on.',
    ],
    lead: 'Our data migration work can be scoped around activities such as:',
    items: [
      'Reviewing the source and destination systems.',
      'Assessing data formats, quality and migration requirements.',
      'Mapping existing fields to the new data structure.',
      'Identifying duplicate, incomplete or unsuitable records.',
      'Planning migration and validation activities.',
      'Checking migrated records against agreed requirements.',
      'Supporting the transition from the old system to the new one.',
    ],
    outro: [
      'A suitable migration plan helps reduce disruption and gives your team a clearer understanding of what will move, what needs attention and how the results will be checked.',
    ],
  },
  {
    title: 'Database Design and Management',
    intro: [
      'A database needs to reflect how an application or business process uses information. Poorly planned structures can make data difficult to maintain, connect and retrieve.',
    ],
    lead: 'Database work may include:',
    items: [
      'Reviewing existing database structures and requirements.',
      'Planning data models around application needs.',
      'Organising tables, fields and relationships.',
      'Reviewing data storage and access requirements.',
      'Supporting database changes during application development.',
      'Testing database operations as part of the wider solution.',
    ],
    outro: [
      'The right approach depends on the type of information, the applications involved and the expected use of the database.',
    ],
  },
];

const reasons = [
  {
    title: 'Software development experience',
    text: 'Data management often involves more than the data itself. Applications, databases, integrations and existing business processes all affect how information is stored and used. Our software development background helps us consider these connected requirements.',
  },
  {
    title: 'Work based on your business needs',
    text: 'We begin by understanding the problem you want to solve. This may involve inaccurate records, disconnected applications, an outdated database or a planned system migration. The proposed scope should reflect the actual issue.',
  },
  {
    title: 'Clear technical communication',
    text: 'Data projects can involve complex systems and dependencies. We aim to explain the work in clear language, discuss important decisions and keep requirements understandable throughout the project. For example, field mapping simply means matching fields between systems so that the right information goes to the right place.',
  },
  {
    title: 'A practical approach to data handling',
    text: 'Data changes need to be planned and checked. Activities such as field mapping, validation, testing and migration reviews help identify issues before they affect the wider system.',
  },
  {
    title: 'UK-focused project discussions',
    text: 'ClickMasters is based in London and works with UK businesses. Project discussions can take place remotely.',
  },
];

const processSteps = [
  {
    title: '1. Paid discovery and requirements',
    text: 'We discuss your business processes, current systems and data-related problems. The paid discovery phase helps clarify the requirements, identify dependencies and define a suitable project scope.',
  },
  {
    title: '2. Data and system assessment',
    text: 'We review the relevant information sources, applications and databases within the agreed scope. This helps identify data quality issues, integration needs and migration considerations.',
  },
  {
    title: '3. Solution planning',
    text: 'We define the proposed approach, technical requirements, work stages and expected deliverables. Any important assumptions or dependencies should be discussed before development begins.',
  },
  {
    title: '4. Development and implementation',
    text: 'The agreed solution is developed or implemented. Depending on the project, this may involve data cleansing, database changes, system integration or migration activities.',
  },
  {
    title: '5. Testing and review',
    text: 'We test the relevant functionality and check the results against agreed requirements. For data-related work, this may include validating records, checking data mappings and reviewing information transferred between systems.',
  },
  {
    title: '6. Handover and ongoing work',
    text: 'Once the agreed work is completed and reviewed, we provide the relevant handover information. Any further maintenance, improvements or support can be discussed according to your project requirements and agreement.',
  },
];

const faqs = [
  {
    question: '1. What are data management services?',
    answer:
      'Data management services help businesses organise, maintain, integrate and improve their information. They can include data quality work, cleansing, database changes, migration and integration between business applications.',
  },
  {
    question: '2. How can a business improve its data quality?',
    answer:
      'A business can start by identifying inaccurate, incomplete, duplicated and inconsistent records. It can then define data standards, apply validation rules, correct identified problems and review data quality regularly. The right checks depend on the information and how it is used.',
  },
  {
    question: '3. What is the difference between data management and data analytics?',
    answer:
      'Data management focuses on organising, maintaining and controlling information so it can be used reliably. Data analytics examines information to identify patterns, answer questions and support decisions. Reliable data management provides an important foundation for useful analysis.',
  },
  {
    question: '4. Can you integrate data across CRM and ERP systems?',
    answer:
      'CRM and ERP integration may be possible where the systems provide suitable integration methods. The work normally requires reviewing the applications, mapping the information that needs to be exchanged and testing how records move between them. The available options depend on the specific systems.',
  },
  {
    question: '5. What is the difference between data migration and data integration?',
    answer:
      'Data migration moves information from one system or storage environment to another, often as part of a replacement or upgrade. Data integration connects systems so they can exchange information. A project may require one or both.',
  },
  {
    question: '6. How long does a data management project take?',
    answer:
      'There is no single timeframe for every project. The work depends on the amount and condition of the data, the number of systems involved, integration requirements and the level of testing needed. A realistic delivery plan can be discussed after the requirements have been assessed.',
  },
  {
    question: '7. How much do data management services cost in the UK?',
    answer:
      'The cost depends on the scope, data volume, existing systems, technical complexity and required deliverables. ClickMasters uses a paid discovery phase to understand the requirements before defining the proposed work and project cost.',
  },
  {
    question: '8. Who owns the software developed for my project?',
    answer:
      'You own the software we build for you, subject to the agreed project terms. Third-party software, libraries and external services may have separate licence terms.',
  },
];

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

export default function DataServicesPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dataServicesSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Data Services</span>
          </nav>
        </div>
      </div>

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
              Data Management Services for UK Businesses
            </h1>
            <p className="mt-5 font-heading text-xl md:text-2xl font-semibold leading-snug text-white/90">
              Turn Disorganised Business Data into a Valuable Business Asset
            </p>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              Business data is only useful when it is accurate, organised and accessible. But when information is
              spread across spreadsheets, databases, CRM platforms and business applications, it can become difficult
              to manage. Records may be duplicated, reports may not match, and teams may spend too much time checking
              information instead of using it.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              ClickMasters provides Data Management Services to help UK businesses improve how their information is
              organised, maintained and shared. We can help you address data quality problems, connect business
              systems and plan data improvements around your operational needs.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need to improve existing records, move data from an older system or connect applications,
              the starting point is understanding how your business uses its data.
            </p>
            <p className="mt-8 inline-block rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-body text-base md:text-lg text-white backdrop-blur-sm">
              Arrange a paid discovery call to discuss your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* About ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About ClickMasters</H2>
            <P>
              ClickMasters is a London-based software development company working with businesses across the UK. With
              10+ years of experience, 200+ projects delivered, 50+ clients served and 12+ industries served, we bring
              software development experience to business technology challenges.
            </P>
            <P>
              We understand that data problems are often connected to wider application and system issues. A database
              may need restructuring, two applications may need to share information, or an older system may need to
              be updated without losing important records.
            </P>
            <P>
              Our approach is to understand the systems, information and processes involved before recommending a
              suitable solution. This helps keep the work focused on your business requirements rather than
              introducing technology that you may not need. Where data projects involve AI-related requirements, you
              can also explore our{' '}
              <Link href="/artificial-intelligence-ai" className={linkClass}>
                AI Development services
              </Link>
              .
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Data Management Services</H2>
            <P>
              Our data management work focuses on helping businesses make their information more reliable, connected
              and easier to maintain. The exact scope depends on your existing systems, data condition and project
              requirements.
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
                <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>
                <Bullets items={s.items} />
                {s.outro.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServiceHubLinks parentPath="/data-services" />

      {/* Why Choose ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters</H2>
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
          <H2>Our Process</H2>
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

      {/* Case studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <div className="mt-10 max-w-5xl">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">GovTech Housing Benefits Digital Service</h3>
              <p className={cardText}>
                <em>
                  Related example: this project demonstrates data integration across government systems and data
                  accuracy in a live service. It was not a standalone data-management project.
                </em>
              </p>
              <p className={cardText}>
                <strong className="text-primary">Challenge:</strong> A UK metropolitan local authority processing
                42,000 Housing Benefit claims per year needed to replace a legacy system and connect data across
                government services.
              </p>
              <p className={cardText}>
                <strong className="text-primary">Solution:</strong> ClickMasters built a digital service integrating
                the Housing Benefit API, HMRC PAYE API and VOA Local Housing Allowance Rate API, so claim data could
                move between systems without manual re-entry.
              </p>
              <p className={`${cardText} font-semibold text-primary`}>Reported results:</p>
              <Bullets
                items={[
                  'Housing Benefit API 100% automated.',
                  'Local Housing Allowance accuracy 99.8%.',
                  'Processing time reduced from 28.4 to 11.2 days.',
                  'Digital completion 72.4%, compared with 38% for the legacy service.',
                  'Live at 24 weeks for £128,000 (under the £140,000 budget).',
                ]}
              />
              <p className={cardText}>
                <strong className="text-primary">Case study:</strong>{' '}
                <Link href="/case-studies/govtech-housing-benefits-digital-service" className={linkClass}>
                  View GovTech Housing Benefits Digital Service
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>FAQs</H2>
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">Discuss Your Data Management Project</h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Need to improve how your business manages its data?
          </p>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            <Link
              href="/contact"
              className="font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors"
            >
              Contact ClickMasters
            </Link>{' '}
            to arrange a paid discovery call.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Phone:</strong> +44 7988 576086
            </p>
            <p>
              <strong className="text-white">Email:</strong> sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
