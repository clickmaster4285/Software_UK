// components/landing/sub-services/SoftwareUiUxDesignPage.jsx
// Dedicated content for /design-ui-ux/software-ui-ux-design
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// The old URL /design-ui-ux/ui-ux-design 301-redirects here (next.config.mjs).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the internal URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const SOFTWARE_UI_UX_DESIGN_SLUG = 'software-ui-ux-design';
export const SOFTWARE_UI_UX_DESIGN_META_TITLE = 'Software UI/UX Design Services | Clickmasters';
export const SOFTWARE_UI_UX_DESIGN_META_DESCRIPTION =
  'Clickmasters provides software UI/UX design services for B2B software, SaaS platforms and enterprise applications. Get user-focused designs, prototypes and developer-ready handoffs.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
export const softwareUiUxDesignFaqs = [
  {
    number: '1.',
    question: 'What do software UI/UX design services include?',
    answer:
      'They can include UX research, information architecture, user flows, wireframes, interface design, interactive prototypes, usability testing, design systems and developer handoff. The exact deliverables depend on the product and agreed scope.',
  },
  {
    number: '2.',
    question: 'Why does software need specialist UI/UX design?',
    answer:
      'Software often supports complex workflows, different user roles, permissions and large amounts of information. Specialist product design helps organise these elements so users can understand the interface and complete their tasks more easily.',
  },
  {
    number: '3.',
    question: 'How do you design complex dashboards and role-based interfaces?',
    answer:
      'We first consider the users, the information they need and the tasks they perform. The design can then organise data, navigation, actions and permissions around those requirements, with clear layouts and relevant interface states.',
  },
  {
    number: '4.',
    question: 'How much do UI/UX design services cost in the UK?',
    answer:
      "The cost depends on the product's complexity, number of user roles, workflows, screens, research requirements, prototypes, testing and design-system scope. We discuss these requirements during paid discovery before preparing a project proposal.",
  },
  {
    number: '5.',
    question: 'How long does a B2B software design project take?',
    answer:
      'Timelines depend on the number of screens and user journeys, research needs, stakeholder availability, feedback rounds and testing requirements. A focused design task will usually require less work than a complete enterprise platform design.',
  },
  {
    number: '6.',
    question: 'Do you provide Figma files and developer handoff?',
    answer:
      'Figma files, approved designs, components, interaction states and handoff documentation can be included according to the agreed scope. We confirm the expected deliverables before the project begins.',
  },
  {
    number: '7.',
    question: 'Do you consider accessibility when designing software?',
    answer:
      'Yes. Accessibility considerations can include readable content, colour contrast, keyboard interaction, visible focus, clear form labels and understandable error messages. Any formal accessibility testing or audit must be agreed upon as part of the project scope.',
  },
  {
    number: '8.',
    question: 'Can you redesign an existing B2B software product?',
    answer:
      'Yes. We can review the existing product, identify usability and consistency issues, and plan improvements around important user journeys. The scope may involve selected screens, specific workflows or a wider product redesign.',
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const softwareUiUxDesignFaqSchemaItems = softwareUiUxDesignFaqs.map((f) => ({
  question: f.question,
  answer: f.answer,
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Entries may be React nodes where the brief applies a link.
const services = [
  {
    title: 'UX Research and Product Discovery',
    intro: [
      'Good design starts with understanding the people who will use the product and the tasks they need to complete. We use research and product discovery to identify user needs, business requirements and opportunities to improve the experience.',
      <>
        For more detail, explore our{' '}
        <Link href="/design-ui-ux/ux-research" className={linkClass}>
          UX research services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Information Architecture and User Flow Design',
    intro: [
      "Information architecture organises a product's content, features and navigation. User flows show how people move through the product to complete specific tasks.",
      'We design clear structures for software with multiple features, user types and business processes.',
    ],
    lead: 'This can include:',
    items: [
      'Organising navigation, menus and product sections.',
      'Mapping user journeys and task sequences.',
      'Designing registration, onboarding and account workflows.',
      'Planning approval processes and multi-step forms.',
      'Considering role-based navigation and permissions.',
      'Identifying unnecessary steps or confusing interactions.',
    ],
    outro: ['Clear user flows help users understand where they are, what they can do and what happens next.'],
  },
  {
    title: 'Wireframing and Interactive Prototyping',
    intro: [
      'Wireframes establish the structure of a screen before detailed visual design begins. Interactive prototypes help teams review how important screens and user journeys work together before development.',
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
    title: 'B2B Software UI Design',
    intro: [
      'A business software interface must present information clearly and make important actions easy to find. We design interfaces that support practical tasks rather than focusing on appearance alone.',
    ],
    lead: 'Depending on the product, this can include:',
    items: [
      'Dashboards, reporting screens and data tables.',
      'Admin panels and management interfaces.',
      'Forms, search tools and filtering controls.',
      'Customer and employee portals.',
      'Navigation, buttons, notifications and status indicators.',
      'Responsive layouts and interactive components.',
      'Loading, empty, success and error states.',
    ],
    outro: [
      'The aim is to make complex functionality easier to understand while maintaining a consistent visual experience.',
    ],
  },
  {
    title: 'SaaS and Enterprise Product Design',
    intro: [
      'SaaS and enterprise applications often serve different user groups with different responsibilities. Their interfaces may need to support account management, permissions, reporting, onboarding and complex workflows.',
    ],
    lead: 'We consider the complete product experience, including:',
    items: [
      'User registration and onboarding journeys.',
      'Role-based dashboards and access requirements.',
      'Feature discovery and account settings.',
      'Subscription and account-management interfaces, where relevant.',
      'Data-heavy screens and operational workflows.',
      'Consistent experiences across product areas.',
    ],
    outro: [
      'For growing products, we also consider how the design can accommodate new features without making the interface difficult to use.',
    ],
  },
  {
    title: 'Design Systems and Component Libraries',
    intro: [
      'A design system provides reusable interface components and shared design rules. It helps teams maintain consistency as a product grows.',
      <>
        We can help establish shared components and design guidelines that give designers and developers a consistent
        reference. Explore our{' '}
        <Link href="/design-ui-ux/design-systems" className={linkClass}>
          design system development services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Usability Testing and UX Audits',
    intro: [
      'An interface may look clear during a design review but still cause problems when users try to complete real tasks. Usability testing and UX audits help identify these issues.',
    ],
    lead: 'Our agreed scope can include:',
    items: [
      'Reviewing navigation and important user journeys.',
      'Assessing forms, dashboards and interface consistency.',
      'Identifying confusing labels and unnecessary steps.',
      'Reviewing interaction feedback and error handling.',
      'Evaluating prototype usability.',
      'Documenting findings and recommended improvements.',
    ],
    outro: ['The findings can help prioritise changes based on user needs and product requirements.'],
  },
  {
    title: 'Accessibility and Responsive Interface Design',
    intro: [
      'Software should be designed with different users, devices and ways of interacting in mind. Accessibility considerations help make interfaces more usable for people with different needs and abilities.',
    ],
    lead: 'Design work can consider:',
    items: [
      'Readable text and clear visual hierarchy.',
      'Colour contrast and visible focus indicators.',
      'Keyboard-friendly interaction patterns.',
      'Clear form labels and error messages.',
      'Logical content and component structure.',
      'Responsive layouts for different screen sizes.',
      'Relevant WCAG 2.2 accessibility considerations.',
    ],
    outro: [
      'The specific accessibility testing or audit work included will depend on the agreed project scope. We do not treat a design review alone as proof of formal WCAG conformance.',
    ],
  },
  {
    title: 'Developer Handoff and Design Collaboration',
    intro: [
      "Designs need enough detail for developers to understand how the approved interface should work. We prepare handoff materials according to the project's requirements.",
    ],
    lead: 'These may include:',
    items: [
      'Approved screen designs and user flows.',
      'Figma files and reusable components.',
      'Responsive layouts and interaction states.',
      'Component behaviour and design specifications.',
      'Visual assets and supporting documentation.',
      'Clarifications during implementation.',
    ],
    outro: [
      <>
        This helps connect design decisions with the development work that follows. If your project also requires
        engineering, explore our{' '}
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
    title: 'Design Informed by Software Development',
    text: "We understand that a software interface must work within the product's features, data and technical requirements. Our software development background helps us consider design and implementation together.",
  },
  {
    title: 'A Focus on Business Users',
    text: 'B2B products often need to support different roles, detailed information and multi-step tasks. We consider these requirements when planning navigation, dashboards, workflows and interactions.',
  },
  {
    title: 'Clear Design Deliverables',
    text: 'You should understand what the design engagement includes. Depending on scope, deliverables can cover research findings, user flows, wireframes, interface designs, prototypes, design-system components and developer handoff materials.',
  },
  {
    title: 'Practical and Consistent Interfaces',
    text: 'We focus on clear layouts, understandable interactions and consistent components. The objective is to help users complete tasks without unnecessary confusion.',
  },
  {
    title: 'Collaboration Throughout the Project',
    text: 'We work around agreed requirements, feedback and review stages. This gives stakeholders opportunities to assess the design and clarify important decisions before handoff.',
  },
  {
    title: 'Experience Across Different Industries',
    text: "Working across different business environments helps us understand varied workflows, user needs and software requirements. We apply that understanding to each project's specific objectives and users.",
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We begin with a paid discovery phase to discuss your business goals, intended users, product requirements, existing systems and project scope. If you proceed with the associated software development project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. User and Product Research',
    text: 'We review the available information about your users, business processes and existing product. Where included in the scope, research activities help identify user needs and usability problems.',
  },
  {
    title: '3. Information Architecture and User Flows',
    text: 'We organise the product structure and map important journeys. This establishes how users will navigate the product and complete key tasks.',
  },
  {
    title: '4. Wireframing',
    text: "We prepare screen layouts and interaction structures. This allows stakeholders to review the product's organisation before detailed visual design.",
  },
  {
    title: '5. UI Design',
    text: 'We develop the approved structure into high-fidelity interface designs, considering visual hierarchy, components, responsive behaviour and consistency.',
  },
  {
    title: '6. Prototyping and Review',
    text: 'We connect selected screens into interactive prototypes. Stakeholders can review important journeys and provide feedback before handoff.',
  },
  {
    title: '7. Usability Validation and Refinement',
    text: 'Where included, we evaluate the proposed experience, identify issues and refine the designs based on findings and agreed feedback.',
  },
  {
    title: '8. Design System and Developer Handoff',
    text: 'We organise the approved designs, components, states and specifications for implementation. The handoff scope is agreed upon before delivery, so everyone understands the expected materials.',
  },
];

const packages = [
  {
    title: 'UI/UX Audit and Discovery',
    description: 'For businesses that need to understand usability problems and establish a clear design direction.',
    items: [
      'Review of the existing product or product idea.',
      'User journey findings.',
      'Usability issues and improvement priorities.',
      'Recommended next steps.',
    ],
  },
  {
    title: 'UI/UX Design',
    description:
      'For businesses that have an established product direction and need design work to shape the user experience.',
    items: [
      'User flows.',
      'Wireframes.',
      'Agreed screen and interface designs.',
      'Design reviews and refinement.',
      'The agreed design deliverables for your project.',
    ],
  },
  {
    title: 'Complete UI/UX Design and Handoff',
    description: 'For businesses that need support from discovery through to development-ready design materials.',
    items: [
      'User research findings.',
      'User flows and wireframes.',
      'Interface designs and clickable prototypes.',
      'Design system components.',
      'Design documentation and developer handoff materials.',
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

export default function SoftwareUiUxDesignPage() {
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
              Software UI/UX Design Services
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides software UI/UX design services for B2B software, SaaS products and complex business
              platforms. We help businesses create digital products that are easier to understand, navigate and use.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              When software has confusing workflows, inconsistent screens or complicated dashboards, users can struggle
              to complete everyday tasks. Our approach combines user experience research, interface design and practical
              product thinking to address these challenges.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are developing a new product, improving an existing platform or planning a complete redesign,
              we can help turn your requirements into clear user journeys and well-structured interfaces.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a new product or improving an existing one?{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              to discuss your software UI/UX design requirements.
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
              Our understanding of software development helps us approach UI/UX design with both users and
              implementation in mind. We consider how people interact with a product, how its features fit together and
              how the approved designs can be handed over for development.
            </P>
            <P>
              We work with startups, growing businesses and established organisations across the UK. Our goal is to
              create practical design solutions that support real business needs and give development teams a clear
              direction.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Software UI/UX Design Services</H2>
          <P className="max-w-5xl">
            We provide design support for new software products and existing platforms. The scope depends on your users,
            business requirements, product complexity and development plans.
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
            Every project is scoped around its requirements. A typical UI/UX engagement follows these stages:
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
            Our software delivery experience spans several industries and types of digital products. The following
            examples demonstrate that wider experience. They are not presented as verified UI/UX design engagements
            because specific design contributions have not been confirmed.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">GovTech Housing Benefits Digital Service</h3>
              <p className={cardText}>
                The project involved a digital service supporting a high-volume housing benefits process. The platform
                handled approximately 42,000 claims per year and integrated with GOV.UK One Login, Pay and Notify, as
                well as relevant government data sources.
              </p>
              <p className={cardText}>The documented results included:</p>
              <Bullets
                items={[
                  '72.4% digital completion.',
                  'A reduction in processing time from 28.4 days to 11.2 days.',
                  '99.8% Local Housing Allowance accuracy in an independent audit.',
                  '100% automation of the API process.',
                ]}
              />
              <p className={cardText}>
                The project demonstrates experience delivering software for complex public-service workflows and
                external system integrations.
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
                The project was delivered over 12 weeks within a £120,000 budget, with the final cost reported as
                £108,000. No client data remained in the infrastructure after the agreed processing arrangements.
              </p>
              <p className={cardText}>
                This example demonstrates experience delivering software around complex information and business
                processes.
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
          <H2>Software UI/UX Design Packages</H2>
          <P className="max-w-5xl">
            Our packages provide different levels of support depending on how much research and design work your
            product requires. Each package has defined deliverables, and the final scope is agreed according to your
            requirements.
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
            {softwareUiUxDesignFaqs.map((f, i) => (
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
              Ready to discuss your software design requirements?
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              <Link href="/contact" className={heroLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              to discuss your product, users and project goals.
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
