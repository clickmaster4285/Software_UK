// components/landing/locations/GlasgowLocationPage.jsx
// Dedicated content for /locations/glasgow (rendered by app/(landing)/locations/glasgow/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// The page serves businesses in Glasgow: never add a Glasgow office or address claim.
// Links: only the URLs from the brief, on anchor words (never a visible URL), each linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const GLASGOW_META_TITLE = 'Software Development Company Glasgow | Clickmasters';
export const GLASGOW_META_DESCRIPTION =
  'Clickmasters provides software development services to Glasgow businesses, including custom software, web and mobile apps, AI, cloud, data and QA.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-accent underline-offset-4 hover:underline';

const heroLinkClass =
  'underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Numbered from 1 when rendered. The FAQPage schema uses the same questions
// and answers without the list number.
const faqs = [
  {
    question: 'What does a software development company in Glasgow do?',
    answer:
      'A software development company plans, designs, builds and tests software for business use. This can include custom business applications, web platforms, mobile apps, SaaS products, integrations and internal systems. The work may also include deployment, maintenance and future improvements.',
  },
  {
    question: 'How do I choose between software development companies in Glasgow?',
    answer:
      'Look beyond the initial price and list of technologies. Ask how the company understands requirements, manages changes, tests software and communicates progress. Check who will carry out the work, how source code and project access are handled, what the handover includes and what support is available after launch.',
  },
  {
    question: 'How much does custom software development cost?',
    answer:
      'The cost depends on the scope, features, design, integrations, data migration, security needs and testing requirements. A simple application and a multi-user business platform involve different levels of work. Ask for a clear breakdown of what the estimate includes, what it excludes and how changes will be handled. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    question: 'Can Clickmasters build an MVP for a Glasgow startup?',
    answer:
      'Yes. We can help plan and develop a minimum viable product (MVP) around the main problem your startup wants to solve. The first release should focus on the essential features needed to test the idea with users. Further features can be planned after feedback and product priorities become clearer.',
  },
  {
    question: 'Can you develop both web applications and mobile apps?',
    answer:
      'Yes. We provide web development and mobile app development services. Depending on your project, the solution may use a web application, an iOS or Android app, or a combination of these. The best approach depends on your users, required features, devices and existing systems.',
  },
  {
    question: 'Does Clickmasters have an office or development team in Glasgow?',
    answer:
      'No. Clickmasters is based in Pakistan and serves businesses across the UK, including Glasgow. Projects are delivered remotely, with communication and reviews arranged around the agreed project process. We do not claim to have a Glasgow office or local development team.',
  },
  {
    question: 'What does the software handover include?',
    answer:
      'The handover can include access to the project repository, source code, relevant documentation and the information needed to work with the application. The agreed handover scope should make clear which files, credentials and technical records will be provided.',
  },
  {
    question: 'Can you connect new software to our existing business systems?',
    answer:
      'Yes. Software can be designed to work with existing applications through APIs and other suitable integration methods. Before development, we need to understand the systems involved, the data they exchange, access requirements and any technical limits. This helps plan reliable information flows and reduce manual work.',
  },
];

export const glasgowFaqSchemaItems = faqs;

const heroIntro = [
  'Need software that fits the way your business works? Clickmasters designs, develops and supports custom software for businesses in Glasgow. We help startups, SMEs and established organisations replace manual tasks, connect separate systems and build digital products around their needs.',
  'Whether you need a business application, a customer portal, a mobile app or a new SaaS product, we can help you plan the right solution and take it from idea to launch.',
  'Our software development services cover the full process, from paid discovery and UI/UX design to development, testing, deployment and ongoing support. We work remotely with Glasgow businesses, keeping communication, project decisions and progress clear throughout the work.',
];

const companyFigures = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
  { value: '99.9%', label: 'Uptime' },
];

// A block is a plain paragraph (string) or a list of parts, where
// { label, href } is linked anchor text and { strong } is bold text. Entries: { title, text, items, outro }.
const about = {
  text: [
    'Every business has its own processes, users and goals. Off-the-shelf software can work well for common tasks. But it may not support the way your organisation operates. You may need several tools to complete one process, move information between spreadsheets or rely on manual checks to keep records accurate.',
    'These problems can slow down teams as a business grows. They can also make it harder to serve customers, manage information and understand performance.',
    'Clickmasters helps businesses address these challenges through custom software development. We first learn how your business works, where the problems occur and what the software needs to achieve. We then plan a solution around those requirements.',
    'We are based in Pakistan and serve clients across the UK, including Glasgow. Our work with Glasgow businesses is delivered remotely. You can discuss requirements, review designs, follow development and provide feedback without needing a local office or an in-person meeting.',
    'Our approach focuses on practical business needs:',
  ],
  items: [
    [{ strong: 'Clear requirements:' }, ' Agree what the software must do before development starts.'],
    [{ strong: 'Useful design:' }, ' Make the product easy for its intended users to understand.'],
    [{ strong: 'Connected systems:' }, ' Plan how new software will work with your existing tools and data.'],
    [{ strong: 'Quality checks:' }, ' Test important features and user journeys before release.'],
    [{ strong: 'Long-term thinking:' }, ' Consider maintenance, security and future changes from the start.'],
  ],
  outro: [
    'We build software for specific business needs, not simply to add more technology. If an existing product or a simpler process is a better fit, that should be part of the discussion.',
    ['Learn more about ', { label: 'Clickmasters', href: `${SITE}/` }, '.'],
  ],
};

const services = [
  {
    title: 'Software Development',
    text: [
      'Our software development services cover business applications, digital products and internal systems. We work on projects that need planning, design, engineering, testing and deployment.',
      'This can include customer portals, staff platforms, management systems, SaaS products and tools that connect different parts of a business.',
      ['Explore our ', { label: 'software development services', href: `${SITE}/software-development` }, '.'],
    ],
  },
  {
    title: 'Custom Software Development',
    text: [
      [
        'A ',
        {
          label: 'custom software development',
          href: `${SITE}/software-development/custom-software-development`,
        },
        ' company should understand your business process before recommending a technical solution. We build applications around your workflows, users and operating needs.',
      ],
      'Examples include:',
    ],
    items: [
      'Customer relationship management (CRM) systems.',
      'Enterprise resource planning (ERP) tools.',
      'Booking and appointment platforms.',
      'Quoting and order management systems.',
      'Internal workflow and approval tools.',
      'Reporting dashboards and business applications.',
    ],
    outro: [
      'Custom software can be useful when standard products do not support your requirements or when separate subscriptions create extra work.',    ],
  },
  {
    title: 'Web Development',
    text: [
      'We develop websites, web applications and browser-based platforms for business use. A web application can give customers, staff or business partners secure access to information and services.',
      'Projects may include customer portals, booking platforms, dashboards, online systems and SaaS applications. We consider the front end, back end, database, user access and integrations as part of the wider solution.',
      [
        'Businesses comparing ',
        { label: 'web development', href: `${SITE}/web-development` },
        ' companies glasgow can consider us for projects that involve more than a basic website. We can discuss the features and technical needs.',
      ],
    ],
  },
  {
    title: 'Mobile App Development',
    text: [
      'Mobile apps can help customers and employees complete tasks while away from a desktop computer. We develop applications for iOS and Android based on the users, features and devices involved.',
      'Possible applications include:',
    ],
    items: [
      'Customer-facing apps and service platforms.',
      'Staff and field-service applications.',
      'Booking and account management apps.',
      'Business apps connected to existing systems.',
      'Mobile products for startups and new digital services.',
    ],
    outro: [
      [
        'The right approach depends on the required features, user experience, device needs and future plans. If you need a ',
        { label: 'mobile app development', href: `${SITE}/mobile-development/mobile-app-development` },
        ' company glasgow businesses can work with remotely, we can discuss your project requirements.',
      ],
    ],
  },
  {
    title: 'AI and Machine Learning',
    text: [
      [
        'AI can help businesses process information, find patterns and automate suitable tasks. We develop ',
        { label: 'AI-powered software', href: `${SITE}/artificial-intelligence-ai` },
        ' for use cases such as document processing, knowledge assistants, customer service automation and predictive analytics.',
      ],
      'Machine learning can support classification, forecasting, recommendations and other data-led tasks. The value depends on the quality of the available data and how well the model fits the business problem.',
      'We consider data handling, integration, testing and human review where a decision needs oversight. AI should solve a clear problem rather than add complexity without a business reason.',    ],
  },
  {
    title: 'Data Development and Analytics',
    text: [
      'Business information often sits across spreadsheets, databases and separate applications. This can make reporting slow and create inconsistent records.',
      'Our data services include database development, data integration, data processing, data warehousing, reporting and business intelligence. We can help plan how information moves between systems and how teams use it to make decisions.',
    ],
  },
  {
    title: 'Cloud and DevOps',
    text: [
      'Cloud infrastructure supports the deployment and operation of modern software. Our cloud and DevOps services cover cloud architecture, migration, deployment processes and infrastructure needs.',
      'We consider hosting requirements, access controls, backup planning, release processes and the resources needed to maintain an application.',
    ],
  },
  {
    title: 'Cybersecurity',
    text: [
      'Security needs to be considered throughout software development. Our cybersecurity services help businesses strengthen protection across areas such as networks, endpoints, email and business data.',
      'For software projects, we also consider user permissions, authentication, data access, secure development practices and the risks linked to third-party integrations.',
    ],
  },
  {
    title: 'Software Testing and QA',
    text: [
      'Testing helps identify problems before software reaches its users. Our software testing and quality assurance services include manual testing, automated testing, API testing, performance testing and mobile app testing.',
      'We check that features work as expected, data is handled correctly and important user journeys perform reliably.',
    ],
  },
  {
    title: 'Blockchain and Web3 Development',
    text: [
      'Blockchain and Web3 applications may suit projects that need shared transaction records, smart contracts or decentralised features. The technology should have a clear purpose and a suitable use case.',
      'We can discuss the business requirements, system design, integration needs and risks before development begins.',
    ],
  },
  {
    title: 'UI/UX Design',
    text: [
      'Good design helps people understand and use software. Our UI/UX design work covers user journeys, wireframes, interface layouts and visual design for web applications, mobile apps and software products.',
      'We consider the needs of different users, the tasks they need to complete and how the interface should guide them.',
    ],
  },
  {
    title: 'Support, Maintenance and Developer Outsourcing',
    text: [
      'Software needs attention after launch. Updates, bug fixes, changing user needs and new integrations can all affect an application over time.',
      'We provide software support and maintenance, as well as development support for businesses that need additional technical capacity. The scope should be clear, including responsibilities, priorities, access and communication.',
    ],
  },
];

const reasons = [
  {
    title: 'A Business-Focused Approach',
    text: [
      'We start with the problem you need to solve. This helps keep the project focused on useful features instead of adding functions that do not support your goals.',
    ],
  },
  {
    title: 'Clear Project Communication',
    text: [
      'Remote development needs clear communication. We keep requirements, decisions, priorities and progress understandable so you can stay involved throughout the project.',
    ],
  },
  {
    title: 'A Solution That Fits Your Requirements',
    text: [
      'We consider your users, existing systems, data, integrations and future needs before choosing an approach. The aim is to build software that supports your business rather than force your team into an unsuitable process.',
    ],
  },
  {
    title: 'Practical Technical Decisions',
    text: [
      "The newest technology is not always the right choice. We consider the project's purpose, complexity, security needs, maintenance requirements and available systems before making technical decisions.",
    ],
  },
  {
    title: 'Attention to Quality and Security',
    text: [
      'Testing and security planning should not be left until the end. We consider them during development and check the software against its agreed requirements before release.',
    ],
  },
  {
    title: 'Clear Ownership',
    text: ['You own the software we build for you.'],
  },
  {
    title: 'Support Beyond Launch',
    text: [
      'A software product may need updates, improvements and new features as your business changes. We can discuss the support and maintenance needed after deployment.',
    ],
  },
  {
    title: 'Proven Company Experience',
    text: ['Our company figures reflect work across different projects and industries.'],
  },
];

// Numbered from 1 when rendered.
const processSteps = [
  {
    title: 'Paid Discovery',
    text: [
      'We begin by understanding your business, users and project goals. We discuss the problem, existing systems, required features, data, integrations and technical constraints.',
      'This stage helps identify what needs to be built and what should be included in the project scope.',
    ],
  },
  {
    title: 'Requirements and Planning',
    text: [
      'We turn the discovery findings into a clear plan. This covers the main features, user roles, system requirements, priorities and technical approach.',
      'We also identify dependencies and risks that could affect the work.',
    ],
  },
  {
    title: 'UI/UX Design',
    text: [
      'We plan the user journeys and design the main screens. Wireframes and interface designs help you review how the software will work before development moves forward.',
    ],
  },
  {
    title: 'Software Development',
    text: [
      'Our developers build the agreed features. This may include front-end interfaces, back-end services, databases, APIs and integrations.',
      'Work is organised around agreed priorities so progress can be reviewed.',
    ],
  },
  {
    title: 'Testing and Quality Assurance',
    text: [
      'We test the software against the agreed requirements. Checks may cover functionality, user journeys, integrations, data handling, performance and security-related requirements.',
      'Issues found during testing are reviewed and addressed before release.',
    ],
  },
  {
    title: 'Deployment and Handover',
    text: [
      'We prepare the application for deployment and complete the agreed handover. This may include source code, project documentation, access details and information needed to operate the software.',
    ],
  },
  {
    title: 'Support and Improvement',
    text: [
      'After launch, the software may need maintenance, updates or new features. We can agree the support required and plan further development around your business priorities.',
    ],
  },
];

const industries = [
  {
    title: 'Financial Services and FinTech',
    text: [
      'Financial and professional services businesses may need secure client portals, reporting systems, payment integrations, workflow tools and account management platforms.',
      'Software needs to consider user permissions, data protection, transaction records and integration with existing financial systems.',
    ],
  },
  {
    title: 'Advanced Manufacturing and Engineering',
    text: [
      'Manufacturers may use software to manage production information, stock, quality records, suppliers and maintenance tasks.',
      'Custom applications can help connect operational data with planning and reporting systems. Integration requirements should be assessed carefully, especially when older equipment or business software is involved.',
    ],
  },
  {
    title: 'Health and Life Sciences',
    text: [
      'Healthcare and life sciences organisations may need systems for appointments, research information, internal workflows, records and data analysis.',
      'Projects involving personal or health information need careful planning for access, security, data handling and the relevant legal and operational requirements.',
    ],
  },
  {
    title: 'Energy and Net Zero',
    text: [
      'Energy and clean technology businesses may work with asset information, operational data, reporting and field-service processes.',
      'Software can help bring information together and make it easier to review performance, manage tasks and track work.',
    ],
  },
  {
    title: 'Digital, SaaS and Creative Businesses',
    text: [
      'Technology and creative companies may need SaaS platforms, customer portals, subscription features, content workflows and collaboration tools.',
      'A well-planned application can support different user roles, customer accounts and future product development.',
    ],
  },
  {
    title: 'Education, Retail and Professional Services',
    text: [
      'Education providers may need learning platforms and student portals. Retail businesses may need inventory, ordering and customer systems. Professional service firms may benefit from client portals, document workflows, project tools and reporting.',
      "The right solution depends on the organisation's users and processes.",
    ],
  },
];

const areas = [
  'Glasgow City Centre',
  'Merchant City',
  'Finnieston',
  'Anderston',
  'Partick',
  'Hillhead',
  'Maryhill',
  'Dennistoun',
  'Govan',
  'Shawlands',
  'Pollokshields',
  'Govanhill',
  'Battlefield',
  'Mount Florida',
  'Cathcart',
  'Anniesland',
  'Scotstoun',
  'Springburn',
  'Parkhead',
  'Baillieston',
];

const otherLocations = {
  text: [
    'We also serve businesses in other parts of the Glasgow City Region and across the UK. Our work is delivered remotely, so your location within Glasgow does not require a local Clickmasters office.',
    'We also work with businesses in other UK locations:',
  ],
  items: [
    [{ label: 'London', href: `${SITE}/locations/london` }],
    [{ label: 'Manchester', href: `${SITE}/locations/manchester` }],
    [{ label: 'Birmingham', href: `${SITE}/locations/birmingham` }],
    [{ label: 'Leeds', href: `${SITE}/locations/leeds` }],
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
    if (part.strong) {
      return (
        <strong key={part.strong} className="font-semibold text-primary">
          {part.strong}
        </strong>
      );
    }
    return (
      <Link key={part.href} href={part.href} className={linkClass}>
        {part.label}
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
      <Blocks blocks={entry.outro} />
    </>
  );
}

function EmailLine() {
  return (
    <p>
      <strong className="text-white">Email:</strong>{' '}
      <a href={`mailto:${EMAIL}`} className={`break-all ${heroLinkClass}`}>
        {EMAIL}
      </a>
    </p>
  );
}

function PhoneLine({ label }) {
  return (
    <p>
      <strong className="text-white">{label}</strong>{' '}
      <a href={PHONE_HREF} className={`whitespace-nowrap ${heroLinkClass}`}>
        {PHONE}
      </a>
    </p>
  );
}

export default function GlasgowLocationPage() {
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
            <p className="mb-4 font-heading text-base md:text-lg font-semibold text-white/85">
              Software Development Services for Growing Glasgow Businesses
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Software Development Company Glasgow
            </h1>
            {heroIntro.map((text) => (
              <p key={text} className="mt-5 font-body text-lg leading-8 text-white/80">
                {text}
              </p>
            ))}
          </div>
          <h2 className="mt-12 font-heading text-2xl font-bold text-white">Clickmasters at a glance</h2>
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
              Tell us what you want to improve, build or replace.
            </p>
            <div className="mt-5 flex flex-col gap-2 font-body text-lg text-white/85">
              <PhoneLine label="Call:" />
              <EmailLine />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <p className="mb-3 font-heading text-base font-semibold text-accent">About Clickmasters</p>
            <H2>A Software Development Partner for Glasgow Businesses</H2>
            <Entry entry={about} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>All Software Development Services</H2>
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
                'A well-managed project needs clear stages and agreed decisions. Our process helps define the work, review progress and prepare the software for use.',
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
          <H2>Industries We Serve in Glasgow</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Glasgow has a varied business economy, with established activity in financial and professional services, manufacturing, life sciences, energy, technology and creative industries. These sectors use different systems, but many share a need for reliable data, connected processes and useful digital services.',
                'Our services can support organisations working in these areas. The examples below describe possible software needs, not a claim that Clickmasters has completed projects for Glasgow organisations in each sector.',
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
            <H2>Areas We Serve in Glasgow</H2>
            <Blocks
              blocks={[
                'Clickmasters serves businesses across Glasgow through remote software development and project collaboration. We can discuss requirements with organisations in the city centre, the West End, the East End, the Southside and surrounding neighbourhoods.',
                'Areas include:',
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

      {/* Contact */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <h2 className="mx-auto max-w-3xl font-heading text-2xl md:text-3xl font-semibold leading-snug text-white">
            Discuss your Glasgow software project
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-8 text-white/80">
            Tell us about the system you want to build, improve or replace. We can discuss your requirements and the
            next steps.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-lg text-white/85">
            <EmailLine />
            <PhoneLine label="Phone:" />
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
    </div>
  );
}
