// app/(landing)/blog/what-is-custom-software-development/page.js
// Static blog post: "What Is Custom Software Development?".
// Takes precedence over the dynamic /blog/[id] route for this slug.
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { FaqSection } from '@/components/landing/main-service/FaqSection';

// Same content width as the service pages (e.g. /software-development).
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
// The site runs with Next's default trailingSlash: false, so
// /blog/what-is-custom-software-development/ 308-redirects here; the canonical and
// og:url point at the URL that actually answers 200 (same as other pages).
const POST_URL = `${SITE}/blog/what-is-custom-software-development`;
const TITLE = 'What Is Custom Software Development?';
const META_TITLE = 'What Is Custom Software Development? | Clickmasters';
const DESCRIPTION =
  'Custom software development in the UK: types, costs, security, ownership, AI and cloud options for business owners building owned software.';

export const metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: POST_URL },
  openGraph: {
    type: 'article',
    title: META_TITLE,
    description: DESCRIPTION,
    url: POST_URL,
    publishedTime: '2026-12-04',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization',
      name: 'Clickmasters',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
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
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/what-is-custom-software-development/#blogposting',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/what-is-custom-software-development/',
      },
      headline: 'What Is Custom Software Development?',
      description:
        'Custom software development in the UK: types, costs, security, ownership, AI and cloud options for business owners building owned software.',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/what-is-custom-software-development/',
      inLanguage: 'en-GB',
      datePublished: '2026-12-04',
      dateModified: '2026-12-04',
      author: {
        '@type': 'Organization',
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization',
        name: 'Clickmasters',
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization',
      },
      about: [
        { '@type': 'Thing', name: 'Custom software development' },
        { '@type': 'Thing', name: 'UK software industry' },
      ],
      keywords:
        'custom software development, custom software development UK, custom software development, software development company UK, UK software industry',
      articleSection: 'Software Development',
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
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'What Is Custom Software Development?',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/what-is-custom-software-development/',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What Is Custom Software Development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Custom software development is the design and build of software for one organisation's own processes, data and users, instead of adapting a product built for everyone. It covers requirements, design, development, testing, launch and support, and it produces owned systems such as CRMs, ERPs, booking systems, portals, apps and SaaS products built around the way that business works.",
          },
        },
        {
          '@type': 'Question',
          name: 'What should I prepare before contacting a software company?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A short brief covering the business problem, who will use the software, must-have features for launch, systems it must connect to, the data it will hold, your budget range and your target date. You do not need a technical specification at this stage.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between custom software and off-the-shelf software?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Off-the-shelf software is built for the average business and makes the business adapt to it. Custom software is built for one business and follows its own processes, data and users.',
          },
        },
        {
          '@type': 'Question',
          name: 'What does custom software cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cost depends on scope, user roles, integrations and compliance needs. Clickmasters publishes starting prices of £8,000 for MVP development, £25,000 for custom application development and £60,000 for enterprise platform development.',
          },
        },
        {
          '@type': 'Question',
          name: 'Should I choose fixed price or time and materials?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Fixed price suits a stable, well-defined scope because the fee is agreed in advance. Time and materials suits work whose scope will evolve, because you pay for the time used. Many projects use fixed price for a defined first phase, then time and materials afterwards.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns software built for a client?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Copyright belongs first to its author or employer. It passes to the client through a written assignment, or is licensed on stated terms, so ownership, repository access and hosting accounts should be agreed before work starts.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which security and compliance checks should I ask about?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ask about UK GDPR and Data Protection Act 2018 compliance by design, role-based access, encryption, OWASP Top 10 testing, Cyber Essentials or ISO/IEC 27001 certification, and accessibility testing to WCAG 2.2 AA, the current benchmark — the UK public sector accessibility regulations require WCAG 2.1 AA.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is Clickmasters based?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Clickmasters is based in London and works with organisations across England, Scotland, Wales and Northern Ireland.',
          },
        },
      ],
    },
  ],
};

const faqs = schema['@graph'][3].mainEntity.map((q) => ({
  question: q.name,
  answer: q.acceptedAnswer.text,
}));

const softwareTypes = [
  ['Packaged product vendor', 'Builds ready-made software sold to many organisations', 'Your process is standard and the tool already fits it'],
  ['SaaS provider', 'Hosts software online for a subscription', 'You want to rent, not own, and can work their way'],
  ['Custom software developer', "Builds to one client's requirements", 'Your workflow is unusual or is your advantage'],
  ['Consultancy and integrator', 'Advises and connects existing systems', 'The systems exist but do not work together'],
  ['IT services provider', 'Hosting and managed support', 'You need running and support more than building'],
];

const pricingModels = [
  ['Fixed price', 'Agreed scope for an agreed fee', 'Stable, well-defined projects'],
  ['Time and materials', 'Billing for hours or days worked', 'Scope that will evolve as you learn'],
  ['Dedicated team', 'Named engineers working only for you', 'Long-running product development'],
  ['Retainer', 'Recurring fee for maintenance and updates', 'Software already in live use'],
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
      <table className="w-full min-w-[640px] border-collapse text-left font-body text-base">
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

export default function WhatIsCustomSoftwareDevelopmentPage() {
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
            <time dateTime="2026-12-04">4 December 2026</time>
          </p>
        </div>
      </section>

      <article>
      <div className="bg-linear-to-b from-white to-slate-50 py-16 md:py-24">
        <div className={WIDE}>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-lg">
            {/* Intro */}
            <p className="font-body text-xl leading-relaxed text-text-body">
              Custom software development is the design and build of software for one organisation&apos;s own
              processes, data and users, instead of a product built for everyone. The software is made around
              the way that business already works, rather than making the business change to fit the software.
              It covers the full work behind that build: defining the requirements, designing the system,
              writing and testing the code, launching it in stages, and supporting it after launch.
            </p>
            <P>
              For a UK business owner, that definition matters in practical terms. Custom software development
              is what produces owned systems such as CRMs, ERPs, booking systems, quoting tools, customer
              portals, mobile apps and SaaS products, built for one business, connected to its existing
              systems, and covered by clear rules on cost, security and ownership. This guide answers the
              question in full, in eight steps in order: what it is, what types exist, what it includes, what
              it costs, and which checks on evidence, security, pricing and ownership define a proper custom
              build.
            </P>

            <H2>Define Your Requirements Before You Contact Anyone</H2>
            <P>
              Custom software development starts with the problem, not the technology. Because the software is
              built for one business, that business first defines what is not working today, who will use the
              new software, and what it must do on day one. A short written brief makes every quote you receive
              comparable, because each company is pricing the same job.
            </P>
            <List>
              <li>The business problem: the process, cost or delay the software must fix.</li>
              <li>The users: staff, customers or both, and how many of each.</li>
              <li>Must-have features for launch, and features that can wait.</li>
              <li>Systems it must connect to, such as your CRM, accounts package or payment provider.</li>
              <li>Data it will hold, especially personal data, and any rules your sector adds.</li>
              <li>Your budget range and the date you need it live.</li>
            </List>
            <P>
              You do not need a technical specification at this stage. You need enough clarity that a good
              company can ask you sharp questions — and a weak one cannot hide behind a generic proposal.
            </P>

            <H2>Decide Between Custom Software and Off-the-Shelf Software</H2>
            <P>
              What custom software development is becomes clearest against the alternatives. &quot;Software&quot;
              covers very different products. A packaged vendor sells the same tool to everyone; a custom
              software developer builds to one client&apos;s requirements. That difference in type decides whether
              you own a system built for your business, or rent a standard product. Decide which model fits your
              job before you compare prices, then compare three to five firms properly rather than skimming
              twenty websites.
            </P>
            <Table head={['Type', 'What it does', 'Choose it when']} rows={softwareTypes} />
            <P>
              Most readers of this guide need the third row. The services behind it are set out on the{' '}
              <Link href="/software-development" className={linkClass}>software development services page</Link>,
              which also covers SaaS products, MVPs and enterprise platforms. Link the type you need to the
              brief you wrote in Define Your Requirements Before You Contact Anyone before you compare prices.
            </P>

            <H2>Map Your Workflows, Users and Systems</H2>
            <P>
              At its core, custom software development is the mapping of real workflows, users and systems into
              software. Custom software earns its cost when it follows your real work. Map the process as it
              happens today, not as it should happen in theory. Who starts it, who approves it, what data moves
              between steps, and where does it stall? A company that asks for this map before it quotes is doing
              the job properly.
            </P>
            <P>
              Workflows to map: quoting, booking, ordering, delivery, invoicing, reporting, and customer
              service. Users to name: staff roles, customers, suppliers, and managers who need reports. Systems
              to list: your CRM, accounts package, stock system, payment provider, and any spreadsheets that hold
              live data. Gaps to note: copy-and-paste between systems, duplicate entry, and reports built by hand
              each month.
            </P>
            <P>
              If a company quotes without this map, it is pricing a guess. Ask it to walk through one of your
              workflows in its own words before you accept the price.
            </P>

            <H2>Check Portfolio, Case Studies and References</H2>
            <P>
              Look for evidence, not adjectives. Words such as &quot;experienced&quot;, &quot;trusted&quot; and
              &quot;industry-leading&quot; cost nothing to write. Published case studies, demonstrations of finished
              applications, technical explanations and verifiable client feedback show what a company has
              actually delivered.
            </P>
            <List>
              <li>Ask for two projects like yours, and what problem each one solved.</li>
              <li>Ask who built them: the team in front of you, or someone else?</li>
              <li>Ask for a client you can speak to, not only logos on a page.</li>
              <li>Check the work is live and still in use, not only launched.</li>
            </List>
            <P>
              If a company cannot show relevant work, it may still be capable — but the risk is yours, and the
              price should reflect that. Clickmasters publishes case work across financial services, public
              services, healthcare and legal technology, including an AI-powered document intelligence solution
              for a UK law firm, an Open Banking AISP platform for a UK FinTech startup, a GovTech housing
              benefits service for a UK local authority, and an AI wound assessment platform for UK community
              nursing.
            </P>

            <H2>Assess the Delivery Process and Communication</H2>
            <P>
              Ask the company to walk you through a project from first call to launch, in order. A clear
              process is easy to describe: discovery and requirements, solution design with wireframes or a
              prototype you can test, development in short sprints with working software shown regularly,
              testing, a staged launch, then support. Vague answers at this stage become missed deadlines
              later.
            </P>
            <List>
              <li>Who is your named contact, and how often do you see progress?</li>
              <li>How are changes handled, and what do they cost?</li>
              <li>What is tested before launch: function, security, accessibility?</li>
              <li>What happens if a launch date slips — who tells you, and when?</li>
            </List>
            <P>
              You should also meet the people who will write the code, or at least the lead engineer. If every
              conversation is with a salesperson, note that. With Clickmasters, you work directly with the
              engineers writing your code, and working software is demonstrated every two weeks in sprints.
            </P>

            <H2>Check Security, Compliance and Accessibility</H2>
            <P>
              Security is not a feature to add at the end. The Cyber Security Breaches Survey 2025/26 found
              that 43% of UK businesses identified a breach or attack in the previous 12 months, so ask how the
              company builds before you ask what it builds. The answers should name specific practices, not
              reassurance.
            </P>
            <List>
              <li>
                UK GDPR and the Data Protection Act 2018, as amended by the Data (Use and Access) Act 2025: data
                protection by design, and where personal data is hosted and processed. The regulator&apos;s
                expectations are set out in the ICO&apos;s UK GDPR guidance.
              </li>
              <li>
                Access and storage: role-based access, encryption in transit and at rest, audit logs, retention
                and deletion rules.
              </li>
              <li>Testing against the OWASP Top 10 before launch.</li>
              <li>
                Certifications buyers commonly request: Cyber Essentials or Cyber Essentials Plus, and ISO/IEC
                27001.
              </li>
              <li>
                Accessibility tested against WCAG 2.2 Level AA, the current accessibility benchmark. The UK
                Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018
                require WCAG 2.1 Level AA for UK public sector websites and mobile applications, so testing to
                WCAG 2.2 AA goes beyond the regulatory requirement. Private-sector organisations may also use
                WCAG 2.2 AA as a benchmark for accessible digital products.
              </li>
            </List>
            <P>
              Ask who is responsible for what. The agreement should state which security duties sit with the
              developer and which remain with you once the software is live.
            </P>

            <H2>Compare Pricing Models and Total Cost</H2>
            <P>
              Compare the model as well as the number. The same project can be quoted four ways, and each model
              puts the risk of change in a different place.
            </P>
            <Table head={['Model', 'What it means', 'Best for']} rows={pricingModels} />
            <P>
              For a like-for-like comparison, use published starting prices where a company gives them.
              Clickmasters publishes its starting prices openly: MVP development from £8,000, custom
              application development from £25,000 and enterprise platform development from £60,000, with the
              full breakdown on its{' '}
              <Link href="/software-development" className={linkClass}>software development services page</Link>.
              Whatever the starting price, the total rises with user roles, integrations, compliance needs,
              data migration and the seniority of the team — so ask every company to price the same brief,
              including support after launch.
            </P>
            <P>
              Directory evidence gives a wider benchmark for the shortlist itself. GoodFirms listed 1,151
              software development companies in the UK in July 2026, with a median hourly rate of $37. Use that
              rate only as a rough benchmark: compare each company&apos;s published starting prices and its quote
              for your brief against the same written requirements. In the wider UK market, most small and
              mid-size business projects sit between £25,000 and £150,000, while bespoke enterprise software
              runs higher.
            </P>

            <H2>Confirm Ownership, IP and Handover Before You Sign</H2>
            <P>
              Under UK copyright law, the first owner of copyright in code is generally its author, or the
              author&apos;s employer. When an external company builds your software, copyright does not pass to
              you automatically: it moves through a written assignment, or you receive a licence on stated
              terms. Settle this before work starts, not at launch.
            </P>
            <List>
              <li>Who owns the source code, and when does ownership transfer?</li>
              <li>Who controls the code repository, cloud hosting accounts and domain names?</li>
              <li>What documentation and credentials are handed over at launch?</li>
              <li>What happens if you move to another supplier later?</li>
            </List>
            <P>
              This is general information, not legal advice — but a company that answers these questions
              plainly in its standard agreement is telling you something about how it works. Clickmasters&apos;
              agreements set out the transfer of project-specific intellectual property to you, so you own what
              is built for you, subject to agreed terms and third-party licences.
            </P>

            <H2>Why the UK Market Matters for Custom Software Development</H2>
            <P>
              Context helps you judge what custom software development looks like in the UK, and the field you
              are buying from. The Department for Science, Innovation and Technology (DSIT) puts the digital
              and technologies sector at £158 billion in gross value added (GVA) in 2024, about 6% of UK GVA,
              employing 1.33 million people. IBISWorld puts the Software Developers industry market size at
              £50.5 billion in 2026 and counts 29,053 software developer businesses in the UK in 2026, so there
              is no shortage of choice — which is exactly why a process matters more than a search.
            </P>
            <P>
              The custom part of that market is growing faster than the whole. Grand View Research puts the UK
              custom software development market at USD 1,987.7 million in 2025, reaching USD 6,675.1 million by
              2033, at a CAGR of 16.5% from 2026 to 2033. Enterprise software was the largest segment in 2025,
              with a revenue share of 71.8%. The UK SaaS market is also growing, from $23.8 billion in 2024 to
              $40.3 billion by 2030, which is why many custom builds now include subscription, billing and
              multi-tenant design from the start.
            </P>
            <P>
              Geography matters less than it did, because most delivery is remote, but it is not irrelevant.
              DSIT&apos;s regional release of 26 November 2026 puts London at 41.2% and the South East at 18.6% of
              digital sector GVA in 2024, with strong clusters in Manchester, Bristol and Edinburgh. A
              London-based company is easy to meet in person; a regional one may cost less for the same
              seniority. Decide which matters for your project, then shortlist accordingly.
            </P>

            <H2>Clickmasters: A Worked Example of Custom Software Development</H2>
            <P>
              Use the definition and the steps above on any company — including this one. Clickmasters is a
              London-based software development company that designs, builds and supports custom software for
              startups, SMEs and mid-market organisations across England, Scotland, Wales and Northern Ireland.
              Workshops are held in person in London or remotely. Its services, each described on its own page,
              are:
            </P>
            <List>
              <li>
                <Link href="/software-development/custom-software-development" className={linkClass}>
                  Custom software development
                </Link>{' '}
                — CRMs, ERPs, booking systems, quoting tools, workflow automation and reporting dashboards,
                built around your processes rather than a template.
              </li>
              <li>
                Web development — secure, browser-based applications and client portals, built with React,
                Next.js, Node.js, .NET and Python, with the stack chosen for your team&apos;s long-term support
                needs.
              </li>
              <li>
                Mobile app development — iOS and Android apps, native in Swift or Kotlin or cross-platform in
                React Native or Flutter, with honest advice on which approach fits your budget and audience.
              </li>
              <li>
                AI software development — document processing, internal knowledge assistants, customer service
                automation and predictive analytics, designed data-protection first, including where data is
                processed and when a Data Protection Impact Assessment is needed.
              </li>
              <li>
                Cloud and DevOps — architecture, migration and managed hosting on AWS (London region), Microsoft
                Azure (UK South and UK West) and Google Cloud (London), so personal data can stay in the UK
                where required.
              </li>
              <li>
                Data services — data integration, database development, data processing, data warehousing,
                reporting systems and business intelligence, so information flows consistently between your
                applications.
              </li>
            </List>
            <P>
              Individual services sit under those pages when a project needs one part of the stack: API
              development and integration, backend development, frontend development, full-stack development,
              desktop application development and microservices architecture.
            </P>
            <P>
              Its published process follows the pattern Assess the Delivery Process and Communication describes:
              discovery, UX and UI design with clickable prototypes, agile development with working software
              demonstrated every two weeks, quality assurance including security and accessibility testing, a
              staged launch, and support and continuous improvement afterwards. Its stated security approach
              covers UK GDPR by design, role-based access, encryption in transit and at rest, audit logs, OWASP
              Top 10 testing before launch and WCAG 2.2 AA design and testing as standard.
            </P>
            <P>Three points in its offer answer the checks in this guide directly:</P>
            <List>
              <li>You work directly with the engineers writing your code, rather than through account layers.</li>
              <li>
                Its agreements set out the transfer of project-specific intellectual property to you, so you own
                what is built for you, subject to agreed terms and third-party licences.
              </li>
              <li>
                Its starting prices are published openly — from £8,000 for an MVP, £25,000 for a custom
                application and £60,000 for an enterprise platform — so you can test its quote against the brief
                you wrote in Define Your Requirements Before You Contact Anyone.
              </li>
            </List>
          </div>

          {/* Discuss Your Project */}
          <section className="relative mt-16 overflow-hidden rounded-[3rem] bg-primary p-10 md:p-16 text-white">
            <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-heading text-3xl md:text-4xl font-bold">Discuss Your Project</h2>
              <p className="mt-6 font-body text-lg leading-8 text-white/80">
                If you are partway through these steps and want a second view on your brief, Clickmasters
                offers a paid discovery call. Bring the requirements you wrote in Define Your Requirements Before
                You Contact Anyone — the problem, the users and the must-have features — and use the call to test
                the company against Check Portfolio, Case Studies and References to Confirm Ownership, IP and
                Handover Before You Sign: its evidence, its process, its security answers and its ownership
                terms. Contact Clickmasters to discuss your project, email{' '}
                <a
                  href="mailto:sales@clickmasterssoftwaredevelopmentcompany.co.uk"
                  className="font-semibold text-white underline underline-offset-4 break-all hover:opacity-80"
                >
                  sales@clickmasterssoftwaredevelopmentcompany.co.uk
                </a>
                , or call{' '}
                <a
                  href="tel:+447988576086"
                  className="font-semibold text-white underline underline-offset-4 hover:opacity-80"
                >
                  +44 7988 576086
                </a>
                . You do not need a finished technical specification before that conversation.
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
              Custom software development is software designed and built for one business: its processes, its
              data and its users, with its types, costs, security, AI and cloud options, and ownership defined
              before the build starts. In the UK, judging it comes down to eight checks: a written brief, the
              right type of software, a mapped workflow, real evidence, a clear process, proven security, a
              pricing model you understand, and ownership in writing. Companies that answer all eight plainly
              are rarely the cheapest on the first quote — and are usually the cheapest over the life of the
              software.
            </P>
          </div>
        </div>
      </div>
      </article>
    </main>
  );
}
