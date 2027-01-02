// components/landing/locations/BirminghamLocationPage.jsx
// Dedicated content for /locations/birmingham (rendered by app/(landing)/locations/birmingham/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// The page serves businesses in Birmingham: never add a Birmingham office or address claim.
// Links: only the URLs from the brief, on anchor words (never a visible URL), each linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const BIRMINGHAM_META_TITLE = 'Software Development Company Birmingham | Clickmasters';
export const BIRMINGHAM_META_DESCRIPTION =
  'Clickmasters provides software development services for Birmingham businesses, including custom software, web and mobile apps, AI, UI/UX design and ongoing support.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-accent underline-offset-4 hover:underline';

const heroLinkClass =
  'break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs (answers are lists of paragraphs). The FAQPage schema uses the
// same questions and answers without the list number.
const faqs = [
  {
    question: 'What does a software development company in Birmingham do?',
    answer: [
      "A software development company plans, designs, builds, tests and maintains digital systems. This can include custom business software, web applications, mobile apps, integrations and automation. The work depends on the organisation's needs, users and existing technology.",
    ],
  },
  {
    question: 'How do I choose the right software development company in Birmingham?',
    answer: [
      'Start by defining the problem you need to solve. Ask potential suppliers how they understand requirements, plan scope, share progress, test software and handle changes. Check whether their proposed approach fits your systems and users. You should also clarify support arrangements, project responsibilities and the expected handover.',
    ],
  },
  {
    question: 'How much does custom software development cost?',
    answer: [
      'The cost depends on the features, number of user roles, integrations, data migration, design requirements and technical complexity. A simple application has different needs from a multi-user business platform connected to several existing systems. A reliable estimate needs a clear scope rather than an unsupported average.',
      'Discovery is a paid first step. The discovery fee is adjusted against the project cost if you proceed with us.',
    ],
  },
  {
    question: 'How long does a software development project take?',
    answer: [
      'There is no single timeline for every project. The time required depends on the scope, complexity, integrations, data requirements, feedback and testing. A focused first release may involve less work than a large platform with several user groups and connected systems. Requirements should be reviewed before a delivery plan is agreed.',
    ],
  },
  {
    question: 'Can you build software around our existing business processes?',
    answer: [
      'Yes. Custom software can be planned around your current workflows and the needs of your users. The first step is to understand how the process works, where problems occur and whether the process itself needs to change. The solution may involve a new application, an integration or improvements to an existing system.',
    ],
  },
  {
    question: 'Can you connect new software to our existing systems?',
    answer: [
      'Integration may be possible where the existing platform provides a suitable API or another reliable way to exchange data. The technical review should consider data formats, access permissions, authentication, error handling and the limits of the systems involved. These details help establish what can be connected and how the integration should work.',
    ],
  },
  {
    question: 'Do you develop AI software for Birmingham businesses?',
    answer: [
      'We provide AI development and automation services. Potential applications include document processing, information extraction, intelligent search and workflow automation. The right approach depends on the task, data quality, accuracy needs and the level of human review required. AI should be used where it offers a clear benefit over a simpler solution.',
    ],
  },
  {
    question: 'Do you provide software support and maintenance after launch?',
    answer: [
      'Support and maintenance can be arranged around the application and the requirements agreed for the project. This may include bug fixes, technical updates, performance improvements and further development. Before launch, it is useful to clarify what support covers, how issues are reported and how additional work is handled.',
    ],
  },
];

export const birminghamFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

const heroIntro = [
  'Your business needs software that solves real problems. It should help your team work more efficiently, give customers a better experience and make important information easier to manage.',
  'Clickmasters is a software development company serving businesses in Birmingham. We build custom software, web applications, mobile apps and AI-powered solutions around your business goals. We also help improve existing systems, connect different platforms and support software after launch.',
  'Whether you are replacing spreadsheets, improving an internal process, launching a digital product or connecting older systems, the starting point is understanding what your business needs.',
];

const experience = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
  { value: '99.9%', label: 'Uptime' },
];

// A block is a plain paragraph (string) or a list of parts, where
// { label, href } is linked anchor text.
const about = [
  'Every business has its own processes, systems and challenges. Off-the-shelf software can be useful, but it may not support the way your team works. You may need to change your process to fit the software, rely on several separate tools or repeat tasks that could be automated.',
  'Custom software gives you another option. It is designed around your requirements, users and existing systems. It can bring information into one place, reduce manual work and give your business more control over its digital processes.',
  'Clickmasters provides software development services to businesses in Birmingham and across the UK. We work with organisations that need a new application, a business system, a customer-facing platform or improvements to software they already use. As a custom software development company, Birmingham businesses can approach us for tailored applications; our focus is on understanding the work the software needs to support.',
  'Our work covers the full development journey, from understanding requirements and planning the solution to design, development, testing and deployment. We consider how the software will be used in daily operations, how it will connect with other systems and what may need to change as the business grows.',
  'A useful software project does not start with a list of features. It starts with the problem. For example, a team may struggle to track orders across spreadsheets, manage customer information in separate systems or share updates between office and field staff. The right solution depends on the cause of the problem, the people affected and the result the business needs.',
  [
    'You can learn more about our wider approach to ',
    { label: 'software development', href: `${SITE}/software-development` },
    ' here.',
  ],
];

const services = [
  {
    title: 'Custom Software Development',
    text: [
      'We develop business applications around specific workflows and requirements. These may include internal management systems, customer portals, booking platforms, inventory tools, reporting systems and workflow applications.',
      'The aim is to address a clear business need rather than add features that do not help users. We consider user roles, permissions, data, integrations and future changes before development begins. Businesses looking for a bespoke software development company birmingham can use it to address specific operational needs. They should first consider whether a custom application is the right solution for their processes.',
    ],
  },
  {
    title: 'Web Development',
    text: [
      'We build websites and web applications for businesses that need more than a basic online presence. A web application can support customer accounts, staff dashboards, online services, business processes and data management through a browser.',
      'The work may include frontend interfaces, backend development, database design, API connections and responsive layouts. We consider how the application performs across devices and how users complete important tasks. If you are comparing a web development company Birmingham businesses can work with, look beyond the appearance of a website and consider its functionality, performance and ability to support your business processes.',
      ['Explore our ', { label: 'web development services', href: `${SITE}/web-development` }, '.'],
    ],
  },
  {
    title: 'Mobile App Development',
    text: [
      'A mobile app can give customers, employees or partners access to services and information while away from a desktop computer.',
      'We develop mobile applications for business and customer needs. Depending on the project, may include account management, bookings, notifications, digital forms, staff workflows and connections to existing business systems.',
      'The choice between native and cross-platform development depends on the required features, devices, performance needs and long-term plans. Businesses evaluating a mobile app development company birmingham should consider how the app will serve its users and connect with the systems they already use.',
      [
        'Read more about ',
        { label: 'mobile app development', href: `${SITE}/mobile-development/mobile-app-development` },
        '.',
      ],
    ],
  },
  {
    title: 'AI Development and Automation',
    text: [
      'AI can help when a task involves large amounts of information, repeated decisions or manual work that follows a clear process. Possible applications include document processing, data extraction, intelligent search, text analysis and workflow automation.',
      'We assess the business problem before suggesting AI. Not every process needs a machine learning model or generative AI. Sometimes a standard software integration or a simple automated workflow is more suitable.',
      'Any AI solution should have a clear purpose, suitable data, defined limits and a way for people to review important outputs.',
      ['Explore our ', { label: 'AI development services', href: `${SITE}/artificial-intelligence-ai` }, '.'],
    ],
  },
  {
    title: 'UI/UX Design',
    text: [
      'Software must be understandable to the people who use it. Poor navigation, unclear forms and complicated workflows can make even a technically sound application difficult to adopt.',
      'Our UI/UX design work considers user needs, task flows, information structure, wireframes and interface layouts. Design decisions should make common tasks easier and help users understand what to do next.',
    ],
  },
  {
    title: 'Cybersecurity and Secure Software Practices',
    text: [
      'Security needs to be considered throughout software development, not added as an afterthought. Applications may handle personal information, business records, payments or access to internal systems.',
      'Security requirements can include access controls, user permissions, secure authentication, data protection, safe API handling and appropriate testing. The exact controls depend on the type of information, the application and its operating environment. Businesses researching cybersecurity services birmingham should distinguish between secure software development practices and separate cybersecurity services, then confirm which specific security work their project requires.',
      'Businesses should also consider who can access their systems, how data is stored, how updates are handled and what happens when a user leaves the organisation.',
    ],
  },
  {
    title: 'Software Support and Maintenance',
    text: [
      'Software needs attention after launch. Operating systems change, dependencies need updates, users report issues and business requirements develop.',
      'Support and maintenance can include bug fixes, technical updates, performance improvements, monitoring arrangements and new features. The work should be agreed around the application and the support your business requires.',
    ],
  },
  {
    title: 'API Development and System Integration',
    text: [
      'Disconnected systems can create duplicate records and manual data entry. APIs allow applications to exchange information where suitable interfaces are available.',
      'Integration work may connect a custom application with CRM, accounting, payment, booking, reporting or other business platforms. Data mapping, authentication, validation and error handling are important parts of a reliable integration.',
    ],
  },
  {
    title: 'Legacy Software Modernisation',
    text: [
      'Older applications can become difficult to maintain or connect to newer tools. Replacing everything at once may also create risk for a business that depends on those systems.',
      'Modernisation can involve improving selected features, updating components, connecting existing software to new services or planning a staged replacement. The best route depends on the condition of the current system, data quality and business priorities.',
    ],
  },
  {
    title: 'E-commerce Web Development',
    text: [
      'An online store needs more than product pages and a checkout. It may need stock management, customer accounts, payment connections, order processing and links to other business systems.',
      'Our e-commerce development work can support these requirements through websites and connected applications. Businesses comparing an ecommerce web development company birmingham should assess how well the proposed solution handles their products, orders, payments and day-to-day operations.',
    ],
  },
];

const reasons = [
  {
    title: 'Clear Requirements Before Development',
    text: [
      'A project needs a shared understanding of the problem, users and expected outcome. We use discovery to examine requirements and identify the main work involved before development is planned.',
    ],
  },
  {
    title: 'A Practical Approach to Scope and Priorities',
    text: [
      'Not every feature needs to be included in the first release. We help define what the initial version needs to do and which improvements can be considered later. This gives the project a clearer focus and helps prevent unnecessary complexity.',
    ],
  },
  {
    title: 'Communication and Progress Visibility',
    text: [
      'You should know what is being worked on, what has been completed and where decisions are needed. Clear communication helps identify misunderstandings early and gives stakeholders a chance to review progress.',
    ],
  },
  {
    title: 'Attention to Quality and Security',
    text: [
      'Software should be tested against its agreed requirements. Testing may cover key user journeys, forms, permissions, integrations, data handling and performance. Security considerations should reflect the application and the information it processes.',
    ],
  },
  {
    title: 'Software That Can Develop With Your Business',
    text: [
      'A system should be planned with future needs in mind. This includes maintainable code, suitable architecture, documentation and an approach to updates. The right technical decisions depend on the scale and purpose of the application.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: 'Paid Discovery and Requirements',
    text: [
      'We discuss your business goals, current processes, users and the problem you want to solve. We review relevant systems and identify important requirements, constraints and dependencies.',
      'The output is a clearer view of the work required. This helps establish what should be included in the project and what needs further investigation.',
    ],
  },
  {
    title: 'Scope and Technical Planning',
    text: [
      'We define the main features, user roles, integrations and expected behaviour. We also consider the technology, data structure, hosting needs and any requirements linked to security or compliance.',
      'The scope should make clear what is included, what is outside the agreed work and how changes will be handled.',
    ],
  },
  {
    title: 'UI/UX Design',
    text: [
      'We plan the structure of the application and how users will move through it. Wireframes and interface designs help make important screens and workflows easier to review before development.',
      'This stage can identify confusing steps or missing requirements before they become more expensive to change.',
    ],
  },
  {
    title: 'Development',
    text: [
      'The development team builds the agreed frontend, backend, database functions and integrations. Work is organised around the project scope and priorities.',
      'Where reviews are part of the delivery plan, you can assess progress and raise questions before the work moves too far ahead.',
    ],
  },
  {
    title: 'Testing and Quality Assurance',
    text: [
      'The application is checked against its requirements. Testing may include functional checks, integration testing, user access, data validation, responsive behaviour and performance.',
      'Issues found during testing are reviewed and addressed before the agreed release.',
    ],
  },
  {
    title: 'Deployment and Ongoing Support',
    text: [
      'The software is prepared for release in its agreed environment. Deployment may include configuration, data migration, access setup and handover information.',
      "After launch, support and maintenance can be arranged according to the project's requirements. This may include fixes, updates and further development as your business needs change.",
    ],
  },
];

const industries = [
  {
    title: 'Manufacturing and Engineering',
    text: [
      'Manufacturers may need better ways to manage production information, stock, quality checks, job progress and supplier communication. Custom systems can help bring records together and make operational information easier to access.',
      'Possible solutions include production tracking, inventory management, quality control tools, supplier portals and reporting dashboards.',
    ],
  },
  {
    title: 'Logistics and Distribution',
    text: [
      'Logistics teams work with orders, warehouses, vehicles, deliveries and changing schedules. Separate records can make it harder to see what is happening across an operation.',
      'Software may support warehouse processes, dispatch management, delivery updates, proof of delivery, fleet information and connections between operational systems.',
    ],
  },
  {
    title: 'Construction and Related Services',
    text: [
      'Construction businesses often coordinate office teams, site staff, subcontractors, suppliers and clients. Information may be spread across documents, email and spreadsheets.',
      'Digital tools can support job tracking, project records, document workflows, scheduling, approvals and cost reporting.',
    ],
  },
  {
    title: 'Professional and Financial Services',
    text: [
      'Professional service firms handle client information, documents, appointments, tasks and reporting. Software can help organise these activities and give clients a more consistent way to access services.',
      'Possible applications include secure client portals, case management, document workflows, booking systems and internal dashboards.',
    ],
  },
  {
    title: 'Healthcare and Care Services',
    text: [
      'Healthcare and care organisations may need systems for scheduling, records, communication and reporting. These projects require careful attention to data access, privacy, integration needs and the rules that apply to the organisation.',
    ],
  },
  {
    title: 'Retail, E-commerce and Other Businesses',
    text: [
      'Retailers and online businesses may need help connecting orders, stock, customer accounts, payments and reporting. Other organisations may need a custom platform for a process that standard products do not support well.',
    ],
  },
];

const areas = [
  'Birmingham City Centre',
  'Jewellery Quarter',
  'Digbeth',
  'Edgbaston',
  'Harborne',
  'Moseley',
  'Sutton Coldfield',
  'Solihull',
  'West Bromwich',
  'Coventry',
];

const areasOutro = [
  [
    'Projects can be discussed remotely, with communication and delivery arrangements agreed around the needs of the business. Our services are not limited to one local area. We also serve businesses across the UK. You can also read about our services for businesses in ',
    { label: 'London', href: `${SITE}/locations/london` },
    ' and ',
    { label: 'Manchester', href: `${SITE}/locations/manchester` },
    '.',
  ],
  'If your organisation operates across several locations, we can discuss how the software should support users, teams and processes in each location.',
];

// Same content width as the service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

function H2({ children }) {
  return (
    <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
  );
}

function Blocks({ blocks = [], className = 'mt-4 text-base md:text-lg' }) {
  return blocks.map((block, i) => (
    <p key={i} className={`font-body leading-7 text-slate-600 ${className}`}>
      {typeof block === 'string'
        ? block
        : block.map((part) =>
            typeof part === 'string' ? (
              part
            ) : (
              <Link key={part.href} href={part.href} className={linkClass}>
                {part.label}
              </Link>
            )
          )}
    </p>
  ));
}

function ContactLines({ emailLabel, phoneLabel }) {
  return (
    <>
      <p>
        <strong className="text-white">{emailLabel}</strong>{' '}
        <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
          {EMAIL}
        </a>
      </p>
      <p>
        <strong className="text-white">{phoneLabel}</strong>{' '}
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

export default function BirminghamLocationPage() {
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
              Software Development Services for Birmingham Businesses
            </h1>
            <h2 className="mt-6 font-heading text-2xl md:text-3xl font-semibold leading-snug text-white">
              Software That Works Around Your Business
            </h2>
            {heroIntro.map((text) => (
              <p key={text} className="mt-5 font-body text-lg leading-8 text-white/80">
                {text}
              </p>
            ))}
          </div>
          <h2 className="mt-12 font-heading text-xl md:text-2xl font-semibold text-white">Our experience</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {experience.map(({ value, label }) => (
              <li key={label} className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center">
                <span className="block font-heading text-3xl font-bold text-white">{value}</span>{' '}
                <span className="mt-1 block font-body text-base text-white/80">{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 max-w-4xl">
            <h2 className="font-heading text-xl md:text-2xl font-semibold text-white">
              Need software for your business?
            </h2>
            <p className="mt-3 font-body text-lg leading-8 text-white/80">
              Tell us what you want to improve or build. We can discuss your requirements, the users involved and the
              technical work needed.
            </p>
            <div className="mt-4 space-y-1 font-body text-lg leading-8 text-white/85">
              <ContactLines emailLabel="Contact:" phoneLabel="Call:" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters: Custom Software Development in Birmingham</H2>
            <Blocks blocks={about} className="mt-5 text-lg" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>All Software Development Services for Birmingham Businesses</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'We provide a range of software development services. The right combination depends on your users, processes, existing technology and business goals.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s, i) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{`${i + 1}. ${s.title}`}</h3>
                <Blocks blocks={s.text} />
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
                'Choosing a software development partner is a business decision. The lowest quote may not cover the work you actually need. A useful comparison should look at the proposed scope, technical approach, communication, testing, handover and support.',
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
                'A clear process helps everyone understand what happens next. The exact activities depend on the size and type of project, but the main stages are:',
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
                  <Blocks blocks={step.text} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Industries We Serve in Birmingham</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Birmingham and the wider West Midlands have a diverse business economy. Regional strengths include business and professional services, advanced manufacturing, transport, healthcare and technology. These sectors use software in different ways, so a useful solution must reflect the work people do rather than rely on a generic feature list.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div key={industry.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{industry.title}</h3>
                <Blocks blocks={industry.text} className="mt-3 text-base" />
              </div>
            ))}
          </div>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'The starting point is always the same: understand the work, identify the users and define the problem the software needs to solve.',
              ]}
              className="mt-8 text-lg"
            />
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Areas We Serve Around Birmingham</H2>
            <Blocks
              blocks={[
                'Clickmasters provides software development services to businesses in Birmingham and nearby areas. We work with organisations based in different parts of the city and the wider region.',
                'Areas we serve include:',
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

      {/* Contact details (before the FAQs, as in the brief) */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <h2 className="mx-auto max-w-3xl font-heading text-2xl md:text-3xl font-semibold leading-snug text-white">
            Planning a software project?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-8 text-white/80">
            Share the problem you want to solve, the systems you currently use and the people who need the solution. We
            can discuss the requirements and the next steps.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            <ContactLines emailLabel="Email:" phoneLabel="Phone:" />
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
    </div>
  );
}
