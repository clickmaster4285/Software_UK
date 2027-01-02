// components/landing/locations/LeedsLocationPage.jsx
// Dedicated content for /locations/leeds (rendered by app/(landing)/locations/leeds/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// The page serves businesses in Leeds: never add a Leeds office or address claim.
// Links: only the URLs from the brief, on anchor words (never a visible URL), each linked once.
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const LEEDS_META_TITLE = 'Software Development Company Leeds | Clickmasters';
export const LEEDS_META_DESCRIPTION =
  'Clickmasters provides custom software, web and mobile app development, AI and software support for businesses in Leeds. Discuss your project with our team.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-accent underline-offset-4 hover:underline';

const heroLinkClass =
  'underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs (answers are lists of paragraphs). The FAQPage schema uses the
// same questions and answers without the list number.
const faqs = [
  {
    question: 'What does a software development company in Leeds do?',
    answer: [
      "A software development company plans, designs, builds, tests and supports software for business or customer needs. This may include custom business applications, websites, web platforms, mobile apps, SaaS products, integrations and automation. The work depends on the organisation's goals and technical requirements.",
    ],
  },
  {
    question: 'How do I choose the right software development company?',
    answer: [
      'Start by defining the problem you want to solve. Then compare suppliers on relevant experience, project process, technical approach, communication, scope, testing and support. Ask who will handle the work, what the proposal includes and how changes will be managed. Compare the deliverables rather than choosing on price alone.',
    ],
  },
  {
    question: 'How much does custom software development cost in Leeds?',
    answer: [
      'The cost depends on the size and complexity of the project. Important factors include the number of features and user roles, interface design, integrations, data migration, security needs, testing and ongoing support. A clear estimate requires an understanding of the requirements and agreed scope. Clickmasters does not use an unsupported standard price for every project.',
      'Discovery is a paid first step. The discovery fee is adjusted against the project cost if you proceed with us.',
    ],
  },
  {
    question: 'What is the difference between custom software and off-the-shelf software?',
    answer: [
      'Off-the-shelf software is a ready-made product designed for a broad group of users. Custom software is developed around defined business requirements. A ready-made product may be suitable when its features match your processes. Custom development may be more appropriate when you need specific workflows, integrations or product features that existing tools do not provide.',
    ],
  },
  {
    question: 'Can you build software that connects with our existing systems?',
    answer: [
      'Software can often connect with existing platforms through APIs or other supported integration methods. The options depend on the systems involved, their available interfaces, data formats, access permissions and technical limits. An assessment should identify what information needs to move, how often it should update and how errors will be handled.',
    ],
  },
  {
    question: 'Should my business build a mobile app or a web application?',
    answer: [
      'It depends on how people will use the product. A web application can be accessed through a browser and may be suitable for dashboards, portals and business systems. A mobile app may be a better fit when users need a dedicated phone experience or device-specific features. User needs, access patterns, maintenance and budget should guide the decision.',
    ],
  },
  {
    question: 'What should be included in software handover?',
    answer: [
      'A software handover should give your team the information and access needed to work with the application. Depending on the project, this may include relevant repository and hosting access, deployment information, technical documentation, configuration details and instructions for common tasks. It should also clarify the agreed support arrangements and how future issues or updates will be handled.',
    ],
  },
  {
    question: 'Do you provide software support and maintenance after development?',
    answer: [
      'Support and maintenance can help keep software working as business needs and technology change. Depending on the agreed service, this may include bug fixes, updates, technical assistance and further development. Before the project ends, clarify what support is included, how issues are reported and how future work is planned.',
    ],
  },
];

export const leedsFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

const heroIntro = [
  'Need software that fits the way your business works? Clickmasters provides software development services for businesses in Leeds, from custom business applications and web platforms to mobile apps, AI solutions and software modernisation.',
  'We help startups, SMEs and established organisations turn business requirements into practical digital products. Whether you want to replace manual processes, connect disconnected systems, improve an existing application or bring a new product to market, we can help you plan and build the right solution.',
  'Our work starts with understanding the problem. We look at your users, current systems, data, business goals and technical requirements before recommending an approach.',
];

const companyFigures = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
  { value: '99.9%', label: 'Uptime' },
];

// Content entries: { title, text, items, outro }. A block in text/outro is a
// plain paragraph (string) or a list of parts, where
// { label, href } is linked anchor text.
const about = [
  {
    title: 'Software built around your business requirements',
    text: [
      'Businesses often reach a point where their current tools no longer support the way they work. Teams may rely on spreadsheets, repeated data entry, email approvals or several systems that do not share information. These workarounds can make everyday tasks harder to manage.',
      'A custom software solution can bring important processes into one system. It can help staff manage information, follow workflows, work with customers and make decisions using more consistent data.',
      'Clickmasters works with businesses that need new software as well as organisations looking to improve existing applications. We consider the full product, including its users, features, data, integrations, security needs and future maintenance.',
      'Our approach is based on the problem you need to solve, not on adding technology without a clear purpose.',
    ],
  },
  {
    title: 'What problems can custom software solve?',
    text: ['A well-planned application may help your business:'],
    items: [
      'Replace repeated manual tasks with structured workflows.',
      'Bring information from separate systems into a shared view.',
      'Give customers or business partners access to relevant services through a portal.',
      'Manage records, requests, approvals and business activity.',
      'Improve reporting by organising data from different sources.',
      'Support staff working across departments or locations.',
      'Build a digital product around a specific market or customer need.',
      'Extend the useful life of an existing application through modernisation.',
    ],
    outro: [
      'Custom software is not always the right answer. An established product may be more suitable when your needs are standard and its features already meet them. Development makes more sense when your processes, product idea or integration needs require a different approach.',
    ],
  },
  {
    title: 'From an initial idea to a working product',
    text: [
      'A project does not need to begin with a complete technical specification. You may have a clear business problem but be unsure which features or technology are needed.',
      'We can help turn that starting point into defined requirements. This includes understanding user journeys, setting priorities, identifying dependencies and deciding what should be included in the first release.',
      'For organisations with an existing application, the starting point may be different. The priority could be to understand the current codebase, resolve technical issues, improve performance or plan a move away from outdated technology.',
    ],
  },
];

const services = [
  {
    title: 'Custom Software Development',
    text: [
      'Off-the-shelf software can be useful, but it may not support every business process. Custom software is designed around defined requirements, users and workflows.',
      'We develop applications for business operations, internal systems, customer-facing services and digital products. The scope may include user accounts, dashboards, approval processes, reporting, databases and integrations.',
      "Businesses comparing bespoke software development companies Leeds should look beyond a supplier's service list. Consider how well the proposed solution addresses your workflows, data, integrations and plans for future changes.",
      'If you are looking for a custom software development company Leeds, start by defining the business problem and the outcomes the software needs to support.',
      ['Explore our ', { label: 'software development services', href: `${SITE}/software-development` }, '.'],
    ],
  },
  {
    title: 'Web Development',
    text: [
      'A website and a web application serve different purposes. A business website presents information and helps visitors take action. A web application allows users to complete tasks, access data or use interactive features.',
      'Our web development work can include business websites, web applications, customer portals, dashboards and online platforms. We consider navigation, responsive layouts, user experience, performance and the needs of the people using the product.',
      'When comparing the best web development companies Leeds, assess their ability to understand your users, build the required functionality and connect the website or application to your existing systems.',
      'A web development company Leeds businesses choose should also explain how the solution will be tested, deployed and maintained.',
      "For organisations considering WordPress, wordpress web development services Leeds may be suitable for content-led websites and business sites that can use the platform's features and supported extensions. The choice should depend on the site's functionality, performance needs and long-term maintenance requirements.",
      ['Explore our ', { label: 'web development services', href: `${SITE}/web-development` }, '.'],
    ],
  },
  {
    title: 'Mobile App Development',
    text: [
      'A mobile app can give customers, employees or partners access to services while they are away from a desktop computer.',
      'We develop mobile applications around their intended users and purpose. Depending on the project, requirements may include account access, forms, notifications, data views and connections to backend systems.',
      'The right approach depends on the product. A mobile app may be suitable when users need regular access to device-based features or a dedicated mobile experience. A responsive web application may be more practical when users mainly need browser access.',
      'When choosing a mobile app development company Leeds businesses should consider the target users, required features, supported devices, backend integrations and ongoing maintenance.',
      [
        'Learn about our ',
        { label: 'mobile app development services', href: `${SITE}/mobile-development/mobile-app-development` },
        '.',
      ],
    ],
  },
  {
    title: 'AI Development and Automation',
    text: [
      'AI can help with tasks that involve large amounts of information, repeated decisions or language-based interaction. However, it should solve a defined problem rather than be added simply because it is available.',
      'Potential applications include document processing, information extraction, business workflow automation, AI-powered assistants and data analysis. The right solution depends on the quality of the available data, the task, the level of human review required and the impact of an incorrect result.',
      'We can help assess where AI may add value and how it could fit into an existing application or business process.',
      ['Explore our ', { label: 'AI development services', href: `${SITE}/artificial-intelligence-ai` }, '.'],
    ],
  },
  {
    title: 'UI/UX Design',
    text: [
      'Software needs to work for the people who use it. Poor navigation, unclear forms and complicated workflows can make even a technically sound application difficult to adopt.',
      'UI/UX design considers user needs, navigation, screen layouts, interaction patterns and the steps people take to complete tasks. This may include user journeys, wireframes, interface design and prototypes.',
      'The aim is to make the product clear and practical, not to add visual features that do not support its purpose.',
    ],
  },
  {
    title: 'API Development and System Integration',
    text: [
      'Many businesses use separate platforms for finance, customer management, sales, operations and reporting. When these systems cannot share information properly, staff may need to enter the same data more than once.',
      'API development and integration can help applications exchange information. Depending on the systems involved, this may include CRM or ERP connections, payment services, internal databases and third-party platforms.',
      'A sound integration plan should consider data formats, authentication, permissions, error handling, data validation and what happens when a connected service is unavailable.',
    ],
  },
  {
    title: 'Software Testing and Quality Assurance',
    text: [
      'Testing helps identify problems before software reaches its users. It should cover more than whether a screen or button works.',
      'Quality assurance may include:',
    ],
    items: [
      'Functional testing against agreed requirements.',
      'Integration testing between connected systems.',
      'Regression testing after changes.',
      'Performance checks under expected usage.',
      'User acceptance testing.',
      'Checks for common security weaknesses.',
      'Testing across supported devices and browsers.',
    ],
    outro: ['The testing plan should reflect the purpose and risk of the application.'],
  },
  {
    title: 'Cybersecurity and Secure Development',
    text: [
      'Security needs to be considered throughout a software project. It should not be treated as a final check just before launch.',
      'Depending on the application, relevant measures may include secure authentication, role-based access, permission controls, data protection, encryption, dependency management and secure configuration.',
      'The right controls depend on the type of information the system handles and the risks identified during planning. Businesses with specific legal, regulatory or industry obligations should define those requirements with their relevant compliance and security advisers.',
    ],
  },
  {
    title: 'Software Support and Maintenance',
    text: [
      'Launching software is not the end of its life. Applications may need bug fixes, security updates, compatibility changes and improvements as business needs change.',
      'Support and maintenance can help keep an application reliable and useful after release. The required scope should be agreed clearly, including what is covered, how issues are reported, how updates are handled and who is responsible for the hosting environment.',
    ],
  },
  {
    title: 'Legacy Software Modernisation',
    text: [
      'An older system may still support important business operations, even when it is difficult to update or integrate with newer tools.',
      'Modernisation begins by understanding what the current application does, how its data is stored, which systems depend on it and where its main risks lie. Options may include improving selected components, replacing specific features, updating integrations or planning a wider rebuild.',
      'A staged approach can help businesses manage change without treating every existing system as something that must be replaced at once.',
    ],
  },
];

const reasons = [
  {
    title: 'Clear requirements before development',
    text: [
      'A project can become difficult to manage when the expected features, responsibilities or exclusions are not clear. We focus on understanding the business problem and defining what the software needs to do.',
      'This helps establish a shared view of the scope before development begins.',
    ],
  },
  {
    title: 'Transparent project scope and costs',
    text: [
      'Software quotes can differ because suppliers may be proposing different things. One quote may include user research, design, integrations, testing and deployment. Another may cover development only.',
      'When comparing proposals, look beyond the total price. Check:',
    ],
    items: [
      'Which features and user roles are included?',
      'Are design and testing part of the scope?',
      'Does the work include data migration?',
      'Which third-party services may cost extra?',
      'Are deployment and handover included?',
      'What support is available after launch?',
      'How will changes to the agreed scope be handled?',
    ],
    outro: ['A clear proposal makes it easier to understand what you are buying and where further costs may arise.'],
  },
  {
    title: 'A practical approach to technology',
    text: [
      "The technology should support the product's requirements. It should not make the project more complex without a clear reason.",
      'Architecture, databases, APIs, hosting and development tools should be considered in relation to expected users, data, integrations, performance and future changes.',
      'We also consider whether an existing product or a smaller first release could meet the need more effectively than a large custom build.',
    ],
  },
  {
    title: 'Communication throughout the project',
    text: [
      'You should be able to understand what is being built, what has been completed and what decisions are needed from your team.',
      'Clear communication helps identify changes and risks early. It also gives stakeholders an opportunity to review progress and provide feedback before work moves too far in the wrong direction.',
    ],
  },
  {
    title: 'Attention to security, quality and handover',
    text: [
      'A working application is not the only project outcome that matters. Your team also needs to understand how the software is used, supported and maintained.',
      'Planning should consider testing, access permissions, documentation, deployment and the transfer of relevant project materials. These details help reduce avoidable problems after launch.',
    ],
  },
  {
    title: 'Software ownership',
    text: ['You own the software we build for you.'],
  },
];

// Numbered from 1 when rendered.
const processSteps = [
  {
    title: 'Paid Discovery and Requirements',
    text: [
      'We start by understanding your business goals, users and current challenges. This may involve reviewing existing systems, discussing workflows and identifying the main problems the software needs to solve.',
      'The result is a clearer view of the project requirements and priorities.',
    ],
  },
  {
    title: 'Scope and Technical Planning',
    text: [
      'We define the proposed features, user roles, integrations, data needs and technical considerations. We also identify dependencies, assumptions and areas that need further investigation.',
      'This stage helps establish what is included in the project and what falls outside the agreed scope.',
    ],
  },
  {
    title: 'UI/UX Design',
    text: [
      'We plan how users will move through the application and complete their tasks. This can include user journeys, wireframes, screen layouts and interface design.',
      'The aim is to review the experience before the full development work progresses.',
    ],
  },
  {
    title: 'Software Development',
    text: [
      'The agreed features are developed in line with the project scope. This may include frontend interfaces, backend services, databases, APIs and third-party integrations.',
      'Progress is reviewed so that questions and changes can be discussed during development.',
    ],
  },
  {
    title: 'Testing and Quality Assurance',
    text: [
      'The application is tested against its requirements. This includes checking key functions, integrations, user journeys and relevant performance or security considerations.',
      'Issues found during testing are reviewed and addressed before release, in line with the agreed scope.',
    ],
  },
  {
    title: 'Deployment and Handover',
    text: [
      'The software is prepared for its intended environment and deployed through an agreed release process. Relevant access, documentation and handover information are addressed so your team understands the application.',
    ],
  },
  {
    title: 'Support and Further Improvements',
    text: [
      'After launch, the software may need maintenance, updates or new features. The next steps depend on your support requirements and product roadmap.',
    ],
  },
];

const industries = [
  {
    title: 'Financial Services and FinTech',
    text: [
      'Financial businesses may need software that helps manage customer information, internal processes, transactions and reporting.',
      'Potential requirements include:',
    ],
    items: [
      'Customer and partner portals.',
      'Account and application workflows.',
      'Payment and financial system integrations.',
      'Reporting dashboards.',
      'User permissions and activity records.',
      'Data validation and approval processes.',
    ],
    outro: ['Systems handling financial information need careful planning around access, data protection and security.'],
  },
  {
    title: 'Legal and Professional Services',
    text: [
      'Legal, accountancy and consultancy firms often manage documents, client information, deadlines and approval processes.',
      'Software can support:',
    ],
    items: [
      'Client portals and document exchange.',
      'Case and matter management.',
      'Task and deadline tracking.',
      'Internal approvals.',
      'Document organisation.',
      'Client reporting and communication.',
    ],
    outro: ["The goal is to make information easier to manage while keeping access appropriate to each user's role."],
  },
  {
    title: 'Healthcare and HealthTech',
    text: [
      'Healthcare organisations and health technology businesses may work with sensitive information and complex processes.',
      'Depending on the intended use, software requirements may include appointment management, patient administration, referral workflows, reporting and connections to other systems.',
      'Projects involving health information need careful consideration of data protection, access controls, clinical workflows and applicable regulatory requirements. Technical development should follow the requirements defined for the specific product.',
    ],
  },
  {
    title: 'Advanced Manufacturing and Engineering',
    text: [
      'Manufacturing businesses may need better visibility across production, stock, quality and maintenance activities.',
      'Custom applications can support:',
    ],
    items: [
      'Production planning and status tracking.',
      'Inventory and stock control.',
      'Quality checks and records.',
      'Equipment maintenance schedules.',
      'Supplier and order information.',
      'Operational reporting.',
    ],
    outro: ['Integration with existing business systems and the reliability of data are important considerations.'],
  },
  {
    title: 'Digital, Technology and SaaS Businesses',
    text: [
      'Digital businesses may need to build a product, improve an existing platform or support growth in users and data.',
      'Relevant software may include SaaS platforms, subscription services, customer dashboards, account management, APIs and multi-user applications.',
      'A clear product scope helps teams prioritise the features that matter most to users and avoid unnecessary complexity in the first release.',
    ],
  },
  {
    title: 'Retail, E-commerce and Creative Businesses',
    text: [
      'Retail and creative organisations may need digital services that support customers, orders, content, stock or internal operations.',
      'Depending on the business, this could include e-commerce functionality, customer accounts, payment integrations, inventory information and reporting tools.',
      "The right solution should fit the organisation's existing systems and the way customers interact with the business.",
    ],
  },
];

const areas = [
  'Leeds City Centre',
  'Headingley',
  'Chapel Allerton',
  'Horsforth',
  'Roundhay',
  'Pudsey',
  'Morley',
  'Bradford',
  'Wakefield',
  'Harrogate',
];

const areasOutro = [
  'Whether your team operates from one location or across several sites, the project can be planned around your users, systems and working requirements.',
  [
    'We also serve businesses in other parts of the UK. You can explore our pages for ',
    { label: 'London', href: `${SITE}/locations/london` },
    ', ',
    { label: 'Manchester', href: `${SITE}/locations/manchester` },
    ' and ',
    { label: 'Birmingham', href: `${SITE}/locations/birmingham` },
    '.',
  ],
];

// Same content width as the service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const listClass =
  'mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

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

function Entry({ entry }) {
  return (
    <>
      <Blocks blocks={entry.text} />
      {entry.items && (
        <ul className={listClass}>
          {entry.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <Blocks blocks={entry.outro} />
    </>
  );
}

// CTAs open an email: the brief allows no internal links beyond its own URLs.
function CtaButton({ children, className = '' }) {
  return (
    <a
      href={`mailto:${EMAIL}`}
      className={`btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 text-base ${className}`}
    >
      {children} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
    </a>
  );
}

function ContactDetails({ className = '' }) {
  return (
    <div className={`flex flex-col gap-2 font-body text-lg text-white/85 ${className}`}>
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
    </div>
  );
}

function ContactBand({ title, text, cta }) {
  return (
    <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
      <div className={`${WIDE} relative text-center`}>
        <h2 className="mx-auto max-w-3xl font-heading text-2xl md:text-3xl font-semibold leading-snug text-white">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-8 text-white/80">{text}</p>
        <ContactDetails className="mt-8 items-center" />
        <CtaButton className="mt-8">{cta}</CtaButton>
      </div>
    </section>
  );
}

export default function LeedsLocationPage() {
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
              Software Development Services for Businesses in Leeds
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Software Development Company in Leeds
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
            <h2 className="font-heading text-2xl font-bold text-white">Have a software project in mind?</h2>
            <p className="mt-4 font-body text-lg leading-8 text-white/80">
              Tell us what you want to improve or build. Our team can discuss your requirements and explain the next
              steps.
            </p>
            <ContactDetails className="mt-5" />
            <CtaButton className="mt-8">Discuss Your Software Project</CtaButton>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Custom Software Development for Leeds Businesses</H2>
            {about.map((entry) => (
              <div key={entry.title} className="mt-10">
                <h3 className="font-heading text-2xl font-bold text-primary">{entry.title}</h3>
                <Entry entry={entry} />
              </div>
            ))}
            <CtaButton className="mt-10">Talk to Clickmasters About Your Requirements</CtaButton>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>All Software Development Services in Leeds</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Clickmasters provides software development services for different business needs. You can commission a complete product or discuss a specific part of an existing project.',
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
          <H2>Why Choose Clickmasters for Software Development in Leeds?</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Choosing a software development partner is a business decision as much as a technical one. The work affects your budget, operations, customer experience and ability to make future changes.',
                'Clickmasters aims to make the project clear from the start, with attention to requirements, communication, delivery and the long-term use of the software.',
              ]}
              className="mt-5 text-lg"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                'Every project has different requirements. The process should give both sides a clear view of the work, decisions and expected deliverables.',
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
          <CtaButton className="mt-10">Discuss Your Software Development Process</CtaButton>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Industries We Serve in Leeds</H2>
          <div className="max-w-5xl">
            <Blocks
              blocks={[
                'Leeds and the wider West Yorkshire economy include established financial and professional services, digital and technology businesses, health and life sciences, advanced manufacturing and creative industries. These sectors have different operational needs, so software should be planned around the work each organisation needs to do.',
                "The West Yorkshire Combined Authority identifies these as regional growth sectors. It reports an annual value of £1.3 billion for Leeds' digital and technology sector and a financial and professional services sector worth more than £5.3 billion across West Yorkshire. These are regional economic figures, not Clickmasters project results.",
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
            <H2>Areas We Serve Around Leeds</H2>
            <Blocks
              blocks={[
                'Clickmasters provides software development services to businesses across Leeds and nearby parts of West Yorkshire and North Yorkshire. We work with organisations that need new software, improvements to existing applications or support for a digital product.',
                'Our service areas include:',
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

      <ContactBand
        title="Looking for a software development company serving Leeds?"
        text="Share your business challenge, project idea or existing system requirements with Clickmasters."
        cta="Contact Clickmasters"
      />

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

      <ContactBand
        title="Ready to discuss your software project?"
        text="If you are planning a new application, improving an existing system or exploring an idea, speak to Clickmasters."
        cta="Discuss Your Project with Clickmasters"
      />
    </div>
  );
}
