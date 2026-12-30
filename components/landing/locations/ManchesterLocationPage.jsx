// components/landing/locations/ManchesterLocationPage.jsx
// Dedicated content for /locations/manchester (rendered by app/(landing)/locations/manchester/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// The page serves businesses in Manchester: never add a Manchester office or address claim.
// Links: only the URLs from the brief, each linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const MANCHESTER_META_TITLE = 'Software Development Company Manchester | ClickMasters';
export const MANCHESTER_META_DESCRIPTION =
  'ClickMasters provides software development services to businesses in Manchester, including custom software, web and mobile apps, AI solutions, cybersecurity and ongoing support.';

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
    question: 'What does a software development company in Manchester do?',
    answer: [
      'A software development company plans, builds and improves digital products and business systems. This can include custom applications, websites, mobile apps, integrations and software maintenance. The right service depends on the business problem and what the software needs to do.',
    ],
  },
  {
    question: 'How much does custom software development cost?',
    answer: [
      'The cost depends on the features, complexity, integrations, user roles, data requirements and testing needed. A small application and a larger business platform have different requirements, so a reliable price needs a defined scope.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    question: 'How long does a software development project take?',
    answer: [
      'The timeline depends on the size and complexity of the project, the number of features, third-party integrations and how quickly requirements and feedback are provided. We discuss the expected work and dependencies during planning rather than promise a standard timeline for every project.',
    ],
  },
  {
    question: 'Can you work remotely with businesses in Manchester?',
    answer: [
      'Yes. We can work with businesses in Manchester remotely. Requirements, project discussions, progress reviews and feedback can be handled through agreed communication methods. The working arrangements are discussed at the start of the project.',
    ],
  },
  {
    question: 'What technologies do you use for software and app development?',
    answer: [
      'The technologies depend on the application and its requirements. The choice may involve frontend and backend frameworks, databases, APIs, cloud services and mobile development tools.',
      'We consider functionality, integration needs, maintainability and future development before selecting a suitable technical approach.',
    ],
  },
  {
    question: 'Can you integrate new software with our existing systems?',
    answer: [
      'Yes. Where the systems support suitable integration methods, we can plan connections with existing business applications and third-party services. This may involve APIs, databases, customer systems, ecommerce platforms or other tools. The available options depend on the systems and access provided.',
    ],
  },
  {
    question: 'Can you provide cybersecurity services for SMEs and healthcare businesses?',
    answer: [
      'We can discuss cybersecurity support covering areas such as endpoint and cloud security, account access, permissions, vulnerability management, patching and general monitoring and reporting. The work depends on your systems and security requirements. Businesses handling personal or patient information should also consider their data protection responsibilities.',
    ],
  },
  {
    question: 'Do you provide software maintenance after launch?',
    answer: [
      'Yes. We can discuss ongoing support based on the application and the level of service required. This may include updates, bug fixes, performance improvements, integration support and further development as your business needs change.',
    ],
  },
];

export const manchesterFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

const heroIntro = [
  'Businesses need software that fits the way they work. But off-the-shelf tools do not always support every process. Teams may rely on spreadsheets, enter the same information into different systems or struggle with disconnected applications.',
  'ClickMasters provides software development services to businesses in Manchester. We build custom software, websites, web applications, mobile apps and AI solutions. We also help businesses improve existing systems, connect applications and manage ongoing technical needs.',
  'Whether you are planning a new product, replacing an older system or improving daily operations, we can help you define the requirements and choose a suitable approach.',
];

const servicesForBusinesses = [
  'ClickMasters works with startups, SMEs and established organisations that need software to support their business goals. Our work covers the planning, design, development and improvement of digital products and business systems.',
  'A project may involve a new customer platform, an internal business application, an ecommerce website or a mobile app for staff and customers. We consider how the software will be used, which systems it needs to connect with and what may be required as the business grows.',
  'Our aim is to create software that addresses a clear business need and is practical to use, maintain and develop further.',
];

const about = [
  'ClickMasters is a software development company serving businesses across the UK, including Manchester. We work across custom software, web and mobile development, AI, design and ongoing technical support.',
  'Our experience spans different business needs and industries. This helps us understand that a useful solution must do more than work on launch day. It should fit the way people work, handle information reliably and support future changes.',
];

const companyFigures = [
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
      'Custom software is useful when standard tools cannot support your business processes. We develop applications around your workflows, user roles and operational needs.',
      'Our custom software services can include:',
    ],
    items: [
      'Business management and workflow systems.',
      'Customer, supplier and employee portals.',
      'Internal dashboards and reporting tools.',
      'Database design and information management.',
      'API development and third-party integrations.',
      'Legacy software improvement and modernisation.',
      'Business process automation.',
    ],
    outro: [
      'For example, a company may need one system to manage orders, stock and customer information instead of using separate spreadsheets. We can assess the process and plan an application around the requirements.',
      'Businesses searching for a bespoke software development company in Manchester can assess providers by how well they understand their workflows, integrations and long-term requirements.',
      { before: 'Explore our ', label: 'software development services', href: `${SITE}/software-development` },
    ],
  },
  {
    title: 'Web Development',
    intro: [
      'We develop websites and browser-based applications for businesses that need a reliable online presence or a digital platform for customers and staff. Web development can range from a business website to a more advanced application with user accounts and connected systems.',
      'Our web development work can include:',
    ],
    items: [
      'Business websites and ecommerce platforms.',
      'Custom web applications and customer portals.',
      'Responsive layouts for desktop, tablet and mobile.',
      'Content management systems.',
      'Frontend and backend development.',
      'Database and API integrations.',
      'Website improvements and ongoing maintenance.',
    ],
    outro: [
      'A website presents information and services online. A web application supports tasks through interactive features, accounts, forms, dashboards or business workflows. We help define the right type of solution before development begins.',
      'For businesses comparing web development companies in Manchester, the important questions include what the website must do, which systems it needs to connect with and who will maintain it after launch. When comparing affordable web development services in Manchester, businesses should also consider the scope, functionality and ongoing costs included in each proposal. Comparing the top web development companies in Manchester should involve more than looking at the initial price.',
      { before: 'Find out more: ', label: 'web development', href: `${SITE}/web-development` },
    ],
  },
  {
    title: 'Mobile App Development',
    intro: [
      'Mobile applications help customers and employees access services and complete tasks using their phones or tablets. We develop apps around the intended users, features and business requirements.',
      'Our mobile app development services can include:',
    ],
    items: [
      'iOS and Android applications.',
      'Cross-platform app development.',
      'Mobile app MVPs for startups.',
      'User registration and account management.',
      'Push notifications and in-app features.',
      'API and backend integration.',
      'Testing, release preparation and maintenance.',
    ],
    outro: [
      'For logistics businesses, an app may support job allocation, delivery updates or communication between drivers and office teams. For other businesses, it may provide customer access, bookings, account information or staff tools.',
      'The choice between native and cross-platform development depends on the required features, device needs, budget and future plans. We consider these factors during project planning. Businesses comparing providers for the best mobile app development company in Manchester should look at the proposed development approach, integration needs and support after release.',
      { before: 'Explore our ', label: 'mobile development services', href: `${SITE}/mobile-development` },
    ],
  },
  {
    title: 'AI Development and Automation',
    intro: [
      'AI can help businesses reduce repetitive work, process information and support decisions. The right use case depends on the available data, the task and how the results will be checked.',
      'Our AI services can include:',
    ],
    items: [
      'AI-powered business applications.',
      'AI chatbots and virtual assistants.',
      'Generative AI solutions.',
      'Document processing and information extraction.',
      'AI workflow automation.',
      'Predictive and data-driven applications.',
      'Integration of AI features with existing software.',
    ],
    outro: [
      'For example, a professional services firm may want to extract information from documents or help staff find information across internal resources. A useful solution needs suitable data, clear access rules and a way to assess the quality of its outputs.',
      'We consider data quality, integration needs, user oversight and output evaluation when planning AI projects.',
      { before: 'Explore our ', label: 'AI services', href: `${SITE}/artificial-intelligence-ai` },
    ],
  },
  {
    title: 'UI/UX Design',
    intro: [
      'A digital product should be easy to understand and use. UI/UX design helps make sure that users can find information, complete tasks and move through an application without unnecessary difficulty.',
      'Our design work can include:',
    ],
    items: [
      'User research and requirement review.',
      'User journeys and information structure.',
      'Wireframes and screen layouts.',
      'Interface design for web and mobile.',
      'Interactive prototypes.',
      'Design systems and reusable components.',
      'Design reviews before development.',
    ],
    outro: [
      'We consider the needs of the people who will use the product. This helps keep the interface clear and makes important tasks easier to complete.',
    ],
  },
  {
    title: 'Cybersecurity Services',
    intro: [
      'Businesses need to protect their systems, accounts and information from common security risks. Our cybersecurity support can help organisations review important areas and improve their security practices.',
      'Support may cover:',
    ],
    items: [
      'Endpoint and device security.',
      'Cloud and Microsoft 365 security considerations.',
      'Identity and access management.',
      'User permissions and account protection.',
      'Vulnerability and patch management.',
      'General security monitoring and reporting.',
      'Practical guidance on data protection and recovery.',
    ],
    outro: [
      'Security requirements differ between businesses. An ecommerce company may need to protect customer accounts and payment-related systems. A healthcare provider or dental practice may need careful controls around access to patient information.',
      "Businesses searching for cybersecurity services in Manchester should consider which systems need protection and what support is available. We can discuss the systems in use and the areas that need attention. Security requirements should be assessed against the organisation's risks and responsibilities.",
    ],
  },
  {
    title: 'Software Support and Maintenance',
    intro: [
      'Software needs attention after it goes live. Updates, changing business requirements and connected services can all affect how an application works.',
      'Our support and maintenance services can include:',
    ],
    items: [
      'Software updates and improvements.',
      'Bug investigation and fixes.',
      'Performance checks and optimisation.',
      'Application and integration support.',
      'Compatibility updates.',
      'Technical guidance for future changes.',
      'Ongoing development based on new requirements.',
    ],
    outro: [
      'The level of support depends on the application and the agreed scope. We can discuss the support needed for an existing product or software developed as part of a new project.',
    ],
  },
];

const reasons = [
  {
    title: 'Experience Across Different Projects',
    text: [
      'Our experience across 200+ projects, 50+ clients and 12+ industries gives us exposure to different software requirements. We use that experience to understand the problem before recommending an approach.',
      'Businesses comparing the best software development companies in Manchester should consider relevant experience, project communication, technical fit and the ability to support the product after launch.',
    ],
  },
  {
    title: 'Clear Scope and Project Expectations',
    text: [
      'A clear scope helps prevent misunderstandings. We discuss the required features, users, integrations, assumptions and dependencies before agreeing on the development work.',
      'Where the requirements are sufficiently defined, the project can be priced against an agreed scope. Changes outside that scope can be reviewed before further work is agreed.',
    ],
  },
  {
    title: 'Communication Throughout Development',
    text: [
      'You should be able to understand what is happening during your project. We discuss requirements, review progress and provide opportunities to check the work as it develops.',
      'This gives you a chance to raise questions and review important decisions before they affect later stages.',
    ],
  },
  {
    title: 'Software Built Around Your Business',
    text: [
      'Different organisations have different processes. We consider how your team works, which tasks need support and how the software will fit with your existing systems.',
      'The result should address the agreed business requirements rather than add features that do not serve a clear purpose.',
    ],
  },
  {
    title: 'Ownership of Your Software',
    text: ['You own the software we build for you.'],
  },
  {
    title: 'Support Beyond Launch',
    text: [
      'A launch is not the end of a software project. We can discuss maintenance, updates and further development so that your application can continue to support changing business needs.',
    ],
  },
];

const processSteps = [
  {
    title: 'Step 1: Paid Discovery',
    text: [
      'We begin by understanding the business problem and what the software needs to achieve. Discovery is paid and helps define the project before development is agreed.',
      'This stage may cover:',
    ],
    items: [
      'Business goals and user requirements.',
      'Existing systems and workflows.',
      'Required features and integrations.',
      'Technical considerations and dependencies.',
      'Project scope and delivery priorities.',
    ],
  },
  {
    title: 'Step 2: Scope and Planning',
    text: [
      'We use the discovery findings to define the work. This includes the features, deliverables, responsibilities and assumptions that will guide the project.',
      'We also identify important dependencies, such as access to existing systems, third-party services or business data.',
    ],
  },
  {
    title: 'Step 3: Design and Development',
    text: [
      'The solution is designed and developed against the agreed requirements. Where design is part of the project, we review the user journeys and interfaces before or during implementation.',
      "The technical approach considers the application's functionality, data, integrations and future needs.",
    ],
  },
  {
    title: 'Step 4: Testing and Review',
    text: [
      'We test the agreed functionality and review how the software behaves. This may include checking user journeys, forms, integrations, permissions and performance requirements.',
      'Issues found during testing are addressed within the agreed scope.',
    ],
  },
  {
    title: 'Step 5: Deployment and Handover',
    text: [
      'Once the solution is ready, we prepare it for deployment and handover. The activities depend on the project and may include release preparation, configuration, documentation and guidance for users.',
    ],
  },
  {
    title: 'Step 6: Ongoing Support',
    text: [
      'After launch, we can discuss support, maintenance and future improvements. This helps you plan for updates and changing requirements as the business develops.',
    ],
  },
];

const industries = [
  {
    title: 'Logistics',
    text: 'Logistics companies may need systems for dispatch, delivery planning, job allocation and operational updates. Custom applications can help connect information used by office teams, drivers and customers.',
  },
  {
    title: 'Manufacturing',
    text: 'Manufacturers may need better ways to manage production information, stock, orders and internal workflows. Software can help connect business processes and reduce reliance on disconnected records.',
  },
  {
    title: 'E-commerce and Retail',
    text: 'Online retailers need their websites and business systems to work together. Ecommerce platforms can connect product information, inventory, orders, payments and customer accounts.',
  },
  {
    title: 'Media',
    text: 'Media businesses may need content platforms, subscription systems, digital products or tools for managing publishing workflows. Web applications can help teams organise content and provide digital services to their audiences.',
  },
  {
    title: 'Healthcare',
    text: 'Healthcare organisations handle sensitive information and need suitable access controls. Applications and connected systems should be planned with data protection, user permissions and reliable information handling in mind.',
  },
  {
    title: 'Professional Services',
    text: 'Firms such as consultancies and legal or financial service providers may need client portals, document workflows, reporting tools and CRM integrations. These systems can help organise information and reduce repetitive administrative tasks.',
  },
];

const areas = [
  'Manchester City Centre',
  'Northern Quarter',
  'Deansgate',
  'Didsbury',
  'Salford',
  'Stockport',
  'Trafford',
  'Greater Manchester',
];

const areasOutro = [
  'We work with businesses that need custom software, websites, mobile applications, AI solutions and technical support. Our services can be discussed remotely, with project communication arranged around the needs of each client.',
  {
    before: 'We also serve businesses in other UK locations. See our ',
    label: 'London software development services',
    href: `${SITE}/locations/london`,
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

function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
      {EMAIL}
    </a>
  );
}

function PhoneLink() {
  return (
    <a href={PHONE_HREF} className={heroLinkClass}>
      {PHONE}
    </a>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function ManchesterLocationPage() {
  return (
    <div className="min-h-screen bg-background pt-18 relative overflow-x-clip">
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
              Software Development Company in Manchester
            </h1>
            {heroIntro.map((text) => (
              <p key={text} className="mt-5 font-body text-lg leading-8 text-white/80">
                {text}
              </p>
            ))}
            <p className="mt-8 font-body text-lg leading-8 text-white/85">
              <strong className="font-heading font-semibold text-white">Discuss your project:</strong> <EmailLink />
              {' | '}
              <PhoneLink />
            </p>
          </div>
        </div>
      </section>

      {/* Services for businesses + About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Software Development Services for Businesses in Manchester</H2>
            <Blocks blocks={servicesForBusinesses} className="mt-5 text-lg" />
          </div>
          <div className="mt-16 max-w-5xl">
            <H2>About ClickMasters</H2>
            <Blocks blocks={about} className="mt-5 text-lg" />
            <Blocks blocks={['Our company figures are:']} className="mt-8 text-lg" />
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {companyFigures.map(({ value, label }) => (
              <li key={label} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <span className="block font-heading text-3xl font-bold text-accent">{value}</span>{' '}
                <span className="mt-1 block font-body text-base text-slate-600">{label}</span>
              </li>
            ))}
          </ul>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'We focus on clear requirements, practical development and communication throughout the project. You can discuss your goals with us before deciding on the scope and next steps.',
              ]}
              className="mt-8 text-lg"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Services</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'We provide a range of development and technical services for businesses in Manchester. Each project is shaped around its requirements, users and existing systems.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md lg:last:odd:col-span-2"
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
                'Choosing a development partner involves more than comparing a list of services. You need to understand how the work will be planned, how decisions will be made and what you can expect from the finished product.',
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
          <H2>Our Process</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'We follow a structured process to understand the requirements, plan the work and deliver the agreed solution.',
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
          <H2>Industries We Serve in Manchester</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                "Businesses across different sectors need software that supports their operations, customers and staff. We work with a range of industries and consider each organisation's requirements when planning a solution.",
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
            <H2>Areas We Serve</H2>
            <Blocks
              blocks={[
                'ClickMasters provides software development and related services to businesses across Manchester and nearby areas, including:',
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
          <H2>FAQs</H2>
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
            Discuss your software project.
          </p>
          <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-8 text-white/80">
            If your business needs a new application, a better website, a mobile product or help improving existing
            systems, contact ClickMasters to discuss your requirements.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            <p>
              <strong className="text-white">Email:</strong> <EmailLink />
            </p>
            <p>
              <strong className="text-white">Phone:</strong> <PhoneLink />
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
