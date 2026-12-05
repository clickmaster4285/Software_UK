// app/(landing)/blog/crm-software-development-build-or-buy/page.js
// Static blog post: "CRM Software Development: Should Your Business Build or Buy?".
// Takes precedence over the dynamic /blog/[id] route for this slug.
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { FaqSection } from '@/components/landing/main-service/FaqSection';

// Same content width as the service pages (e.g. /software-development).
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
// The site runs with Next's default trailingSlash: false, so
// /blog/crm-software-development-build-or-buy/ 308-redirects here; the canonical and
// og:url point at the URL that actually answers 200 (same as other pages).
const POST_URL = `${SITE}/blog/crm-software-development-build-or-buy`;
const SCHEMA_URL = `${SITE}/blog/crm-software-development-build-or-buy/`;
const TITLE = 'CRM Software Development: Should Your Business Build or Buy?';
const META_TITLE = 'CRM Software Development: Build or Buy? | Clickmasters';
const DESCRIPTION =
  'CRM software development for UK businesses: build a custom CRM or buy off-the-shelf? Costs, ownership, integrations and the decision for business owners.';

export const metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: POST_URL },
  openGraph: {
    type: 'article',
    title: META_TITLE,
    description: DESCRIPTION,
    url: POST_URL,
    publishedTime: '2026-12-05',
  },
};

// FAQ questions and answers, word for word. The site's FaqSection numbers
// each item (01–08) itself.
const faqs = [
  {
    question: 'What is CRM software development?',
    answer:
      "It is the design and build of a CRM system around one business's processes, data and users, rather than a standard product for every business.",
  },
  {
    question: 'Is a custom CRM worth the cost for a small business?',
    answer:
      'When the customer process wins clients, or licence spending keeps rising. A standard process and small team suit buying better.',
  },
  {
    question: 'What does a custom CRM cost?',
    answer:
      'Cleveroad via Rework: $50,000–$150,000 or more (about £38,500–£115,500), plus $5,000–$20,000 a year in maintenance (about £3,850–£15,400). Dotsquares: $30,000–$200,000 (about £23,100–£154,000). Clickmasters custom application development starts at £25,000.',
  },
  {
    question: 'Can a bought CRM and a custom system work together?',
    answer:
      'Yes: a bought product carries standard work, a built component carries the distinctive process, linked by an integration agreed before launch.',
  },
  {
    question: 'Who owns the data in a CRM system?',
    answer:
      'The business stays responsible under UK GDPR on either route. In a bought product, a vendor processes and stores data under its terms; in a built system, hosting and records follow the contract.',
  },
  {
    question: 'Which route gives value fastest: build or buy?',
    answer:
      'Buying, within days or weeks. Building takes months, giving value through fit and contract ownership. A hybrid sits between.',
  },
  {
    question: 'How long does it take to build a custom CRM?',
    answer:
      'A first version takes 10–16 weeks, a full platform 16–24 weeks, and an enterprise build 24–36 weeks, based on the ranges in this guide.',
  },
  {
    question: 'Can a custom CRM connect to our existing software?',
    answer: 'Yes. A built system connects directly to accounts, email, website forms and payments.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Clickmasters',
      url: `${SITE}/`,
      email: 'sales@clickmasterssoftwaredevelopmentcompany.co.uk',
      telephone: '+44 7988 576086',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'London',
        addressCountry: 'GB',
      },
    },
    {
      '@type': 'BlogPosting',
      '@id': `${SCHEMA_URL}#blogposting`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': SCHEMA_URL },
      headline: TITLE,
      description: DESCRIPTION,
      url: SCHEMA_URL,
      inLanguage: 'en-GB',
      datePublished: '2026-12-05',
      dateModified: '2026-12-05',
      author: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Clickmasters' },
      publisher: { '@type': 'Organization', '@id': `${SITE}/#organization` },
      articleSection: 'Software Development',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog/` },
        { '@type': 'ListItem', position: 3, name: TITLE, item: SCHEMA_URL },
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

const routes = [
  ['Buy', 'Low: setup and migration', 'Per-user licences, rising with headcount', 'Days to weeks'],
  [
    'Build',
    '$50,000–$150,000 or more (about £38,500–£115,500) (Cleveroad via Rework)',
    '$5,000–$20,000 or more in maintenance (about £3,850–£15,400)',
    'Months',
  ],
  ['Hybrid', 'Mid: licences plus targeted build', 'Fewer licences plus support', 'Weeks to months'],
];

const sources = [
  ['Full Scale, Custom CRM Development Cost in 2026', 'https://fullscale.io/blog/how-to-build-a-custom-crm/'],
  [
    'Rework, CRM Build vs Buy (Cleveroad figures)',
    'https://resources.rework.com/guides/choosing-software/crm-build-vs-buy',
  ],
  [
    'Dotsquares, Custom CRM Development Cost',
    'https://www.dotsquares.com/press-and-events/tech/custom-crm-development-cost',
  ],
  [
    'Clickmasters, Software Development Services',
    'https://clickmasterssoftwaredevelopmentcompany.co.uk/software-development',
  ],
  ['Salesforce, Sales Cloud Pricing (UK)', 'https://www.salesforce.com/uk/sales/pricing/?bc=HL'],
];

const linkClass = 'font-medium text-accent underline underline-offset-4 hover:opacity-80';

function H2({ children }) {
  return (
    <h2 className="font-heading mt-14 first:mt-0 text-2xl md:text-3xl font-bold tracking-tight text-primary">
      {children}
    </h2>
  );
}

function P({ children }) {
  return <p className="mt-5 font-body text-lg leading-8 text-slate-600">{children}</p>;
}

function List({ children }) {
  return (
    <ul className="mt-5 list-disc space-y-3 pl-6 font-body text-lg leading-8 text-slate-600 marker:text-accent">
      {children}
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

export default function CrmSoftwareDevelopmentBuildOrBuyPage() {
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
            <Calendar className="h-4 w-4" aria-hidden />
            <time dateTime="2026-12-05">5 December 2026</time>
          </p>
        </div>
      </section>

      <article>
      <div className="bg-linear-to-b from-white to-slate-50 py-16 md:py-24">
        <div className={WIDE}>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-lg">
            {/* Intro */}
            <p className="font-body text-xl leading-relaxed text-text-body">
              Customer relationships decide repeat business, referrals and cash flow, yet many UK firms still
              track them in spreadsheets and inboxes. A CRM system brings contacts, enquiries, quotes, orders and
              service history into one record. UK searches for crm software run at about 8,100 a month (Source:
              DataForSEO, 11 November 2026, via Visilay), up 28% year on year (Source: Ahrefs Keywords Explorer,
              UK, September 2026, via Lekker Marketing). Ahrefs&apos; own average is about 9,800 a month; tools
              differ, and 8,100 is the DataForSEO 12-month average.
            </p>
            <P>
              For an owner, this is a value decision, not a software purchase. Buying rents a product and asks
              the business to adapt; building creates a system around the business. Clickmasters is a
              London-based software development company, and its{' '}
              <Link href="/software-development" className={linkClass}>software development services</Link>{' '}
              include CRM systems built for one firm&apos;s processes.
            </P>

            <H2>What a CRM Is for a Business Owner</H2>
            <P>
              A CRM, or customer relationship management system, is the central record of every customer and
              prospect: contact details, enquiries, quotes, pipeline stages, orders and service history.
            </P>
            <P>
              Its value: a live pipeline view, follow-up discipline, and reporting without spreadsheet work.
            </P>

            <H2>Buy: Off-the-Shelf CRM</H2>
            <P>
              Buying means a subscription product such as Salesforce, HubSpot or Microsoft Dynamics 365, live
              within days or weeks, with proven features, updates and security held by the vendor.
            </P>
            <P>
              Limits grow over time: the business adapts to the product, pays for unused features, and adds
              modules and consultants. Licence cost rises per user, and exit depends on the vendor&apos;s
              contract, available export tools and any applicable fees for data export and migration.
            </P>

            <H2>Build: A Custom CRM</H2>
            <P>
              Building means CRM software development around one business: its pipeline stages, quoting rules,
              approval steps, documents and reports. The aim is to include the features the business needs
              without paying for unused modules, and it connects directly to systems in use.
            </P>
            <P>
              Cost starts higher. Cleveroad via Rework: $50,000–$150,000 or more (about £38,500–£115,500), plus
              maintenance $5,000–$20,000 or more a year (about £3,850–£15,400). Dotsquares: $30,000–$200,000
              (about £23,100–£154,000). A custom CRM avoids a vendor CRM seat licence, although hosting,
              maintenance and third-party services may still involve recurring costs.
            </P>
            <P>
              These are published estimates from US-dollar sources, converted into GBP — not standard UK CRM
              development prices.
            </P>

            <H2>The Third Path: A Hybrid CRM</H2>
            <P>
              A hybrid CRM keeps a bought product for standard work and builds only the distinctive part: a
              quoting engine or a renewals process.
            </P>
            <P>
              Two systems must exchange data, stay in step, and agree fault responsibility before launch.
            </P>
            <P>
              A fourth route is a low-code or no-code CRM platform, which sits between buying and fully custom
              development: the business configures standard building blocks instead of writing code. It suits a
              business that needs more flexibility than an off-the-shelf product but cannot justify a full
              custom build.
            </P>

            <H2>Cost Over Three Years</H2>
            <P>
              A fair comparison should run over 36 months, including migration, integrations, licences,
              development and ongoing support. The following example uses published starting estimates and
              excludes additional costs such as add-ons, consultants, hosting and internal staff time. Whether
              building pays off depends on the number of users, the subscription tier, the development cost and
              the ongoing engineering support — there is no single spending threshold that fits every business.
              GBP conversions use 1 USD = £0.77 (1 GBP = 1.2986 USD, central-bank reference rate, 4 December
              2026, WaveRate, Frankfurter project); they are conversions, not vendor quotes. Vendor list prices
              (November 2026): Salesforce Core £156, Advanced £316, Max £440 per user per month, billed annually
              (Salesforce UK list prices); HubSpot Professional £81, Enterprise £155 per seat per month, billed
              annually, excluding VAT (HubSpot UK list prices); Dynamics 365 Sales Professional £50.00,
              Enterprise £80.70, Premium £115.30 per user per month, paid yearly, excluding VAT (Microsoft UK
              list prices).
            </P>
            <P>
              RaftLabs ranges via Full Scale: first version $40,000–$80,000 (about £30,800–£61,600, 10–16
              weeks); full platform $80,000–$120,000 (about £61,600–£92,400, 16–24 weeks); enterprise $120,000
              and up (about £92,400 and up, 24–36 weeks). Support takes 2–3 offshore developers, roughly
              $150,000–$220,000 a year (about £115,500–£169,400) at Full Scale rates, or $200,000–$400,000 a year
              (about £154,000–£308,000) all in at most mid-to-large enterprises (Source: Full Scale, 2026). These
              are staffing-cost examples based on developer rates, not a fixed maintenance budget for every
              custom CRM. The lower maintenance estimate represents a basic ongoing support allowance. Dedicated
              developer teams are a separate staffing arrangement and can cost considerably more. The table
              gives the shape of each route.
            </P>
            <Table head={['Route', 'Upfront cost', 'Yearly cost', 'Time to first value']} rows={routes} />
            <P>
              As an illustration, 10 users on Salesforce Core at £156 per user per month costs £18,720 a year, or
              £56,160 over three years, before add-ons and consultants. A custom build at £38,500–£115,500 plus
              £3,850–£15,400 a year in maintenance costs £50,050–£161,700 over three years.
            </P>

            <H2>Ownership, Data and Integrations</H2>
            <P>
              A custom CRM does not automatically give the business code ownership. Written intellectual
              property assignment, repository access and hosting must be clear in the contract before the build
              starts. A bought CRM is rented: code, roadmap and terms belong to the vendor. Customer data is
              different: the business keeps its rights over its customer records on either route — what is
              rented is the software, not the data.
            </P>
            <P>
              Clickmasters publishes &apos;You own everything we build&apos;, and that must still be written into
              the contract as intellectual property assignment, repository access and hosting. A built system
              connects directly to accounts, email, website forms and payments.
            </P>

            <H2>Security and UK GDPR</H2>
            <P>
              A CRM holds personal data: names, contact details and purchase history. UK GDPR and the Data
              Protection Act 2018 apply on either route. On either route, the business must define controller
              and processor roles, contractual terms, security measures and incident procedures. Buying a
              product does not transfer data protection responsibility to the vendor, and building one does not
              automatically keep it all with the business.
            </P>
            <P>
              Both routes need role-based access, encryption, audit logs, backups and deletion rules, plus
              independent testing, and assurance measures such as Cyber Essentials or ISO/IEC 27001
              certification where the business, contract or risk requires them.
            </P>

            <H2>The Decision: Five Checks for a Business Owner</H2>
            <P>Five checks settle the decision:</P>
            <List>
              <li>Process fit: standard, or the reason customers choose this business.</li>
              <li>Three-year cost: licences, add-ons, consultants against build plus maintenance.</li>
              <li>Data and exit: control stays with the business; records survive system change.</li>
              <li>Integrations: essential systems connect without retyping or paid workarounds.</li>
              <li>Adoption: entry simple enough that records stay complete.</li>
            </List>

            <H2>Clickmasters: A Worked Example</H2>
            <P>
              Clickmasters Experience: 200+ projects delivered, 50+ clients served, 10+ years of experience
              (Source: Clickmasters software development services page). Named custom business-system projects:
              AI-Powered Document Intelligence for a UK law firm, Open Banking AISP Platform for a UK FinTech
              startup, GovTech Local Authority Housing Benefits Digital Service, AI Wound Assessment Platform for
              UK community nursing. These are custom software projects, not CRM case studies.
            </P>
            <P>
              Published starting prices:{' '}
              <Link href="/software-development/mvp-development" className={linkClass}>MVP development</Link>{' '}
              from £8,000,{' '}
              <Link href="/software-development/custom-software-development" className={linkClass}>
                custom application development
              </Link>{' '}
              from £25,000, enterprise platform development from £60,000 (Source: Clickmasters software
              development services page). These are general software development starting prices, not fixed
              prices for CRM projects. Final CRM costs depend on the agreed features, integrations and project
              scope. Work runs from discovery and design through development reviews, testing, launch and
              support, with delivery milestones agreed for the project.
            </P>
          </div>

          {/* Discuss Your Project */}
          <section className="relative mt-16 overflow-hidden rounded-[3rem] bg-primary p-10 md:p-16 text-white">
            <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-heading text-3xl md:text-4xl font-bold">Discuss Your Project</h2>
              <p className="mt-6 font-body text-lg leading-8 text-white/80">
                Clickmasters offers a paid discovery call. Bring the current process, user numbers, systems a CRM
                must connect to, and where a standard product stops fitting. Email{' '}
                <a
                  href="mailto:sales@clickmasterssoftwaredevelopmentcompany.co.uk"
                  className="font-semibold text-white underline underline-offset-4 break-all hover:opacity-80"
                >
                  sales@clickmasterssoftwaredevelopmentcompany.co.uk
                </a>{' '}
                or call{' '}
                <a
                  href="tel:+447988576086"
                  className="font-semibold text-white underline underline-offset-4 hover:opacity-80"
                >
                  +44 7988 576086
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* FAQs — the site's standard FAQ section, as on /software-development */}
      <FaqSection faqs={faqs} title="Frequently Asked Questions" subtitle={null} showActions={false} />

      <div className="bg-linear-to-b from-white to-slate-50 py-16 md:py-24">
        <div className={WIDE}>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-lg">
            <H2>Conclusion</H2>
            <P>
              Buying suits a standard process, a small team and speed. Building suits a process that wins
              customers, data under control, and licence spending that no longer makes sense. The hybrid suits
              businesses between those points.
            </P>

            <H2>Sources</H2>
            <List>
              {sources.map(([label, url]) => (
                <li key={url}>
                  {label} —{' '}
                  <a href={url} target="_blank" rel="noopener noreferrer" className={`${linkClass} break-all`}>
                    {url}
                  </a>
                </li>
              ))}
            </List>
          </div>
        </div>
      </div>
      </article>
    </main>
  );
}
