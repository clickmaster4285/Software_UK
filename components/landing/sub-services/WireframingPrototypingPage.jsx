// components/landing/sub-services/WireframingPrototypingPage.jsx
// Dedicated content for /design-ui-ux/wireframing-prototyping
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the internal URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const WIREFRAMING_PROTOTYPING_SLUG = 'wireframing-prototyping';
export const WIREFRAMING_PROTOTYPING_META_TITLE = 'Wireframing and Prototyping Services UK | Clickmasters';
export const WIREFRAMING_PROTOTYPING_META_DESCRIPTION =
  'Clickmasters provides wireframing and prototyping services for UK businesses, creating clear screen layouts, user flows and clickable prototypes before development begins.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). Each answer is a list of paragraphs.
// The FAQPage schema uses the same questions and answers without the list number.
export const wireframingPrototypingFaqs = [
  {
    number: '1.',
    question: 'What are wireframing and prototyping services?',
    answer: [
      'Wireframing and prototyping services help businesses plan and demonstrate a digital product before development. Wireframes show screen structure and content placement, while interactive prototypes connect screens to demonstrate selected user journeys and interactions.',
    ],
  },
  {
    number: '2.',
    question: 'What is the difference between a wireframe and a prototype?',
    answer: [
      'A wireframe shows how a screen is organised, including its layout, content and interface elements. A prototype connects screens and simulates interactions, allowing people to explore how the proposed product may work. A prototype can be created from approved wireframes.',
    ],
  },
  {
    number: '3.',
    question: 'Why should I create wireframes before software development?',
    answer: [
      'Wireframes help clarify screen layouts, navigation and functionality before implementation. They give stakeholders a shared reference for reviewing requirements and identifying missing screens or unclear workflows before development progresses.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between low-fidelity and high-fidelity wireframes?',
    answer: [
      'Low-fidelity wireframes use simple layouts to show basic structure and content placement. High-fidelity wireframes contain more detail, such as defined spacing, labels and interface elements. The right level depends on what your team needs to review.',
    ],
  },
  {
    number: '5.',
    question: 'Can you create clickable prototypes for websites and mobile apps?',
    answer: [
      'Yes. We can create clickable prototypes for relevant website and mobile app journeys. These can demonstrate navigation, buttons, forms, screen transitions and selected interactions, depending on the agreed requirements.',
    ],
  },
  {
    number: '6.',
    question: 'Can prototypes be tested with real users?',
    answer: [
      'An interactive prototype can be shared for review and used in usability testing. Participants can complete representative tasks while the team observes where navigation, content or interactions may need improvement. Any formal user research or moderated testing requirements should be agreed as part of the project scope.',
    ],
  },
  {
    number: '7.',
    question: 'How much do wireframing and prototyping services cost in the UK?',
    answer: [
      'The cost depends on the number of screens, product complexity, user journeys, fidelity, interactions and documentation required. A simple concept needs less work than a multi-role SaaS platform with complex workflows.',
      'We begin with a paid discovery phase to discuss your requirements. If you proceed with the associated development project, the discovery fee is adjusted against the project cost. Contact us for a free quote based on your requirements.',
    ],
  },
  {
    number: '8.',
    question: 'Can developers use the prototype and design files to build the application?',
    answer: [
      'Yes. The agreed design files, screen layouts, interaction notes and prototype can provide developers with a reference for implementation. However, a clickable prototype is not a complete technical specification or production application. Backend logic, APIs, databases and other implementation requirements need to be defined separately.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const wireframingPrototypingFaqSchemaItems = wireframingPrototypingFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it.
const services = [
  {
    title: 'User Flow Mapping and Information Architecture',
    intro: [
      'Before designing individual screens, we consider how people will move through your product. User flow mapping helps organise the main tasks, navigation paths and decisions that shape the experience.',
    ],
    lead: 'This can include:',
    items: [
      'Mapping key user journeys and task flows.',
      'Identifying screens, entry points and navigation paths.',
      'Planning how users move between different sections.',
      'Mapping decision points and alternative journeys.',
      'Considering different user roles and permissions.',
      'Organising information into a clear screen and content hierarchy.',
    ],
    outro: [
      'A well-defined flow gives stakeholders and designers a shared understanding of how the proposed product should work.',
    ],
  },
  {
    title: 'Low-Fidelity Wireframing',
    intro: [
      'Low-fidelity wireframes provide a simple view of screen structure without focusing on final colours, detailed graphics or visual styling. They are useful when you need to explore layouts and agree on functionality early.',
    ],
    lead: 'Our low-fidelity wireframing work can include:',
    items: [
      'Basic screen layouts and content placement.',
      'Navigation menus and page structure.',
      'Main buttons, forms and interface elements.',
      'Content hierarchy and information organisation.',
      'Initial layouts for desktop and mobile screens.',
      'Early versions of important user journeys.',
    ],
    outro: [
      "These wireframes help you review the product's structure before investing time in detailed interface design.",
    ],
  },
  {
    title: 'Mid-Fidelity and High-Fidelity Wireframing',
    intro: [
      'Some projects need more detail before stakeholders can properly review the proposed experience. We develop wireframes at an appropriate level of detail based on the decisions your team needs to make.',
    ],
    lead: 'This may include:',
    items: [
      'More defined layouts, spacing and content areas.',
      'Clearer labels, navigation and interface elements.',
      'Detailed forms, tables and dashboard structures.',
      'Screen variations for different user roles.',
      'More realistic representations of important workflows.',
      'Layout considerations for different screen sizes.',
    ],
    outro: [
      'High-fidelity wireframes provide a more detailed view of the proposed interface. They are useful when reviewing specific screens and preparing for interactive prototyping. The level of detail is agreed according to your project requirements.',
    ],
  },
  {
    title: 'Interactive and Clickable Prototyping',
    intro: [
      'An interactive prototype connects selected screens so people can explore how the proposed product may behave. Instead of reviewing isolated layouts, stakeholders can follow journeys and interact with key elements.',
    ],
    lead: 'Our prototyping work can include:',
    items: [
      'Clickable navigation between screens.',
      'Interactive buttons, menus and overlays.',
      'Form and multi-step workflow demonstrations.',
      'Screen transitions and interaction feedback.',
      'Alternative user journeys and decision paths.',
      'Figma-based prototypes for sharing and review.',
    ],
    outro: [
      'A clickable prototype helps communicate the intended experience before the application is fully developed. It simulates selected interactions; it does not automatically include working databases, APIs or backend functionality.',
    ],
  },
  {
    title: 'Website and Mobile App Wireframing',
    intro: [
      'Different devices and products create different design requirements. We plan screen layouts around the content, tasks and interactions users need on each platform.',
    ],
    lead: 'This can include:',
    items: [
      'Website page layouts and navigation structures.',
      'Mobile app screens and navigation patterns.',
      'Responsive layout considerations for different screen sizes.',
      'Registration, login and onboarding journeys.',
      'Search, filtering and form-based interactions.',
      'Consistent layouts across related screens.',
    ],
    outro: [
      'The objective is to make the proposed experience clear and usable across the devices relevant to your product.',
    ],
  },
  {
    title: 'SaaS, Dashboard and Enterprise Workflow Wireframing',
    intro: [
      'Business applications often involve more than straightforward page navigation. They may include multiple user roles, permissions, reporting screens, approval steps and connected workflows.',
    ],
    lead: 'We can plan wireframes and prototypes for:',
    items: [
      'SaaS platforms and administration panels.',
      'Business dashboards and reporting interfaces.',
      'Customer and employee portals.',
      'Multi-step forms and approval workflows.',
      'Account management and user settings.',
      'Role-based screens and permission-related states.',
      'Data tables, filters and search interfaces.',
    ],
    outro: [
      'We consider the main tasks each user needs to complete and how the interface should present relevant information and actions.',
    ],
  },
  {
    title: 'Screen States, Interactions and Developer Handoff',
    intro: [
      'A product needs to account for more than its ideal screen appearance. Users may encounter loading delays, incomplete forms, missing information, errors or restricted access. These situations should be considered during design.',
    ],
    lead: 'Depending on the project, our deliverables can include:',
    items: [
      'Empty, loading, success and error states.',
      'Form validation and feedback messages.',
      'Alternative interaction paths.',
      'Permission and access-related states.',
      'Interaction notes and screen annotations.',
      'Organised design files and handoff references.',
    ],
    outro: [
      'These details help developers understand the intended behaviour and reduce uncertainty when translating approved designs into software.',
    ],
  },
];

const reasons = [
  {
    title: 'Software Development Understanding',
    text: [
      'Our experience in software development helps us consider how interface decisions relate to functionality and implementation. We aim to create designs that communicate the intended experience clearly rather than focusing only on appearance.',
    ],
  },
  {
    title: 'Clearer Requirements Before Development',
    text: [
      'Wireframes and prototypes give stakeholders something concrete to review. They help teams discuss screen layouts, navigation, functionality and missing requirements before development moves forward.',
    ],
  },
  {
    title: 'Deliverables Based on Your Project',
    text: [
      'Not every product needs a detailed prototype of every screen. We consider your objectives and agree on the appropriate level of wireframing, interaction detail and documentation for the work.',
    ],
  },
  {
    title: 'Support for Different Business Requirements',
    text: [
      'We work with product ideas and requirements for websites, mobile applications, SaaS platforms, dashboards and business software. The design work is shaped around the product and its intended users.',
    ],
  },
  {
    title: 'Practical Design-to-Development Handoff',
    text: [
      'We consider what developers need to understand when implementing the proposed interface. Organised screens, interaction notes and relevant states can provide a more useful reference than disconnected visual mockups.',
    ],
  },
  {
    title: 'Clear Communication and Ownership',
    text: ['We keep the work focused on agreed requirements, reviews and deliverables. You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Discovery',
    text: [
      'We begin by discussing your product idea, business goals, intended users and main requirements. This helps us understand what needs to be designed and which questions the wireframes or prototype should address.',
      'We use a paid discovery phase to discuss your business goals, intended users, data sources and application requirements. If you proceed with development, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. User Flows and Screen Planning',
    text: [
      'We identify the main user journeys, screens, navigation paths and important decisions. This creates a shared view of how users should move through the proposed product.',
    ],
  },
  {
    title: '3. Wireframe Creation',
    text: [
      'We create wireframes at the agreed level of detail. The layouts show how information and interface elements are organised, giving you an opportunity to review the structure before moving forward.',
    ],
  },
  {
    title: '4. Interactive Prototyping',
    text: [
      'Where required, we connect selected screens and interactions to create a clickable prototype. This allows stakeholders to explore important journeys and understand the proposed behaviour.',
    ],
  },
  {
    title: '5. Review and Refinement',
    text: [
      'We review the agreed deliverables with you, collect feedback and make refinements within the project scope. This can include changes to layouts, navigation, screen content and interaction flows.',
    ],
  },
  {
    title: '6. Final Delivery and Handoff',
    text: [
      'We organise and deliver the agreed design files, prototype and supporting notes. If the project continues into software development, these outputs can help guide the implementation team.',
    ],
  },
];

const caseStudies = [
  {
    title: 'AI Document Intelligence for a UK Law Firm',
    href: '/case-studies/ai-document-intelligence-law-firm',
    text: [
      'The project involved developing an AI-powered document intelligence solution to improve document processing.',
      'The solution reduced processing time from 3.2 hours to 42 minutes, a reduction of approximately 78%. The project was delivered in 12 weeks, with a cost of £108,000 against a £120,000 budget.',
      'This example demonstrates our experience delivering a digital product around a defined business process and its operational requirements.',
    ],
  },
  {
    title: 'GovTech Housing Benefits Digital Service',
    href: '/case-studies/govtech-housing-benefits-digital-service',
    text: [
      'This project involved a digital service supporting a high-volume housing benefits process. The platform was built using Next.js 14, Node.js with Fastify and PostgreSQL, with integrations supporting the wider service.',
      'The service supports approximately 42,000 claims per year. Processing time reduced from 28.4 days to 11.2 days, while digital completion reached 72.4%.',
      'This project demonstrates experience with complex workflows, data requirements and digital services.',
    ],
  },
];

const packages = [
  {
    title: 'Wireframe Audit and Discovery',
    description:
      'For businesses that already have a product idea, existing screens or an early design that needs review.',
    items: [
      'A review of your existing product or idea.',
      'Findings from the review of user flows.',
      'Identified layout issues and improvement priorities.',
      'Recommended next steps for your wireframing or prototyping work.',
    ],
  },
  {
    title: 'Wireframing',
    description:
      'For businesses that need clear screen layouts and user journeys before moving into development or interactive prototyping.',
    items: [
      'User flows for the agreed product journeys.',
      'Wireframes for the agreed screens.',
      'Layout reviews and refinement.',
      'The agreed wireframe deliverables for your project.',
    ],
  },
  {
    title: 'Complete Wireframing, Prototyping and Handoff',
    description:
      'For businesses that need a more complete design package, from initial discovery through to developer handoff.',
    items: [
      'User flows and journey planning.',
      'Wireframes for the agreed screens.',
      'Clickable interactive prototypes.',
      'Relevant screen states and interaction notes.',
      'Design documentation.',
      'Developer handoff materials.',
    ],
  },
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

function H2({ children, className = '' }) {
  return (
    <h2 className={`font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary ${className}`}>
      {children}
    </h2>
  );
}

function P({ children, className = '' }) {
  return <p className={`mt-5 font-body text-lg leading-8 text-slate-600 ${className}`}>{children}</p>;
}

function Bullets({ items }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function WireframingPrototypingPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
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
              Wireframing and Prototyping Services
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Turn your product ideas into clear, interactive designs with professional wireframing and prototyping
              services from Clickmasters. We help UK businesses plan website, mobile app and software interfaces before
              development begins.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are developing a new product, planning an MVP or improving an existing digital experience, we
              create structured wireframes and interactive prototypes that show how your product should look and work
              and guide its users.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our work helps you clarify requirements, map user journeys, review screen layouts and explore important
              interactions before committing to full development. You can share the proposed experience with
              stakeholders, gather feedback and give developers a clearer design reference.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a new digital product?{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              to discuss your wireframing and prototyping requirements.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold text-white">
              Wireframing and Prototyping Services for Digital Products
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a UK-focused software development company with 10+ years of experience, 200+ projects
              delivered, 50+ clients served and experience across 12+ industries.
            </P>
            <P>
              We understand how product requirements, screen layouts, user interactions and technical decisions connect
              during software development. This helps us create wireframes and prototypes that consider more than
              visual appearance. We focus on the structure, functionality and user journeys that your product needs.
            </P>
            <P>
              Our aim is to give your team a clearer view of the proposed product before development starts, helping
              stakeholders review the experience and discuss requirements with a shared reference.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Wireframing and Prototyping Services</H2>
          <P className="max-w-5xl">
            We provide wireframing and prototyping services for websites, mobile applications, SaaS products,
            dashboards, portals and custom software. The deliverables depend on your product, its complexity and what
            you need to review.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.intro.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
                {s.lead && <p className={cardText}>{s.lead}</p>}
                {s.items && <Bullets items={s.items} />}
                {(s.outro || []).map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters?</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                {r.text.map((text, i) => (
                  <p key={i} className="mt-3 font-body text-base leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Wireframing and Prototyping Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                {step.text.map((text, i) => (
                  <p key={i} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <P className="max-w-5xl">
            Our wider software development work demonstrates experience delivering digital products and applications
            with complex workflows. The following examples are broader software projects, not claims of dedicated
            wireframing engagements.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((cs) => (
              <article key={cs.title} className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
                <h3 className="font-heading text-2xl font-bold text-primary">{cs.title}</h3>
                {cs.text.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
                <p className={cardText}>
                  <Link href={cs.href} className={linkClass}>
                    Read the project details
                  </Link>
                  .
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Wireframing and Prototyping Packages</H2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <article
                key={pkg.title}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{pkg.title}</h3>
                <p className={cardText}>{pkg.description}</p>
                <p className={cardText}>You receive:</p>
                <Bullets items={pkg.items} />
                <p className={`${cardText} mt-auto pt-4`}>
                  <Link href="/contact" className={linkClass}>
                    Get a free quote
                  </Link>
                  .
                </p>
              </article>
            ))}
          </div>
          <P className="max-w-5xl">
            Pricing is shared according to your requirements after you contact us. Discovery remains a paid service.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {wireframingPrototypingFaqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">
                    {f.number} {f.question}
                  </h3>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 md:pb-6">
                  {f.answer.map((text, j) => (
                    <p key={j} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                      {text}
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
