// app/(landing)/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners/page.js
// Static blog post: "Software Development Life Cycle (SDLC): A Plain-English Guide for Business Owners".
// Takes precedence over the dynamic /blog/[id] route for this slug.
// trailingSlash is false in next.config.mjs, so the trailing-slash URL
// 308-redirects here; canonical and og:url point at the URL that answers 200.
// The JSON-LD below is kept exactly as supplied.
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { FaqSection } from '@/components/landing/main-service/FaqSection';

// Same content width as the service pages (e.g. /software-development).
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
const POST_URL = `${SITE}/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners`;
const TITLE = 'Software Development Life Cycle (SDLC): A Plain-English Guide for Business Owners';
const META_TITLE = 'Software Development Life Cycle (SDLC) Guide | Clickmasters';
const DESCRIPTION =
  'Understand the software development life cycle (SDLC), its seven stages, common models, project costs and security considerations for UK businesses.';

export const metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  keywords: [
    'Software Development Life Cycle (SDLC)',
    'SDLC stages',
    'SDLC phases',
    'SDLC models',
    'software development process',
    'software development life cycle explained',
    'SDLC for business owners',
  ],
  alternates: { canonical: POST_URL },
  openGraph: {
    type: 'article',
    title: META_TITLE,
    description: DESCRIPTION,
    url: POST_URL,
    publishedTime: '2026-12-16',
  },
};

// JSON-LD schema, exactly as supplied.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id':
        'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners/#article',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id':
          'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners/',
      },
      headline: 'Software Development Life Cycle (SDLC): A Plain-English Guide for Business Owners',
      description:
        'Understand the software development life cycle (SDLC), its seven stages, common models, project costs and security considerations for UK businesses.',
      datePublished: '2026-12-16',
      dateModified: '2026-12-16',
      inLanguage: 'en-GB',
      articleSection: 'Software Development',
      keywords: [
        'software development life cycle',
        'SDLC',
        'SDLC stages',
        'SDLC phases',
        'SDLC models',
        'software development process',
        'SDLC for business owners',
      ],
      author: {
        '@type': 'Organization',
        name: 'Clickmasters',
        url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Clickmasters',
        url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cm-logos/logo.webp',
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id':
        'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners/#breadcrumb',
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
          name: 'Software Development Life Cycle (SDLC): A Plain-English Guide for Business Owners',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners/',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id':
        'https://clickmasterssoftwaredevelopmentcompany.co.uk/blog/software-development-life-cycle-sdlc-a-plain-english-guide-for-business-owners/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What does SDLC stand for?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'SDLC stands for Software Development Life Cycle. It describes the structured process used to plan, design, develop, test, deploy and maintain software.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are the seven stages of the SDLC?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The seven commonly recognised stages are planning, requirements analysis, design, development, testing, deployment and maintenance.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between SDLC and Agile?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'SDLC is the overall framework covering the software development process. Agile is a development model that organises work into shorter cycles, allowing regular feedback and adjustments.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does the software development life cycle end after deployment?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Maintenance continues after deployment and can include bug fixes, security updates, performance improvements and additional features.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which SDLC model is best for a business?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is no universally suitable model. Waterfall may suit projects with stable requirements, while Agile can be useful when features and business priorities are likely to change.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why is testing important in the SDLC?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Testing helps identify functional errors, security weaknesses, performance issues and usability problems before software is released. It also checks whether the product meets the agreed requirements.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does software development cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Costs vary according to project scope and complexity. Clickmasters publishes starting prices of £8,000 for MVP development, £25,000 for custom applications and £60,000 for enterprise platforms.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why should businesses consider security throughout the SDLC?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Security requirements influence software architecture, development practices, testing and maintenance. Addressing them throughout the life cycle helps businesses manage vulnerabilities and protect information.',
          },
        },
      ],
    },
  ],
};

// Visible FAQs, taken from the FAQPage schema above so both match word for
// word. The site's FaqSection numbers each item (01–08) itself.
const faqs = schema['@graph'][2].mainEntity.map((q) => ({
  question: q.name,
  answer: q.acceptedAnswer.text,
}));

const benefits = [
  'Better budget control: Dividing a project into stages makes it easier to understand where development costs are being spent and what work remains.',
  'Clearer responsibilities: Each phase establishes specific tasks, decisions and expected deliverables for the business and development team.',
  'Reduced project risks: Reviewing requirements, designs and technical decisions early can prevent expensive changes later.',
  'Improved software quality: Testing throughout development helps identify defects before they affect users or business operations.',
  'Stronger security: Security considerations can be included from the planning stage instead of being treated as a final development task.',
  'Long-term reliability: Maintenance arrangements help keep software functional, secure and compatible as business requirements change.',
];

const stages = [
  [
    '1. Planning',
    'Planning establishes the purpose, scope and expected business value of a software project. The business and development team identify the problem that needs to be addressed, the intended users, the available budget and the expected delivery timeframe.',
    'This stage may also involve an initial feasibility assessment to determine whether the proposed solution is technically and commercially realistic.',
    'Business deliverables: Project scope, initial budget estimate, delivery timeline and risk assessment.',
  ],
  [
    '2. Requirements Analysis',
    'Once the project has been approved, the development team gathers detailed requirements from business owners, employees and other relevant stakeholders.',
    'These requirements explain what the software must do and the standards it must meet. Functional requirements describe features such as user accounts, payments and reporting. Non-functional requirements cover areas such as performance, accessibility, security and reliability.',
    'Clear requirements reduce misunderstandings and help prevent unnecessary changes during development.',
    'Business deliverable: Documented software requirements and agreed project specifications.',
  ],
  [
    '3. Design',
    'The design stage turns the agreed requirements into a technical and visual plan. Designers and developers consider how users will interact with the software, how information will be stored and how different system components will communicate.',
    'Depending on the project, this stage may include wireframes, interface designs, database structures and technical architecture.',
    'A clickable prototype can also help business stakeholders review the proposed experience before significant development work begins.',
    'Business deliverables: Design documents, wireframes, prototypes and technical architecture.',
  ],
  [
    '4. Development',
    'During development, engineers build the software using the agreed technologies and specifications. This includes writing code, creating features, connecting integrations and configuring the required infrastructure.',
    'The development process may follow a series of smaller work cycles, allowing stakeholders to review progress and provide feedback.',
    'For businesses, regular demonstrations are useful because they provide visibility into what is being delivered rather than relying entirely on a final handover.',
    'Business deliverable: Working software and progress demonstrations.',
  ],
  [
    '5. Testing',
    'Testing checks whether the software works as expected and meets the agreed requirements. It helps identify problems before the system is released to customers or employees.',
    'Testing can include functional checks, integration testing, performance assessments, security testing and accessibility reviews.',
    'When a defect is identified, developers investigate the issue, make the necessary correction and test the affected functionality again.',
    'Business deliverables: Test reports, defect records and confirmation of release readiness.',
  ],
  [
    '6. Deployment',
    'Deployment is the process of making the software available in its intended environment. This may involve moving the application to a live server, configuring databases, transferring information and preparing user access.',
    'Some businesses prefer a phased release, starting with a limited group of users before making the software available to everyone.',
    'A structured deployment process helps reduce disruption and gives the business team time to prepare for the change.',
    'Business deliverables: Live software, deployment records, user documentation and handover information.',
  ],
  [
    '7. Maintenance',
    'The SDLC does not finish when software goes live. Once users begin relying on the system, ongoing maintenance becomes important.',
    'Maintenance may involve fixing bugs, applying security updates, monitoring performance, improving compatibility and introducing additional features.',
    'As businesses grow, their software requirements may also change. A system that initially supports a small team may eventually need additional user roles, integrations or reporting capabilities.',
    'Business deliverables: Maintenance updates, support reports, security patches and improvement releases.',
  ],
];

const models = [
  [
    'Waterfall',
    'Development progresses through defined stages, with each stage generally completed before the next begins.',
    'Projects with stable requirements and clearly defined deliverables.',
  ],
  [
    'Agile',
    'Software is developed in shorter cycles, with regular demonstrations and stakeholder feedback.',
    'Projects where requirements may change during development.',
  ],
  [
    'Iterative',
    'The product is improved through repeated development and review cycles.',
    'Products that can be refined through successive versions.',
  ],
  [
    'V-Model',
    'Development activities are matched with corresponding testing and verification activities.',
    'Projects requiring structured validation and documentation.',
  ],
  [
    'Spiral',
    'Development progresses through repeated cycles, with risk assessment playing an important role.',
    'Complex projects involving significant technical or financial risks.',
  ],
  [
    'DevOps',
    'Development and operations activities are closely integrated, often using automation for testing and releases.',
    'Software products requiring frequent updates and ongoing delivery.',
  ],
];

const prices = [
  'MVP development: Starting from £8,000.',
  'Custom application development: Starting from £25,000.',
  'Enterprise platform development: Starting from £60,000.',
];

const sources = [
  'Atlassian – Software Development Life Cycle (SDLC)',
  'TechTarget – Software Development Life Cycle',
  'Amazon Web Services – What Is SDLC?',
  'Coursera – Software Development Life Cycle',
  'Salesforce – Software Development Life Cycle',
  'CISQ – The Cost of Poor Software Quality in the US: A 2022 Report',
  'GOV.UK – Software Security Code of Practice',
  'NCSC – Software Security Code of Practice',
  'GOV.UK – Data Protection',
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

export default function SoftwareDevelopmentLifeCyclePage() {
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
            <time dateTime="2026-12-16">16 December 2026</time>
          </p>
        </div>
      </section>

      <article>
        <div className="bg-linear-to-b from-white to-slate-50 py-16 md:py-24">
          <div className={WIDE}>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-lg">
              {/* Intro */}
              <p className="font-body text-xl leading-relaxed text-text-body">
                Software is rarely created in a single development phase. Behind every business application, website
                platform or enterprise system is a process that takes an idea through planning, design, development,
                testing and ongoing maintenance. This process is known as the Software Development Life Cycle (SDLC).
              </p>
              <P>
                For business owners, understanding the SDLC is important because software development involves more
                than technical work. It affects project budgets, delivery timelines, business operations, security and
                long-term investment.
              </P>
              <P>
                A clear development process helps decision-makers understand what happens at each stage, what they
                should expect from their development partner and where important business decisions need to be made.
              </P>
              <P>
                This guide from Clickmasters, a London-based{' '}
                <Link href="/software-development" className={linkClass}>software development company</Link>, explains
                the SDLC in straightforward language, including its seven stages, common development models, costs and
                security considerations for UK businesses.
              </P>

              <H2>What Is the Software Development Life Cycle (SDLC)?</H2>
              <P>
                The Software Development Life Cycle is a structured process used to plan, design, develop, test,
                deploy and maintain software. It provides a framework that helps development teams manage projects
                from the initial business idea through to the end of a software product&apos;s useful life.
              </P>
              <P>
                The SDLC is not one particular development method. Instead, it describes the overall stages involved
                in creating and maintaining software. Different organisations may use slightly different names or
                divide certain activities into additional phases, depending on the size and complexity of a project.
              </P>
              <P>
                For example, developing a small internal business application may require a relatively
                straightforward process. An enterprise platform involving multiple departments, integrations and
                sensitive customer information will generally require more detailed planning, testing and security
                controls.
              </P>
              <P>
                The purpose remains the same: to ensure that the finished software meets business requirements and can
                be maintained reliably.
              </P>

              <H2>Why Does the SDLC Matter to Business Owners?</H2>
              <P>
                Business owners do not necessarily need to understand programming languages or software architecture.
                However, they should understand the process behind the product they are paying to develop.
              </P>
              <P>
                The SDLC provides greater visibility into project progress and helps businesses make informed
                decisions throughout development.
              </P>
              <P>Its main business benefits include:</P>
              <List items={benefits} />
              <P>
                Poor software quality can also have substantial financial consequences. The Consortium for Information
                and Software Quality (CISQ) estimated the cost of poor software quality in the United States at least
                $2.41 trillion in its 2022 report. Although this is a US estimate, it illustrates the wider business
                impact of software quality problems.
              </P>

              <H2>What Are the Seven Stages of the SDLC?</H2>
              <P>
                The SDLC is commonly divided into seven stages. Each stage has a different purpose and produces
                information or deliverables that support the next part of the project.
              </P>
              {stages.map(([heading, ...paragraphs]) => (
                <div key={heading}>
                  <H3>{heading}</H3>
                  {paragraphs.map((text) => (
                    <P key={text}>{text}</P>
                  ))}
                </div>
              ))}

              <H2>Common Software Development Life Cycle Models</H2>
              <P>
                Although the seven SDLC stages describe the overall development process, different models determine
                how those stages are organised and completed.
              </P>
              <Table head={['SDLC Model', 'How It Works', 'Common Business Application']} rows={models} />
              <P>
                No single model is suitable for every business. The decision depends on project complexity, budget,
                regulatory requirements, delivery expectations and how likely the requirements are to change.
              </P>
              <P>Some development teams also combine elements of different models to suit a project&apos;s needs.</P>

              <H2>Software Development Costs, Time and Resources in the UK</H2>
              <P>
                The cost of software development depends on the work required at each stage. A relatively simple
                application may need fewer integrations and less complex infrastructure than a platform used by
                multiple departments or thousands of customers.
              </P>
              <P>
                Clickmasters publishes the following starting prices on its{' '}
                <Link href="/software-development" className={linkClass}>software development services page</Link>:
              </P>
              <List items={prices} />
              <P>
                These are starting prices rather than fixed quotations. The final cost depends on factors such as
                functionality, user roles, integrations, design requirements, security expectations, data migration
                and ongoing support.
              </P>
              <P>
                A typical project may involve a business sponsor, business analyst or product owner, UI/UX designer,
                software engineers, quality assurance testers and project manager.
              </P>
              <P>
                The time required also varies. A smaller application may move through the SDLC relatively quickly,
                while a complex business platform may require several development and review cycles.
              </P>

              <H2>SDLC Risks and Software Security Expectations in the UK</H2>
              <P>Software projects can encounter financial, operational, technical and security risks.</P>
              <P>
                Financial risks include unexpected expenses and unclear project scope. Operational risks may involve
                delayed decisions or difficulties integrating the new software into existing business processes.
                Technical risks include compatibility problems, performance limitations and unreliable integrations.
              </P>
              <P>
                Security is another important consideration, particularly when software handles customer information,
                employee records or payment-related data.
              </P>
              <P>
                The UK Department for Science, Innovation and Technology (DSIT) and the National Cyber Security Centre
                (NCSC) published the Software Security Code of Practice in May 2025. It sets out 14 principles
                intended to improve software security throughout the development and supply chain.
              </P>
              <P>
                For businesses commissioning software, this reinforces the importance of discussing security
                responsibilities with their development partner. Relevant considerations include access controls,
                secure development practices, vulnerability management, data protection and ongoing security updates.
              </P>
              <P>
                UK organisations handling personal data must also consider their responsibilities under applicable
                data protection legislation, including the UK GDPR and Data Protection Act 2018.
              </P>
              <P>
                Security should therefore be considered during planning, design, development, testing and maintenance
                rather than being left until deployment.
              </P>

              <H2>Conclusion</H2>
              <P>
                The Software Development Life Cycle provides a structured way to understand how software moves from an
                initial business requirement to a working and maintainable product.
              </P>
              <P>
                Its seven stages cover planning, requirements analysis, design, development, testing, deployment and
                maintenance. Development models such as Waterfall, Agile, Iterative, V-Model, Spiral and DevOps
                determine how these activities are organised.
              </P>
              <P>
                For business owners, the real value of understanding the SDLC is greater visibility into project
                costs, responsibilities, quality and risk. It also makes discussions with software development
                partners more productive.
              </P>
              <P>
                When evaluating a development proposal, businesses should look beyond the final price and ask what
                each stage includes, what deliverables will be provided and how the software will be supported after
                launch.
              </P>
            </div>
          </div>
        </div>

        {/* FAQs — the site's standard FAQ section, as on /software-development */}
        <FaqSection faqs={faqs} title="Frequently Asked Questions" subtitle={null} showActions={false} />

        <div className="bg-linear-to-b from-white to-slate-50 py-16 md:py-24">
          <div className={WIDE}>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-lg">
              <H2>Sources</H2>
              <List items={sources} />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
