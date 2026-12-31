// app/(landing)/blog/budget-for-custom-software/page.js
// Static blog post: "Budget for Custom Software: Key Cost Factors and Budget Considerations".
// Takes precedence over the dynamic /blog/[id] route for this slug.
// Copy, meta tags and the JSON-LD are kept exactly as supplied.
import Link from 'next/link';

// Same content width as the service pages (e.g. /software-development).
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const POST_URL = 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/budget-for-custom-software';
const TITLE = 'Budget for Custom Software: Key Cost Factors and Budget Considerations';
const META_TITLE = 'Budget for Custom Software: Costs UK Owners Should Know';
const DESCRIPTION =
  'Understand a budget for custom software, with UK price ranges, a real project example, running costs, risks and ownership points for business leaders.';

export const metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: POST_URL },
  openGraph: {
    type: 'article',
    title: META_TITLE,
    description: DESCRIPTION,
    url: POST_URL,
    publishedTime: '2026-12-30',
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: DESCRIPTION,
  },
};

// Used for both the visible FAQs and the FAQPage schema, so they always match.
const faqs = [
  {
    question: 'What is a realistic budget for custom software?',
    answer:
      'It depends on scope. UK market guides run from about £10,000 for a focused MVP to £500,000 or more for enterprise platforms.',
  },
  {
    question: 'Why do development quotations differ?',
    answer:
      'Suppliers may assume different features, integrations, team structures, testing levels and support.',
  },
  {
    question: 'Is an MVP less expensive than a complete application?',
    answer: 'Generally, yes, because an MVP contains only essential functionality.',
  },
  {
    question: 'Is maintenance included in the build price?',
    answer: 'It varies. Software support and maintenance are often billed separately.',
  },
  {
    question: 'Is VAT included in a software quotation?',
    answer: 'A quotation should state whether VAT is included or added.',
  },
  {
    question: 'What is a discovery phase?',
    answer: 'It is an early stage that defines requirements, technical direction and project scope.',
  },
  {
    question: 'How long does custom software development take?',
    answer:
      'A focused first version often takes two to four months. Complex platforms may take six months or longer.',
  },
  {
    question: 'Does fixed pricing prevent extra costs?',
    answer: 'No. Changes in scope and third-party charges may increase expenditure.',
  },
  {
    question: 'Who owns the source code?',
    answer:
      'Ownership depends on the contract. Payment alone does not automatically transfer copyright.',
  },
  {
    question: 'Can the software expand later?',
    answer:
      'Yes. Further features and integrations can be added, usually with additional development cost.',
  },
];

// JSON-LD schema, exactly as supplied.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      headline: 'Budget for Custom Software: Costs Every UK Business Owner Should Know',
      description:
        'Understand a budget for custom software, with UK price ranges, a real project example, running costs, risks and ownership points for business leaders.',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/budget-for-custom-software',
      },
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      inLanguage: 'en-GB',
      author: {
        '@type': 'Organization',
        name: 'Clickmasters',
        url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Clickmasters',
        url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
      },
      articleSection: 'Software Development',
      keywords: [
        'Budget for Custom Software',
        'custom software development cost UK',
        'bespoke software budget',
        'custom software maintenance cost',
      ],
    },
    {
      '@type': 'BreadcrumbList',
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
          name: 'Blog',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Budget for Custom Software',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/budget-for-custom-software',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

const investmentStages = [
  ['Discovery:', 'Requirements, user roles and technical planning.'],
  ['Design:', 'User journeys, wireframes and interfaces.'],
  ['Development:', 'Frontend, backend, database and integrations.'],
  ['Testing:', 'Functionality, security, performance and accessibility.'],
  ['Deployment:', 'Hosting setup, data migration and handover.'],
];

const budgetHead = ['Project Type', 'Typical Scope', 'UK Market Guide', 'Clickmasters Starting Price'];
const budgetRows = [
  ['MVP', 'Essential features for first users', '£10,000 to £50,000', 'From £8,000'],
  ['Custom application', 'Several roles and integrations', '£30,000 to £150,000', 'From £25,000'],
  ['Enterprise platform', 'Complex workflows and data', '£120,000 to £500,000+', 'From £60,000'],
];

const caseStudyResults = [
  ['£130,000:', 'Agreed fixed-price budget.'],
  ['£122,000:', 'Actual project cost.'],
  ['20 weeks:', 'Time to go live.'],
  ['3.4 days to 4.2 hours:', 'Change in purchase order processing time.'],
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
  return (
    <h3 className="font-heading mt-10 text-xl md:text-2xl font-semibold tracking-tight text-primary">
      {children}
    </h3>
  );
}

function P({ children }) {
  return <p className="mt-5 font-body text-lg leading-8 text-slate-600">{children}</p>;
}

function LabelList({ items }) {
  return (
    <ul className="mt-5 list-disc space-y-3 pl-6 font-body text-lg leading-8 text-slate-600 marker:text-accent">
      {items.map(([label, text]) => (
        <li key={label}>
          <strong className="font-semibold text-primary">{label}</strong> {text}
        </li>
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
                  key={head[i]}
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

export default function BudgetForCustomSoftwarePage() {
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
            <span className="font-medium text-white">Budget for Custom Software</span>
          </nav>
          <h1 className="mt-6">{TITLE}</h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 font-body text-base text-white/90">
            <span>By Clickmasters</span>
            <span aria-hidden>•</span>
            <time dateTime="2026-12-30">30 December 2026</time>
          </div>
        </div>
      </section>

      <article className="bg-linear-to-b from-white to-slate-50 py-16 md:py-24">
        <div className={WIDE}>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-lg">
            {/* Intro */}
            <p className="font-body text-xl leading-relaxed text-text-body">
              For business owners, CEOs and decision-makers, approving custom software is a financial commitment
              as much as a technical one. The budget influences project scope, delivery stages, ongoing
              obligations and commercial expectations.
            </p>
            <P>
              A custom software budget covers more than programming. It brings together the cost of defining,
              designing, building and testing an application, along with the expense of keeping it secure and
              useful after release.
            </P>

            <H2>What Is a Budget for Custom Software?</H2>
            <P>
              A budget for custom software is the amount an organisation allocates to an application developed
              around its own processes, users and objectives. It is often described as a bespoke software budget.
            </P>
            <P>
              Unlike a subscription product, where development costs are shared across many customers, custom
              software is funded by the organisation commissioning it. The result may be a CRM, booking platform,
              customer portal, reporting dashboard or operational system.
            </P>

            <H2>Why the Budget Matters to Business Leaders</H2>
            <P>
              Software spending reaches beyond the IT department. Finance teams look at cash flow and accounting
              treatment, operations teams feel the effect on daily work, and directors weigh the return against
              other priorities. A clearly stated budget gives these groups a shared picture of what is being
              funded, what sits outside it and when money is likely to be paid.
            </P>

            <H2>Budget, Estimate and Quotation: Key Differences</H2>
            <P>
              These terms are often used together, but they mean different things. A budget is the amount the
              business is prepared to spend. An estimate is a supplier&apos;s early view of likely cost, based on
              limited information. A quotation is a priced offer for a described scope, usually with stated
              assumptions, exclusions and payment terms.
            </P>
            <P>
              The distinction matters when figures are reported to a board or finance team. An early estimate can
              move considerably once requirements, integrations and data have been examined, while a quotation
              gives a firmer basis for approval.
            </P>

            <H2>What Does the Investment Include?</H2>
            <P>A custom software development budget normally reflects several connected stages:</P>
            <LabelList items={investmentStages} />
            <P>
              Proposals do not always include the same items, so two similar totals may represent different levels
              of work.
            </P>

            <H2>Custom Software Budget Ranges in the UK</H2>
            <Table head={budgetHead} rows={budgetRows} />
            <P>
              Market figures are drawn from UK agency guides published in 2026. Starting prices are entry points
              rather than fixed quotations.
            </P>

            <H2>How Development Costs and Timelines Differ</H2>
            <P>
              An MVP concentrates on the essential features needed by its first users, so it generally involves
              less design, engineering and testing than a complete platform. Clickmasters lists typical timelines
              of 8 to 16 weeks for an MVP and 3 to 6 months for the first release of a custom application.
              Enterprise timelines are confirmed during discovery.
            </P>
            <P>
              Cost and time are related but not identical. A small project with a difficult integration may need
              more specialist effort than a larger application built from familiar features.
            </P>

            <H2>A Real UK Software Development Example</H2>
            <P>
              A published Clickmasters case study describes a B2B procurement platform for a UK manufacturing
              group with 28 operating companies. The work included SAP integration, approval controls, supplier
              onboarding and a group-wide spending dashboard.
            </P>
            <P>The case study reports the following:</P>
            <LabelList items={caseStudyResults} />
            <P>
              These figures belong to one project with its own requirements. They are not a price benchmark for
              every procurement system.
            </P>

            <H2>Factors That Shape Development Costs</H2>
            <P>
              The number of features is only one influence. Integrations with accounting, payment or ERP systems
              add technical work. Multiple user roles require separate permissions and testing. Existing records
              may need cleaning before migration.
            </P>
            <P>
              Compliance also matters. Businesses handling personal information must consider UK GDPR, while
              regulated sectors may face further obligations. Team seniority, location and delivery timescale
              affect the figure too.
            </P>
            <P>
              Some investments are also larger than planned. Research by McKinsey and the University of Oxford
              found that IT projects above $15 million ran 45% over budget on average, although most smaller
              business projects operate at a very different scale.
            </P>

            <H2>Ongoing Costs After Launch</H2>
            <P>
              Software expenditure continues after deployment. UK agency guides commonly place annual software
              maintenance at 15% to 25% of the original build cost. On a £50,000 application, that equals £7,500
              to £12,500 a year.
            </P>
            <P>
              Hosting, third-party licences, payment fees, messaging services and new features may be charged
              separately. Internal staff time for decisions, testing and training is another business cost.
            </P>

            <H2>Business Risks and Commercial Considerations</H2>
            <P>
              An unclear project scope can lead to changes, delays and additional charges. A very low quotation
              may exclude testing, support or data migration.
            </P>
            <P>
              Pricing structure affects risk. A fixed price links a fee to an agreed scope. Time and materials
              follows the work completed, so the final total can change. Phased delivery separates investment into
              defined stages.
            </P>
            <P>
              VAT, normally 20%, can affect cash flow where a quotation excludes it. Tax and accounting treatment
              may differ between capital and revenue expenditure, which is a matter for an accountant.
            </P>
            <P>
              Ownership belongs in the commercial agreement. Source code, intellectual property, hosting accounts,
              licences and documentation all influence the long-term value of the investment.
            </P>

            <H2>The Role of Custom Software Development</H2>
            <P>
              Custom software development gives organisations an application shaped around the way they operate.
              The right level of investment depends on the deliverable, whether that is an early product or a
              complete business platform.
            </P>
            <P>
              Clickmasters provides software development services covering MVPs, custom applications and enterprise
              platforms. Further company information is available from Clickmasters.
            </P>

            <H2>Frequently Asked Questions</H2>
            {faqs.map((faq, i) => (
              <section key={faq.question}>
                <H3>{`${i + 1}. ${faq.question}`}</H3>
                <P>{faq.answer}</P>
              </section>
            ))}

            <H2>Conclusion</H2>
            <P>
              A budget for custom software represents the full commitment behind an application, not simply its
              build price. Scope, integrations, maintenance, VAT and ownership all affect what a business pays and
              receives. Understanding these elements gives leaders clearer expectations before approving an
              investment.
            </P>
            <P>
              As a{' '}
              <Link href="/" className={linkClass}>software development company in the UK</Link>, Clickmasters
              provides{' '}
              <Link href="/software-development" className={linkClass}>software development services</Link>{' '}
              covering MVPs, custom applications and enterprise platforms.
            </P>
          </div>
        </div>
      </article>
    </main>
  );
}
