// components/landing/locations/EdinburghLocationPage.jsx
// Dedicated content for /locations/edinburgh (rendered by app/(landing)/locations/edinburgh/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// The page serves businesses in Edinburgh: never add an Edinburgh office or address claim.
// Links: only the URLs from the brief, shown as plain URLs, each linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const EDINBURGH_META_TITLE = 'Software Development Company Edinburgh | Clickmasters';
export const EDINBURGH_META_DESCRIPTION =
  'Clickmasters provides software development services for Edinburgh businesses, including custom software, web and mobile apps, AI, cloud, integrations and ongoing support.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass =
  'break-words text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass =
  'underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Numbered from 1 when rendered. The FAQPage schema uses the same questions
// and answers without the list number.
const faqs = [
  {
    question: 'What does a software development company in Edinburgh do?',
    answer:
      'A software development company plans, builds, tests and maintains digital systems. This can include custom business applications, websites, mobile apps, SaaS platforms, APIs, databases and software integrations. The right services depend on the business problem and the users who need the solution.',
  },
  {
    question: 'Does Clickmasters have an office in Edinburgh?',
    answer:
      'No. Clickmasters is based in Pakistan and serves businesses in Edinburgh remotely. Project discussions, communication, progress reviews and delivery arrangements are managed remotely according to the agreed project requirements.',
  },
  {
    question: 'How much does custom software development cost?',
    answer:
      'The cost depends on the features, user roles, design, integrations, data migration, security requirements, testing and infrastructure involved. A small application and a multi-user business platform require different levels of work. A useful proposal should explain the scope, deliverables, assumptions and costs. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    question: 'Why is discovery important before software development?',
    answer:
      'Discovery helps clarify the business problem, users, workflows, features and technical requirements. It can also identify integration dependencies, data issues and risks that may affect the project. This gives both sides a clearer basis for planning the scope and estimating the work.',
  },
  {
    question: 'Can you connect custom software with our existing systems?',
    answer:
      'Yes, where the existing systems provide a suitable way to connect. This may involve APIs, supported data exports or other integration methods. The approach depends on the software, available access, data formats and technical limits. These details should be assessed before the integration scope is agreed.',
  },
  {
    question: 'How long does a software development project take?',
    answer:
      'There is no single timeline for every project. Delivery depends on the number of features, system complexity, integrations, data requirements, feedback and testing needs. A defined scope and agreed milestones help establish a realistic plan.',
  },
  {
    question: 'How do you manage software testing and security?',
    answer:
      "Testing is planned around the software's requirements and risks. It may include functional, integration, regression, API and performance testing. Security considerations can include authentication, user permissions, secure data handling, API access and backup planning. The controls depend on the application and the information it processes.",
  },
  {
    question: 'Do you provide support after software launch?',
    answer:
      'Yes. Support can be agreed for bug fixes, technical updates, maintenance, performance improvements and new features. The support arrangement depends on the software and the responsibilities agreed for the project.',
  },
];

export const edinburghFaqSchemaItems = faqs;

const heroIntro = [
  'Looking for a software development company serving businesses in Edinburgh? Clickmasters helps startups, SMEs and established organisations plan, build and improve software that supports the way they work.',
  'We develop custom business software, web applications, mobile apps, SaaS products and AI-powered solutions. We also help businesses connect existing systems, improve manual processes and modernise older applications.',
  'Our team is based in Pakistan and works remotely with businesses across the UK, including Edinburgh. You can discuss your requirements, review project progress and work with our team throughout the development process.',
  'Whether you need a new digital product, an internal business platform or improvements to an existing system, we focus on clear requirements, practical technology choices and software that can support your business as it grows.',
];

const companyFigures = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
  { value: '99.9%', label: 'Uptime' },
];

// A block is a plain paragraph (string) or a list of parts, where { href } is a
// linked URL. Entries: { title, text, items }.
const about = {
  text: [
    "Edinburgh has a strong business and technology environment. Its economy includes financial services, fintech, software, higher education, tourism, professional services and research-led organisations. The city's technology sector also supports work in artificial intelligence, data, gaming and travel technology.",
    'These businesses often need more than a standard website. They may need software to manage customer information, connect different platforms, process documents, support internal teams or provide digital services to customers.',
    'However, choosing a software development company involves important decisions. You need to understand what should be built, which systems it must connect with, how much work is involved and how the finished product will be maintained.',
    'Clickmasters works with Edinburgh businesses remotely to address these needs. We start by understanding the business problem, the people who will use the software and the systems already in place. We then assess the technical requirements and agree on a suitable development approach.',
    'Our services cover the full software development process, from planning and UI/UX design to development, testing, deployment and ongoing support.',
    'We do not assume that every business needs a completely new platform. Sometimes an existing product, integration or focused improvement is the better choice. Our aim is to help you choose an approach that fits your requirements.',
    ['Learn more about Clickmasters: ', { href: `${SITE}/` }],
  ],
};

const services = [
  {
    title: 'Custom Software Development',
    text: [
      'Off-the-shelf software may not support every business process. Custom software gives you an application built around your users, workflows and requirements.',
      'We develop business applications, management systems, customer portals, internal platforms and workflow tools. These can help reduce repetitive tasks, organise information and give teams a clearer way to manage daily work.',
      [
        'Explore our custom software development services: ',
        { href: `${SITE}/software-development/custom-software-development` },
      ],
    ],
  },
  {
    title: 'General Software Development',
    text: [
      'We develop software for business operations, digital products and specific technical requirements. This can include planning, architecture, frontend and backend development, databases, APIs and system integration.',
      'If you are comparing software development companies in Edinburgh, look beyond the initial feature list. Consider how each provider handles requirements, technical risks, testing, documentation and future changes.',
      ['Read about our software development services: ', { href: `${SITE}/software-development` }],
    ],
  },
  {
    title: 'Web Development',
    text: [
      'We build business websites, web applications, customer portals, e-commerce platforms and custom online systems.',
      'A web application can help customers submit information, manage accounts, make bookings or access services. Internal web platforms can support staff, reporting and business workflows.',
      'Our web development work can also include backend systems, database design, API connections, responsive interfaces and improvements to existing websites. We provide custom web development services Edinburgh businesses can use to support their specific workflows and customer needs. For Magento projects, look for the experience expected from a magento web development company edinburgh businesses can work with. When comparing web development companies edinburgh businesses should consider technical capability, integrations, ongoing support and the needs of their own project.',
      ['Explore our web development services: ', { href: `${SITE}/web-development` }],
    ],
  },
  {
    title: 'Mobile App Development',
    text: [
      'We develop mobile applications for businesses that need customer-facing products or tools for their teams.',
      'Depending on the project, an app may support bookings, payments, account management, field operations, customer communication or access to business information.',
      'The right approach depends on the required features, devices, integrations and user experience. We consider these needs before recommending a mobile development approach.',
      ['Explore mobile app development: ', { href: `${SITE}/mobile-development/mobile-app-development` }],
    ],
  },
  {
    title: 'AI Development',
    text: [
      'Artificial intelligence can help businesses handle information, support users and improve selected workflows. We develop AI solutions based on practical business requirements.',
      'Potential applications include document processing, intelligent search, AI assistants, data analysis and workflow automation. We also consider data quality, privacy, accuracy and the need for human review.',
      'AI should solve a clear problem. It should not be added to a project simply because it is popular.',
      ['Explore our AI development services: ', { href: `${SITE}/artificial-intelligence-ai` }],
    ],
  },
  {
    title: 'Machine Learning',
    text: [
      'Machine learning can help software identify patterns in data and support predictions or recommendations.',
      'We can develop machine learning solutions for suitable use cases, including classification, forecasting, recommendation systems and predictive analytics. The approach depends on the available data, the required accuracy and how the results will be used.',
    ],
  },
  {
    title: 'Data Engineering and Analytics',
    text: [
      'Business data is often spread across databases, spreadsheets and different applications. This can make reporting slow and create problems with accuracy.',
      'Our data services can include data pipelines, database development, data integration, data processing, analytics and business intelligence dashboards. The goal is to make information easier to manage and use.',
    ],
  },
  {
    title: 'Cloud and DevOps',
    text: [
      'Cloud infrastructure and DevOps practices support software deployment, system operations and ongoing development.',
      'Our services can include cloud environment setup, deployment processes, CI/CD, infrastructure improvements and application configuration. The right setup depends on your software, security needs, workload and operating requirements.',
    ],
  },
  {
    title: 'Cybersecurity',
    text: [
      'Security should be considered throughout software development, not added only before launch.',
      'We can help address application security requirements such as authentication, access permissions, secure API connections, data protection, vulnerability considerations and backup planning. The controls depend on the type of system and information it handles.',
    ],
  },
  {
    title: 'Software Testing and QA',
    text: [
      'Software needs to work as expected across its main features, user roles and supported environments.',
      'Our testing and QA services can include functional testing, regression testing, API testing, integration testing, performance testing and mobile application testing. Testing helps identify defects and gives the team a clearer view of product quality before release.',
    ],
  },
  {
    title: 'Blockchain and Web3 Development',
    text: [
      'For projects with a clear use case, we provide blockchain and Web3 development services. These may involve decentralised applications, smart contracts and blockchain-based features.',
      'The technology should fit the problem. We assess the intended users, business purpose and technical requirements before recommending a blockchain approach.',
    ],
  },
  {
    title: 'UI/UX Design',
    text: [
      'Good software should be easy to understand and use. Our UI/UX design work considers user needs, navigation, page layouts, user journeys and interface design.',
      'We can create wireframes, prototypes and visual designs to help define the product before development begins. This helps teams review the experience and identify unclear workflows early.',
    ],
  },
  {
    title: 'Software Support and Maintenance',
    text: [
      'Software needs attention after launch. Changes to business needs, user feedback, security requirements and third-party services may all require updates.',
      'Support can include bug fixes, improvements, technical updates, performance checks and further development. The support scope and responsibilities are agreed according to the project.',
    ],
  },
  {
    title: 'Software Development Outsourcing',
    text: [
      'If your business needs additional development capacity, Clickmasters can provide remote software development support.',
      'This can help businesses access development skills without building every role in-house. The engagement can be shaped around the required skills, project scope and agreed responsibilities.',
    ],
  },
];

const reasons = [
  {
    title: 'Business-focused planning',
    text: [
      'We consider the business problem before recommending features or technology. This helps keep the project focused on what users and the organisation actually need.',
    ],
  },
  {
    title: 'Clear project scope',
    text: [
      'Requirements, deliverables, assumptions and dependencies need to be understood before development begins. A clear scope helps everyone understand what the project includes and how changes will be handled.',
    ],
  },
  {
    title: 'Transparent remote working',
    text: [
      'Clickmasters is based in Pakistan and serves Edinburgh businesses remotely. Communication, project reviews and progress updates are arranged around the agreed engagement. You can discuss requirements and review development work without needing our team to be physically based in Edinburgh.',
    ],
  },
  {
    title: 'Practical technical decisions',
    text: [
      'The best solution is not always the most complex one. We consider the existing systems, users, integrations, data and future needs before selecting an approach.',
    ],
  },
  {
    title: 'Quality and security considerations',
    text: [
      'We consider testing, access control, data handling and software reliability as part of delivery. The specific controls depend on the project and its risks.',
    ],
  },
  {
    title: 'Clear ownership',
    text: ['You own the software we build for you.'],
  },
  {
    title: 'Support beyond launch',
    text: [
      'We can discuss ongoing support, maintenance and future improvements as part of the project agreement.',
    ],
  },
  {
    title: 'A wider range of services',
    text: [
      "From custom software and web development to AI, data, cloud, cybersecurity and QA, our services cover different stages of a digital product's life.",
    ],
  },
];

// Numbered from 1 when rendered.
const processSteps = [
  {
    title: 'Paid Discovery',
    text: [
      'We begin by understanding your business, users, goals and current systems. This may involve reviewing workflows, discussing requirements, identifying integrations and assessing technical considerations.',
      'The purpose is to establish what needs to be built and what decisions must be made before development.',
    ],
  },
  {
    title: 'Requirements and Scope',
    text: [
      'We organise the findings into clear requirements and priorities. This helps define the main features, user roles, system behaviour, dependencies and project boundaries.',
      'We also identify assumptions and areas that may need further investigation.',
    ],
  },
  {
    title: 'Solution Design',
    text: [
      'We plan the software structure and user experience. This may include architecture, database planning, user journeys, wireframes, interface designs and integration requirements.',
      'The design should reflect the agreed needs rather than add unnecessary complexity.',
    ],
  },
  {
    title: 'Development',
    text: [
      'Our developers build the agreed features and connect the required components. Work is organised around the project scope and agreed delivery approach.',
      'Progress is shared through the communication and review arrangements agreed with you.',
    ],
  },
  {
    title: 'Testing and Quality Assurance',
    text: [
      'We test the software against its requirements. Depending on the project, this can include functional, integration, regression, API, performance and device testing.',
      'Issues found during testing are reviewed and addressed before release.',
    ],
  },
  {
    title: 'Deployment and Handover',
    text: [
      'After the agreed checks, the software is prepared for deployment. Handover can include the agreed code, documentation, access details and deployment information.',
      'The exact handover items depend on the project agreement.',
    ],
  },
  {
    title: 'Support and Improvement',
    text: [
      'After launch, we can provide agreed support and further development. This may include fixes, updates, new features and technical improvements as your needs change.',
    ],
  },
];

const industries = [
  {
    title: 'Financial Services and FinTech',
    text: [
      'Financial businesses may need secure client portals, reporting tools, onboarding workflows, payment integrations and systems that help manage information. Access permissions, data handling and audit requirements are important considerations.',
    ],
  },
  {
    title: 'Technology and SaaS Businesses',
    text: [
      'Startups and established technology companies may need MVP development, SaaS platforms, APIs, customer dashboards or improvements to existing products. A clear product scope helps teams focus on the features users need first.',
    ],
  },
  {
    title: 'Professional Services',
    text: [
      'Legal, accounting and consultancy businesses may benefit from client portals, document workflows, approval systems, CRM integrations and reporting tools. These systems can help organise information and reduce repetitive administration.',
    ],
  },
  {
    title: 'Tourism and Hospitality',
    text: [
      'Businesses in tourism and hospitality may need booking platforms, reservation systems, customer management tools, online payments and mobile-friendly services. The software should make common tasks simple for customers and staff.',
    ],
  },
  {
    title: 'Higher Education and Research',
    text: [
      'Education and research organisations may need learning platforms, research data systems, portals and tools for managing information. Data access, user roles and integration requirements should be considered from the start.',
    ],
  },
  {
    title: 'Retail and E-commerce',
    text: [
      'Retailers may need online stores, inventory connections, payment integrations, customer accounts and reporting systems. The solution should support the way products, orders and customer information are managed.',
    ],
  },
  {
    title: 'Healthcare and Life Sciences',
    text: [
      'Healthcare and life-sciences projects may involve sensitive information, research data, secure portals and links between systems. Privacy, access control, data quality and the intended use of the software need careful attention.',
    ],
  },
];

const areas = [
  'Leith',
  'New Town',
  'Old Town',
  'West End',
  'Haymarket',
  'Stockbridge',
  'Bruntsfield',
  'Morningside',
  'Gorgie',
  'Dalry',
  'Portobello',
  'Corstorphine',
  'Edinburgh Park',
  'Southside',
];

const otherLocations = {
  text: [
    'We also work with businesses in other parts of the UK. You can explore our location pages for London, Manchester, Birmingham, Leeds and Glasgow:',
  ],
  items: [
    [{ href: `${SITE}/locations/london` }],
    [{ href: `${SITE}/locations/manchester` }],
    [{ href: `${SITE}/locations/birmingham` }],
    [{ href: `${SITE}/locations/leeds` }],
    [{ href: `${SITE}/locations/glasgow` }],
  ],
};

// Same content width as the service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

function H2({ children }) {
  return (
    <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
  );
}

function Parts({ block }) {
  if (typeof block === 'string') return block;
  return block.map((part) => {
    if (typeof part === 'string') return part;
    return (
      <Link key={part.href} href={part.href} className={linkClass}>
        {part.href}
      </Link>
    );
  });
}

function Blocks({ blocks = [], className = 'mt-4 text-base md:text-lg' }) {
  return blocks.map((block, i) => (
    <p key={i} className={`font-body leading-7 text-slate-600 ${className}`}>
      <Parts block={block} />
    </p>
  ));
}

function Entry({ entry }) {
  return (
    <>
      <Blocks blocks={entry.text} />
      {entry.items && (
        <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
          {entry.items.map((item, i) => (
            <li key={i}>
              <Parts block={item} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function ContactLines() {
  return (
    <>
      <p>
        <strong className="text-white">Email:</strong>{' '}
        <a href={`mailto:${EMAIL}`} className={`break-all ${heroLinkClass}`}>
          {EMAIL}
        </a>
      </p>
      <p>
        <strong className="text-white">Phone:</strong>{' '}
        <a href={PHONE_HREF} className={`whitespace-nowrap ${heroLinkClass}`}>
          {PHONE}
        </a>
      </p>
    </>
  );
}

export default function EdinburghLocationPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-clip">
      {/* Hero */}
      <section className="relative overflow-hidden pt-38 pb-20 md:pt-46 md:pb-28" style={heroGradient}>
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
              Software Development Services for Growing Edinburgh Businesses
            </h1>
            {heroIntro.map((text) => (
              <p key={text} className="mt-5 font-body text-lg leading-8 text-white/80">
                {text}
              </p>
            ))}
          </div>
          <h2 className="mt-12 font-heading text-2xl font-bold text-white">Clickmasters at a glance:</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {companyFigures.map(({ value, label }) => (
              <li key={label} className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center">
                <span className="block font-heading text-3xl font-bold text-white">{value}</span>{' '}
                <span className="mt-1 block font-body text-base text-white/80">{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 max-w-4xl">
            <p className="font-body text-lg leading-8 text-white/80">
              <strong className="font-heading text-xl font-bold text-white">
                Have a software project in mind?
              </strong>{' '}
              Contact our team to discuss your goals and the best way to approach your project.
            </p>
            <div className="mt-5 flex flex-col gap-2 font-body text-lg text-white/85">
              <ContactLines />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <Entry entry={about} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Software Development Services in Edinburgh</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Clickmasters provides software development services for businesses that need reliable digital products, connected systems and practical technology solutions.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="min-w-0 rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{service.title}</h3>
                <Entry entry={service} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters?</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Choosing between software development companies in Edinburgh is not only about comparing prices. You should also understand how a company plans projects, communicates, manages technical work and supports the software after launch.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {reasons.map((reason) => (
              <div key={reason.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{reason.title}</h3>
                <Entry entry={reason} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Software Development Process</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'A structured process helps reduce uncertainty and gives everyone a shared view of the work. Each project is different, so the exact activities depend on its size, complexity and requirements.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step, i) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">
                  {`${i + 1}. ${step.title}`}
                </h3>
                <div className="max-w-4xl">
                  <Entry entry={step} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Industries We Support</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Edinburgh has a varied economy, so software needs differ between sectors. We consider the processes, users and data involved in each project rather than applying the same solution to every business.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div key={industry.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{industry.title}</h3>
                <Entry entry={industry} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Areas We Serve in Edinburgh</H2>
            <Blocks
              blocks={[
                'Clickmasters serves businesses across Edinburgh remotely. We do not claim to have an Edinburgh office or a locally based development team.',
                'We can discuss software development projects with organisations in areas including:',
              ]}
              className="mt-5 text-lg"
            />
            <ul className="mt-5 flex flex-wrap gap-3">
              {areas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-accent/30 bg-white px-5 py-2 font-body text-base font-medium text-primary shadow-sm"
                >
                  {area}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Entry entry={otherLocations} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {faqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">
                    {`${i + 1}. ${f.question}`}
                  </h3>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 md:pb-6">
                  <Blocks blocks={[f.answer]} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <h2 className="mx-auto max-w-3xl font-heading text-2xl md:text-3xl font-semibold leading-snug text-white">
            Ready to discuss your Edinburgh software project?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-8 text-white/80">
            Tell us what you want to build, improve or connect. Our team can discuss your requirements and the next
            steps.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-lg text-white/85">
            <p className="font-heading text-xl font-bold text-white">Clickmasters Software Development Company</p>
            <ContactLines />
          </div>
        </div>
      </section>
    </div>
  );
}
