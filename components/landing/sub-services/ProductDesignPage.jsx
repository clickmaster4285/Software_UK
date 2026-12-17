// components/landing/sub-services/ProductDesignPage.jsx
// Dedicated content for /design-ui-ux/product-design
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the internal URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const PRODUCT_DESIGN_SLUG = 'product-design';
export const PRODUCT_DESIGN_META_TITLE = 'Product Design Services UK | Digital Product Design | Clickmasters';
export const PRODUCT_DESIGN_META_DESCRIPTION =
  'Clickmasters provides product design services for UK businesses, helping shape digital products, define requirements and prepare software ideas for development.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
export const productDesignFaqs = [
  {
    number: '1.',
    question: 'What are product design services?',
    answer:
      'Product design services help businesses define and shape a product around its purpose, users and requirements. For digital products, this can include product discovery, requirements, feature priorities, user journeys, design, prototypes and preparation for development.',
  },
  {
    number: '2.',
    question: 'What is the difference between product design and UI/UX design?',
    answer:
      'Product design considers the wider product, including its purpose, business requirements, features and user needs. UI/UX design focuses more closely on how people interact with the product and how its interface looks and works. The activities can overlap.',
  },
  {
    number: '3.',
    question: 'Do you provide product design for SaaS and B2B software?',
    answer:
      "Our service is intended for digital products such as software platforms, SaaS applications, web applications and business systems. The scope is agreed around the product's users, functionality and business requirements.",
  },
  {
    number: '4.',
    question: 'Can you help define an MVP before development?',
    answer:
      "Yes. Product planning can help identify the main problem, essential features, user journeys and priorities for an initial release. The aim is to establish a practical scope based on the product's purpose and requirements.",
  },
  {
    number: '5.',
    question: 'How much do product design services cost in the UK?',
    answer:
      "Costs depend on the product's complexity, research requirements, number of features, user roles, design scope and expected deliverables. Discovery is a paid phase, and its fee is adjusted against the associated software development project cost if you proceed. You can contact us for a quote based on your requirements.",
  },
  {
    number: '6.',
    question: 'How long does a product design project take?',
    answer:
      'Timelines depend on the amount of research, requirements work, product complexity, number of workflows, design activities and review stages. The expected schedule is discussed once the project scope is understood.',
  },
  {
    number: '7.',
    question: 'Can you work with our existing development team?',
    answer:
      "Product design work can be scoped around an existing engineering team where the required collaboration and handoff arrangements are agreed. We can discuss your team's requirements and the materials needed for implementation.",
  },
  {
    number: '8.',
    question: 'Can you improve an existing digital product?',
    answer:
      'Yes. The work can focus on reviewing existing functionality, identifying workflow or usability problems, prioritising improvements and defining requirements for updates. A complete rebuild is not automatically necessary.',
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const productDesignFaqSchemaItems = productDesignFaqs.map((f) => ({
  question: f.question,
  answer: f.answer,
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Entries may be React nodes where the brief applies a link.
const services = [
  {
    title: 'Product Discovery and Strategy',
    intro: [
      'Product discovery helps establish what you are trying to build, who it is for and which problems it should solve. It gives stakeholders a clearer basis for making product decisions.',
    ],
    lead: 'Depending on the agreed scope, this can include:',
    items: [
      'Reviewing your business objectives and product idea.',
      'Identifying intended users and their needs.',
      'Discussing key problems the product should address.',
      'Reviewing existing processes, systems and requirements.',
      'Identifying product opportunities and potential challenges.',
      'Establishing initial priorities and areas for further investigation.',
    ],
    outro: ['This helps create a more informed direction before detailed design or development begins.'],
  },
  {
    title: 'Product Requirements and Scope Definition',
    intro: [
      'Clear requirements help stakeholders and development teams understand what a product needs to do. We help organise business needs into a practical product scope.',
    ],
    lead: 'Activities may include:',
    items: [
      'Defining core product features and functionality.',
      'Documenting user roles and permissions.',
      'Mapping important business rules and workflows.',
      'Identifying functional and non-functional requirements.',
      'Organising features by priority.',
      'Clarifying assumptions, dependencies and technical considerations.',
    ],
    outro: [
      'The result is a clearer understanding of what needs to be delivered and what can be considered for a later release.',
    ],
  },
  {
    title: 'MVP and Product Concept Design',
    intro: [
      'A minimum viable product (MVP) is an initial version of a product built around its essential purpose and core functionality. Defining the right scope helps businesses focus on the most important requirements first.',
    ],
    lead: 'We can help you:',
    items: [
      'Identify the main problem the product should solve.',
      'Separate essential features from optional additions.',
      'Prioritise the first release.',
      'Outline key user journeys and product behaviour.',
      'Consider integrations and technical dependencies.',
      'Establish a foundation for future product improvements.',
    ],
    outro: [
      "An MVP should be based on the product's purpose and user needs, not simply on reducing the number of features.",
    ],
  },
  {
    title: 'User Research and Product Understanding',
    intro: [
      'Understanding users helps shape product decisions. We can review available user information, business processes and existing product journeys to identify needs and areas for improvement.',
      <>
        For more detail about this service, explore our{' '}
        <Link href="/design-ui-ux/ux-research" className={linkClass}>
          UX research services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Digital Product and Experience Design',
    intro: [
      'The product experience covers how people navigate a digital product, understand its features and complete tasks. We consider the structure and behaviour of the product so its functionality supports real user needs.',
    ],
    lead: 'This can include:',
    items: [
      'Organising product features and navigation.',
      'Mapping user journeys and workflows.',
      'Planning dashboards, portals and application screens.',
      'Considering role-based access and permissions.',
      'Reviewing forms, search and filtering requirements.',
      'Considering onboarding and account-management journeys.',
      'Planning important interface states and interactions.',
    ],
    outro: [
      <>
        For detailed interface design, explore our{' '}
        <Link href="/design-ui-ux/software-ui-ux-design" className={linkClass}>
          UI/UX design services
        </Link>
      </>,
    ],
  },
  {
    title: 'Prototyping and Product Validation',
    intro: [
      'Prototypes help stakeholders review selected product journeys before full implementation. They provide a practical way to discuss proposed screens, interactions and areas that may need refinement.',
      <>
        Explore our{' '}
        <Link href="/design-ui-ux/wireframing-prototyping" className={linkClass}>
          wireframing and prototyping services
        </Link>{' '}
        for more detail.
      </>,
    ],
  },
  {
    title: 'Product Design Systems and Consistency',
    intro: [
      'Shared design rules and reusable components help keep a digital product consistent as it grows. We can consider the interface patterns, components and guidelines needed to support future product work.',
      <>
        Find out more about our{' '}
        <Link href="/design-ui-ux/design-systems" className={linkClass}>
          design system development services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Product Design for Existing Software',
    intro: [
      'An existing application may have grown over time without a consistent product direction. New features, changing user needs and outdated workflows can make it harder to use and maintain.',
    ],
    lead: 'We can help review areas such as:',
    items: [
      'Existing product features and user journeys.',
      'Confusing workflows and unnecessary steps.',
      'Navigation and information organisation.',
      'Feature priorities and improvement opportunities.',
      'Requirements for planned updates or new functionality.',
      'How proposed changes relate to the existing software.',
    ],
    outro: [
      "The goal is to identify useful improvements based on the product's needs, rather than assuming that a complete rebuild is always necessary.",
    ],
  },
  {
    title: 'Product Design-to-Development Handoff',
    intro: [
      'Product decisions need to be clear enough for the next stage of work. We organise agreed requirements and design materials so stakeholders and developers understand what has been planned.',
    ],
    lead: 'Depending on the project, handoff materials may include:',
    items: [
      'Product requirements and agreed scope.',
      'User journeys and workflow documentation.',
      'Approved wireframes, prototypes or interface designs.',
      'Feature priorities and relevant business rules.',
      'Design specifications and supporting notes.',
      'Clarifications for the implementation team.',
    ],
    outro: [
      <>
        If your project also requires engineering, explore our{' '}
        <Link href="/software-development" className={linkClass}>
          software development services
        </Link>
        .
      </>,
    ],
  },
];

const reasons = [
  {
    title: 'Product Thinking Connected to Software Development',
    text: 'Product decisions affect how software is designed, built and maintained. Our software development background helps us consider product requirements alongside technical feasibility, integrations and implementation needs.',
  },
  {
    title: 'A Focus on Business Requirements',
    text: 'We consider the business problem behind the product, the people who will use it and the tasks it needs to support. This helps keep product decisions connected to practical requirements.',
  },
  {
    title: 'Clear Scope and Deliverables',
    text: 'You should know what is included in the engagement. We agree on the work, expected outputs and responsibilities so stakeholders have a shared understanding of what will be delivered.',
  },
  {
    title: 'Practical Decisions About Product Features',
    text: 'Not every proposed feature needs to be part of the first release. We help organise requirements and priorities so the product scope reflects its main purpose and available project constraints.',
  },
  {
    title: 'Collaboration and Clear Communication',
    text: 'Product work involves decisions from business stakeholders, product owners and technical teams. We work around agreed review points and feedback so important questions can be discussed as the product takes shape.',
  },
  {
    title: 'Experience Across Different Business Needs',
    text: 'Working with different types of organisations helps us understand that products must support different users, processes and operational requirements. We consider the needs of each project rather than applying the same solution to every business.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We begin with a paid discovery phase to discuss your business goals, intended users, product idea, existing systems and project requirements. If you proceed with the associated software development project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Product Understanding and Research',
    text: 'We review the available information about your business, users and existing processes. Where included in the scope, research helps clarify user needs, current problems and important product considerations.',
  },
  {
    title: '3. Product Definition and Prioritisation',
    text: 'We organise the requirements, identify key functionality and consider which features should be included in the initial product scope. This helps establish a shared understanding of the proposed solution.',
  },
  {
    title: '4. User Journeys and Product Structure',
    text: 'We map important tasks, workflows and product sections. This gives stakeholders a clearer view of how users will move through the product and interact with its features.',
  },
  {
    title: '5. Design and Prototyping',
    text: 'Where included, we develop wireframes, interface designs or prototypes for selected product areas. These materials help stakeholders review the proposed experience and discuss important decisions.',
  },
  {
    title: '6. Review and Refinement',
    text: 'We review feedback, clarify requirements and refine the agreed product direction. Any research or validation activities are carried out according to the project scope.',
  },
  {
    title: '7. Handoff and Development Planning',
    text: 'We organise the approved requirements and design materials for the next stage. If software development is included, the agreed scope and technical requirements guide the implementation work.',
  },
];

const packages = [
  {
    title: 'Product Discovery',
    description: 'For businesses that need to clarify a product idea and establish its initial direction.',
    items: [
      'Discovery findings based on your business goals, product idea and intended users.',
      'Documented product requirements.',
      'Feature priorities and MVP considerations.',
      'Recommended next steps to move the product forward.',
    ],
  },
  {
    title: 'Product Design',
    description:
      'For businesses that have an established product direction and need design work to shape the user experience.',
    items: [
      'User journeys and workflow planning.',
      'Agreed product screen and interface designs.',
      'Design reviews and refinement.',
      'The agreed design deliverables for your project.',
    ],
  },
  {
    title: 'Complete Product Design and Handoff',
    description:
      'For businesses that need support from initial discovery through to development-ready design materials.',
    items: [
      'Product requirements and agreed scope.',
      'Feature prioritisation.',
      'User journeys and workflow planning.',
      'Agreed wireframes, interface designs and prototypes.',
      'Design documentation.',
      'Developer handoff materials to support implementation.',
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

export default function ProductDesignPage() {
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
              Digital Product Design Services
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides product design services for businesses developing new digital products or improving
              existing software. We help turn business ideas and requirements into clearly defined products, with a
              practical focus on user needs, product goals and technical requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Starting a digital product can involve difficult decisions. You need to understand what users need, which
              features matter most, how the product should work and what should be included in the first release.
              Without a clear direction, projects can become more complex and costly than expected.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach connects product thinking with software development knowledge. Whether you are planning a new
              SaaS platform, a web application or an internal business system, we help establish a clear direction
              before development moves forward.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Have a product idea or an existing platform to improve?{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              to discuss your requirements and the next steps.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Us</H2>
            <P>
              Clickmasters is a UK software development company with more than 10 years of experience delivering digital
              products and software solutions. We have delivered 200+ projects, served 50+ clients and worked across
              12+ industries.
            </P>
            <P>
              Our software development background helps us consider product decisions alongside the practical needs of
              implementation. We look at business objectives, user requirements, product features and technical
              considerations to help create a clear foundation for development.
            </P>
            <P>
              We work with startups, growing businesses and established organisations across the UK. Our aim is to help
              clients make informed product decisions and understand what is needed to move from an idea to a working
              digital product.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Product Design Services</H2>
          <P className="max-w-5xl">
            Our product design services support businesses at different stages, from early product planning to
            improving an established digital platform. The work depends on your objectives, users, product complexity
            and development plans.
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
          <H2>Why Choose Clickmasters</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Process</H2>
          <P className="max-w-5xl">
            Every engagement is scoped according to the product and its requirements. A typical process may include the
            following stages.
          </P>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <p className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">{step.text}</p>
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
            Our completed software projects demonstrate experience delivering digital products for different business
            and operational needs. The following examples show wider software delivery experience; they are not
            presented as confirmed product-design engagements because specific product-design contributions have not
            been established.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">GovTech Housing Benefits Digital Service</h3>
              <p className={cardText}>
                This project involved a digital service supporting a high-volume housing benefits process, handling
                approximately 42,000 claims per year. The solution connected with relevant government services and data
                sources to support the wider process.
              </p>
              <p className={cardText}>Documented results included:</p>
              <Bullets
                items={[
                  '72.4% digital completion.',
                  'Processing time reduced from 28.4 days to 11.2 days.',
                  '99.8% Local Housing Allowance accuracy in an independent audit.',
                  '100% automation of the API process.',
                ]}
              />
              <p className={cardText}>
                The project demonstrates experience delivering software for complex operational workflows and external
                system integrations.
              </p>
              <p className={cardText}>
                <Link href="/case-studies/govtech-housing-benefits-digital-service" className={linkClass}>
                  Case study GovTech
                </Link>
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                AI Document Intelligence for a UK Law Firm
              </h3>
              <p className={cardText}>
                This project addressed document-processing requirements for a UK law firm. The delivered solution
                reduced the reported processing time from 3.2 hours to 42 minutes, representing a 78% reduction.
              </p>
              <p className={cardText}>
                The project was delivered over 12 weeks. Its final reported cost was £108,000 against a £120,000
                budget. No client data remained in the infrastructure after the agreed processing arrangements.
              </p>
              <p className={cardText}>
                This example demonstrates experience delivering software for information-intensive business processes.
              </p>
              <p className={cardText}>
                <Link href="/case-studies/ai-document-intelligence-law-firm" className={linkClass}>
                  Case study AI Document Intelligence
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Product Design Packages</H2>
          <P className="max-w-5xl">
            Our packages provide different levels of support depending on how much product planning and design work
            your project requires. Each package has defined deliverables, and the final scope is agreed according to
            your requirements.
          </P>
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
            Package pricing is shared after we understand your requirements. Contact us for a quote based on your
            product, scope and expected deliverables. Product discovery remains a paid service.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {productDesignFaqs.map((f, i) => (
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
                  <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
              Planning a new digital product or improving an existing one?
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              <Link href="/contact" className={heroLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              to discuss your business goals, product requirements and next steps.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
            <p className="mt-2 font-body text-lg leading-8 text-white/80">Phone: +44 7988 576086</p>
          </div>
        </div>
      </section>
    </main>
  );
}
