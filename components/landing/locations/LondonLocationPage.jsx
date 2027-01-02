// components/landing/locations/LondonLocationPage.jsx
// Dedicated content for /locations/london (rendered by app/(landing)/locations/london/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// The page serves businesses in London: never add a London office or address claim.
// Links: only the URLs from the brief, each linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const LONDON_META_TITLE = 'Software Development Company London | ClickMasters';
export const LONDON_META_DESCRIPTION =
  'ClickMasters provides software development services in London, including custom software, web and mobile apps, AI development, UI/UX design and ongoing support.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass =
  'break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs (answers are lists of paragraphs). The FAQPage schema uses the
// same questions and answers without the list number.
const faqs = [
  {
    question: 'How much does custom software development cost?',
    answer: [
      'The cost depends on the features, design, integrations, data requirements and complexity of the application. A smaller business tool will have different requirements from a large platform with several user roles and connected systems.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
      'After understanding your requirements, we can discuss the project scope and an appropriate cost.',
    ],
  },
  {
    question: 'How long does it take to develop custom software?',
    answer: [
      'The delivery time depends on the size of the project, required features, integrations and testing needs. A focused application and a complex enterprise platform require different levels of work.',
      'We discuss the scope and dependencies before agreeing on a delivery plan.',
    ],
  },
  {
    question: 'Can you work with businesses in London remotely?',
    answer: [
      'Yes. We can discuss requirements, project progress, reviews and technical decisions remotely. The communication and review arrangements can be agreed according to the project and the people involved. London businesses looking to outsource software development can discuss remote delivery arrangements with us.',
    ],
  },
  {
    question: 'What technologies do you use for software development?',
    answer: [
      'The technologies depend on the application and its requirements. The choice may involve frontend and backend frameworks, databases, APIs, cloud services and mobile development tools.',
      'We consider functionality, integration needs, maintainability and future development before selecting a suitable technical approach.',
    ],
  },
  {
    question: 'Can you integrate new software with our existing systems?',
    answer: [
      'Yes. Software can be designed to connect with suitable existing applications through APIs and other integration methods. The work depends on the systems involved, available interfaces, authentication requirements and the information that needs to be exchanged.',
      'We review these dependencies during project discovery.',
    ],
  },
  {
    question: 'How do you approach software security?',
    answer: [
      'Security requirements depend on the type of application and the data it handles. Relevant considerations can include authentication, user permissions, secure data handling, access controls and testing.',
      'We discuss these requirements as part of the project scope and development planning.',
    ],
  },
  {
    question: 'Do you provide software maintenance after launch?',
    answer: [
      'Yes. Support and maintenance can cover agreed bug fixes, updates, improvements and further development. The required work and support arrangements depend on the application and your ongoing needs.',
    ],
  },
  {
    question: 'Who owns the software developed by ClickMasters?',
    answer: [
      'Software ownership and intellectual property are addressed as part of the project agreement. The agreed ownership and handover arrangements should be clear before development begins.',
    ],
  },
];

export const londonFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

const heroIntro = [
  'Businesses need software that fits the way they work. Off-the-shelf products may not support every process, while disconnected systems can create extra work, delays and data problems.',
  'ClickMasters provides software development services to businesses in London. We build custom business applications, web platforms, mobile apps and AI-powered solutions. We also help businesses improve existing software and connect different systems.',
  'Whether you are planning a new product, replacing an outdated application or improving an existing process, we can help you define the requirements and plan the development work. If you are considering bespoke software development in London, this page explains the services and development support available.',
];

const partnerIntro = [
  'ClickMasters helps businesses turn operational needs and product ideas into working software. Our services cover the main stages of development, from understanding requirements and designing the user experience to building, testing and maintaining applications.',
  'We work across different business needs, including internal systems, customer-facing platforms, mobile applications, SaaS products and software integrations.',
  'Our experience includes projects across different industries and business types. This helps us understand that each project has its own requirements, users and technical challenges. When comparing software development companies in London, consider their experience, approach to project scope, communication and ability to support your technical requirements.',
];

const experience = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
  { value: '99.9%', label: 'Uptime' },
];

// Each service: intro blocks, bullets, closing blocks. A block is a plain
// paragraph (string) or a paragraph with one link ({ before, label, after, href }).
const services = [
  {
    title: 'Custom Software Development',
    intro: [
      'When standard software does not fit your business processes, a custom application can provide the functionality you need. Custom software focuses on business-specific systems and workflows, built around your requirements, users and daily operations.',
      'Our custom software development services can include:',
    ],
    items: [
      'Business management and internal applications.',
      'Workflow and process automation.',
      'Customer and employee portals.',
      'Custom dashboards and reporting.',
      'Database and application development.',
      'Third-party software and API integrations.',
      'Improvements to existing business systems.',
    ],
    outro: [
      'We first identify the problem the software needs to solve. This helps define the required features, user roles and project scope before development begins. If you are looking for a custom software development company in London, it is important to assess how well a provider understands your business processes and technical needs.',
      {
        before: 'For an overview of our wider capabilities, visit ',
        label: 'software development',
        href: `${SITE}/software-development`,
      },
    ],
  },
  {
    title: 'Web Development',
    intro: [
      'A website and a web application serve different purposes. Web development focuses on browser-based websites and applications, from business websites to platforms that support accounts, transactions, business processes and interactive services.',
      'Our web development work can include:',
    ],
    items: [
      'Custom business websites and web applications.',
      'Customer portals and account systems.',
      'Ecommerce and online service platforms.',
      'Frontend and backend development.',
      'Database-driven applications.',
      'Admin panels and reporting dashboards.',
      'API and third-party integrations.',
      'Website improvements and ongoing updates.',
    ],
    outro: [
      'We consider how users will access the application, what information it needs to manage and how it will connect with other systems.',
      { before: 'Explore our ', label: 'web development services', href: `${SITE}/web-development` },
    ],
  },
  {
    title: 'Mobile App Development',
    intro: [
      'Mobile development focuses on iOS and Android applications. A mobile application can help customers access your services or allow employees to complete tasks while away from a desktop computer. The right development approach depends on the features, devices and user experience your application needs.',
      'Our mobile app development services can include:',
    ],
    items: [
      'iOS and Android applications.',
      'Native and cross-platform development.',
      'User registration and secure login.',
      'API and backend integration.',
      'Push notifications.',
      'Payment and account functionality.',
      'Mobile app testing and deployment.',
      'Post-launch improvements and maintenance.',
    ],
    outro: [
      'Native development may suit applications that need specific platform features or performance. Cross-platform development may suit products that share most features across iOS and Android. We consider the project requirements before recommending an approach. When choosing a mobile app development company in London, you should also consider platform requirements, integration needs and post-launch support.',
      {
        before: 'Find out more about our ',
        label: 'mobile development services',
        href: `${SITE}/mobile-development`,
      },
    ],
  },
  {
    title: 'AI Software Development',
    intro: [
      'AI can help businesses process information, support users and automate parts of their operations. It needs to solve a clear business problem rather than be added simply because the technology is available.',
      'Our AI development services can include:',
    ],
    items: [
      'Custom AI application development.',
      'AI chatbots and virtual assistants.',
      'Generative AI applications.',
      'AI agents and workflow automation.',
      'Document processing and information extraction.',
      'Predictive analytics.',
      'AI integration with existing software.',
      'Knowledge-based applications using business data.',
    ],
    outro: [
      'We consider data quality, integration requirements and how AI outputs will be evaluated before recommending an approach. AI solutions also need suitable testing and monitoring to help identify inaccurate outputs and operational issues.',
      { before: 'Explore our ', label: 'AI services', href: `${SITE}/artificial-intelligence-ai` },
    ],
  },
  {
    title: 'UI/UX Design',
    intro: [
      'Good design helps people understand and use software. A confusing interface can make even a well-built application difficult to use.',
      'Our UI/UX design services can include:',
    ],
    items: [
      'User research and requirements.',
      'User journeys and information architecture.',
      'Wireframes and page layouts.',
      'Interface and visual design.',
      'Interactive prototypes.',
      'Responsive design for different screen sizes.',
      'Usability testing and design improvements.',
      'Design handover for development.',
    ],
    outro: [
      'We consider the needs of the people who will use the product. This helps keep the interface clear and makes important tasks easier to complete.',
    ],
  },
  {
    title: 'Software Support and Maintenance',
    intro: [
      'Software needs attention after launch. Updates, changing business requirements and new system dependencies can affect how an application works over time.',
      'Support and maintenance can include:',
    ],
    items: [
      'Bug investigation and fixes.',
      'Software updates and improvements.',
      'Performance checks.',
      'Security and dependency updates.',
      'Database and application maintenance.',
      'Changes to existing features.',
      'Support for future development.',
      'Assistance with software integrations.',
    ],
    outro: [
      'The support required depends on the application, its users and the agreed maintenance scope. We can discuss the work needed to keep your software useful as your business changes.',
    ],
  },
];

const reasons = [
  {
    title: 'Experience Across Different Projects',
    text: [
      'Our experience covers 200+ projects, 50+ clients and 12+ industries. This provides a broad understanding of different business requirements, application types and development challenges.',
    ],
  },
  {
    title: 'A Practical Approach to Project Scope',
    text: [
      'A clear scope helps everyone understand what needs to be built. We discuss the required features, priorities, dependencies and expected deliverables before agreeing on the development work.',
      {
        before: 'For help with planning costs, read our guide to setting a ',
        label: 'budget for custom software',
        after: '.',
        href: `${SITE}/blog/budget-for-custom-software`,
      },
    ],
  },
  {
    title: 'Clear Project Communication',
    text: [
      'You should be able to understand what is happening during development. Requirements, decisions, reviews and changes need to be communicated clearly so that project expectations remain aligned.',
    ],
  },
  {
    title: 'Software Built Around Your Requirements',
    text: [
      'Your business may have processes that standard products cannot support. Custom development allows the application to reflect your workflows, users and required functionality.',
    ],
  },
  {
    title: 'Quality and Security Considerations',
    text: [
      'Testing helps identify defects before software reaches users. Security also needs to be considered throughout development, including user access, data handling and system integrations.',
      'The right checks depend on the type of application and the information it handles.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: 'Step 1: Paid Discovery',
    text: [
      'We begin by understanding your business, users and project requirements. Discovery is paid and helps establish what needs to be built before the main development work is agreed.',
      'This stage can cover:',
    ],
    items: [
      'Business goals and current problems.',
      'User needs and required features.',
      'Existing applications and integrations.',
      'Technical requirements and dependencies.',
      'Project scope and priorities.',
      'Initial delivery planning.',
    ],
  },
  {
    title: 'Step 2: Requirements and Planning',
    text: [
      'We organise the findings into a clearer development plan. This includes identifying the main features, expected behaviour, project dependencies and delivery priorities.',
      'The scope and proposed cost can then be reviewed before development begins.',
    ],
  },
  {
    title: 'Step 3: UI/UX Design and Architecture',
    text: [
      'We plan how the software will work and how users will interact with it. Where design is required, this may include wireframes, interface layouts and prototypes.',
      "The technical approach considers the application's functionality, data, integrations and future needs.",
    ],
  },
  {
    title: 'Step 4: Development',
    text: [
      'The agreed features are developed according to the project scope. This may involve frontend and backend work, databases, APIs, mobile applications and third-party integrations.',
      'Progress and important decisions should be reviewed during delivery.',
    ],
  },
  {
    title: 'Step 5: Testing and Quality Checks',
    text: [
      'The software is tested to identify problems before release. Checks depend on the application and may cover functionality, user flows, integrations, performance and security-related requirements.',
      'Issues found during testing are addressed within the agreed scope.',
    ],
  },
  {
    title: 'Step 6: Deployment and Handover',
    text: [
      'Once the software is ready for release, it is prepared for deployment. The handover covers the agreed deliverables and relevant project information.',
    ],
  },
  {
    title: 'Step 7: Support and Improvements',
    text: [
      'After launch, the software may need bug fixes, updates, maintenance or new features. Any ongoing support and future development work can be discussed and agreed according to your requirements.',
    ],
  },
];

const industries = [
  {
    title: 'Finance and Financial Services',
    text: 'Financial businesses may need customer portals, internal management systems, reporting tools and integrations with other business applications. Software must handle sensitive information carefully, with suitable access controls and data protection measures.',
  },
  {
    title: 'Healthcare',
    text: 'Healthcare organisations may need patient-facing applications, appointment systems, portals and tools for managing information. A healthcare software development company in London should understand the importance of privacy, permissions, data handling and the systems that need to exchange information.',
  },
  {
    title: 'Retail and Ecommerce',
    text: 'Retail businesses may need e-commerce platforms, inventory systems, customer accounts and order management tools. Integrations can help connect online services with other business systems.',
  },
  {
    title: 'Logistics and Transport',
    text: 'Logistics businesses often manage schedules, orders, deliveries and operational information. Custom applications can help organise workflows, provide visibility and connect information across different systems.',
  },
  {
    title: 'Education and Training',
    text: 'Education providers may need learning platforms, student portals, course management systems and administrative applications. The software should make important information and tasks easier for students, staff and administrators.',
  },
  {
    title: 'Property and Construction',
    text: 'Property and construction businesses may use software for project tracking, property information, customer management and internal workflows. Custom systems can help bring information together and reduce reliance on disconnected tools.',
  },
  {
    title: 'Professional Services',
    text: 'Consultancies and other professional service firms may need client portals, document management, workflow systems and reporting applications. These tools can support everyday operations and improve how information is organised.',
  },
  {
    title: 'Technology and SaaS',
    text: "Technology businesses may need MVPs, SaaS platforms, APIs, customer dashboards and AI-powered features. Development should consider the product's users, integrations, data requirements and future changes.",
  },
];

const areas = [
  'City of London',
  'Westminster',
  'Camden',
  'Shoreditch',
  'Canary Wharf',
  'Southwark',
  'Kensington',
  'Hammersmith',
  'Greenwich',
  'Stratford',
  'Croydon',
  'Richmond',
];

const areasOutro = [
  'These areas include financial services businesses that need secure systems and integrations, retail companies managing ecommerce and inventory, professional services firms organising client workflows, and technology businesses developing digital products and SaaS platforms.',
  {
    before: 'We also serve businesses in other parts of the UK. Visit our ',
    label: 'Manchester location page',
    after: ' to learn more about our services there',
    href: `${SITE}/locations/manchester`,
  },
];

// Same content width as the service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const listClass =
  'mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent';

function H2({ children }) {
  return (
    <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
  );
}

function Blocks({ blocks = [], className = 'mt-4 text-base md:text-lg' }) {
  return blocks.map((block) => (
    <p key={block.href ?? block} className={`font-body leading-7 text-slate-600 ${className}`}>
      {typeof block === 'string' ? (
        block
      ) : (
        <>
          {block.before}
          <Link href={block.href} className={linkClass}>
            {block.label}
          </Link>
          {block.after}
        </>
      )}
    </p>
  ));
}

function ContactLines() {
  return (
    <>
      <p>
        <strong className="text-white">Email:</strong>{' '}
        <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
          {EMAIL}
        </a>
      </p>
      <p>
        <strong className="text-white">Phone:</strong>{' '}
        <a href={PHONE_HREF} className={heroLinkClass}>
          {PHONE}
        </a>
      </p>
    </>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function LondonLocationPage() {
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
              Software Development Company in London
            </h1>
            {heroIntro.map((text) => (
              <p key={text} className="mt-5 font-body text-lg leading-8 text-white/80">
                {text}
              </p>
            ))}
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Discuss your software project with ClickMasters.
            </p>
            <div className="mt-3 space-y-1 font-body text-lg leading-8 text-white/85">
              <ContactLines />
            </div>
          </div>
        </div>
      </section>

      {/* Development partner */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>A Software Development Partner Serving Businesses in London</H2>
            <Blocks blocks={partnerIntro} className="mt-5 text-lg" />
            <Blocks blocks={['Our company experience:']} className="mt-8 text-lg" />
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {experience.map(({ value, label }) => (
              <li key={label} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <span className="block font-heading text-3xl font-bold text-accent">{value}</span>{' '}
                <span className="mt-1 block font-body text-base text-slate-600">{label}</span>
              </li>
            ))}
          </ul>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'The right solution depends on your goals, existing systems, users and budget. We start by understanding these requirements before recommending an approach.',
              ]}
              className="mt-8 text-lg"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Software Development Services in London</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'We provide software, web, mobile, AI, design and support services. You can use these services to build a new product, improve an existing application or connect systems across your business.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Blocks blocks={s.intro} />
                <ul className={listClass}>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Blocks blocks={s.outro} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters?</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Choosing a software development company involves more than comparing services. You need to understand how the team approaches your requirements, communicates during delivery and handles the software after development.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                <Blocks blocks={r.text} className="mt-3 text-base" />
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
                'A structured process helps turn an initial idea into a defined project. The exact activities depend on the size and requirements of the work.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <div className="max-w-4xl">
                  <Blocks blocks={step.text} />
                  {step.items && (
                    <ul className={listClass}>
                      {step.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Industries We Serve in London</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Businesses across different sectors use software to manage information, improve processes and provide services to customers. Our development services can support the following industry needs.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {industries.map((industry) => (
              <div key={industry.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{industry.title}</h3>
                <Blocks blocks={[industry.text]} className="mt-3 text-base" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Areas We Serve in London</H2>
            <Blocks
              blocks={[
                'ClickMasters provides software development services to businesses across London. This includes organisations operating in central, north, south, east and west London.',
                'Areas served include:',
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
            <Blocks blocks={areasOutro} className="mt-6 text-lg" />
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
                  <Blocks blocks={f.answer} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing contact details */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <p className="mx-auto max-w-3xl font-heading text-2xl md:text-3xl font-semibold leading-snug text-white">
            Discuss your project with ClickMasters.
          </p>
          <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-8 text-white/80">
            If your business needs custom software, a web application, a mobile app or an AI-powered solution, contact
            ClickMasters to discuss your requirements.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            <ContactLines />
          </div>
        </div>
      </section>
    </div>
  );
}
