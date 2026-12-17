// components/landing/sub-services/DesignSystemsPage.jsx
// Dedicated content for /design-ui-ux/design-systems
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the internal URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const DESIGN_SYSTEMS_SLUG = 'design-systems';
export const DESIGN_SYSTEMS_META_TITLE = 'Design System Development Services UK | Clickmasters';
export const DESIGN_SYSTEMS_META_DESCRIPTION =
  'Clickmasters provides design system development services for UK businesses, creating reusable components, design tokens, Figma libraries and developer-ready systems.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). Each answer is a list of paragraphs.
// The FAQPage schema uses the same questions and answers without the list number.
export const designSystemsFaqs = [
  {
    number: '1.',
    question: 'What are design system development services?',
    answer: [
      'Design system development services involve creating the shared design rules, tokens, reusable components, patterns and documentation used across digital products. They help design and development teams maintain consistent interfaces and manage product changes more effectively.',
    ],
  },
  {
    number: '2.',
    question: 'What is included in a design system?',
    answer: [
      'A design system can include visual foundations, design tokens, Figma libraries, reusable UI components, interaction patterns, coded components, documentation and governance guidelines. The exact scope depends on the products, tools and teams that will use it.',
    ],
  },
  {
    number: '3.',
    question: 'What is the difference between a design system, style guide and UI kit?',
    answer: [
      'A style guide defines visual rules such as colours, typography and brand usage. A UI kit provides ready-made interface elements for design work. A design system is broader: it connects foundations, reusable components, patterns, implementation guidance and rules for ongoing use.',
    ],
  },
  {
    number: '4.',
    question: 'What are design tokens and why are they important?',
    answer: [
      'Design tokens are named values for design decisions such as colours, spacing, typography and shadows. They help teams reuse the same values across components and, where properly integrated, across design tools and application code.',
    ],
  },
  {
    number: '5.',
    question: 'Can you build a design system for an existing product?',
    answer: [
      'Yes. An existing product can be reviewed to identify duplicated components, inconsistent styles, outdated libraries and missing documentation. Improvements can then be planned around reusable assets and introduced in stages where appropriate.',
    ],
  },
  {
    number: '6.',
    question: 'Can you create both Figma components and coded components?',
    answer: [
      'A project can include both design components in Figma and their corresponding frontend implementations. The technology, component scope and documentation approach are agreed based on your existing application and development requirements.',
    ],
  },
  {
    number: '7.',
    question: 'How much do design system development services cost in the UK?',
    answer: [
      'The cost depends on the size of the product, the number of components, the complexity of the design foundations, existing assets, coded implementation, documentation and governance requirements. You can contact us for a free quote based on your requirements. Discovery is a paid service, and we use it to understand the work before agreeing the project scope and cost.',
    ],
  },
  {
    number: '8.',
    question: 'How long does it take to develop and implement a design system?',
    answer: [
      'The timeline depends on the number of products, the complexity of the components, the condition of existing design assets and whether coded components, migration and governance are included. A focused design library requires a different level of work from a multi-product enterprise system. The expected timeline is agreed after reviewing the requirements.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const designSystemsFaqSchemaItems = designSystemsFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

const benefits = [
  'Maintain a consistent experience across products and platforms.',
  'Reduce repeated design and development work.',
  'Make design-to-development handovers clearer.',
  'Reuse tested interface components.',
  'Manage changes across growing product teams.',
  'Document design decisions and component usage.',
  'Support accessibility and responsive design.',
  'Maintain shared foundations across multiple brands.',
];

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it.
const services = [
  {
    title: '1. Design System Audit and Strategy',
    intro: [
      'An existing design system may contain duplicated components, inconsistent styles or documentation that no longer reflects the product. We review what is already available and identify what should be kept, improved or replaced.',
    ],
    lead: 'Our audit and strategy work can include:',
    items: [
      'Reviewing existing Figma files, libraries and interface components.',
      'Identifying duplicated or inconsistent design elements.',
      'Reviewing current design and development workflows.',
      'Assessing component reuse and documentation.',
      'Identifying gaps in design foundations and usage rules.',
      'Defining priorities and a practical improvement plan.',
    ],
    outro: ['This helps avoid rebuilding useful assets and gives the project a clear direction.'],
  },
  {
    title: '2. Design Foundations and Design Tokens',
    intro: [
      'Design foundations establish the visual rules used across a product. Design tokens give these decisions reusable names and values, making them easier to manage and apply consistently.',
    ],
    lead: 'Depending on your requirements, we can define:',
    items: [
      'Colour palettes and semantic colour tokens.',
      'Typography scales and font styles.',
      'Spacing, sizing and layout rules.',
      'Border radius, shadows and elevation.',
      'Responsive breakpoints and grid foundations.',
      'Motion and interaction values.',
      'Light and dark theme foundations.',
      'Token naming and organisation.',
    ],
    outro: [
      'A clear token structure helps teams make changes without manually updating every design element. It can also support consistent values across design tools and frontend implementation.',
    ],
  },
  {
    title: '3. Figma Design Systems and Component Libraries',
    intro: [
      'A Figma design system gives designers a shared library of reusable components, styles and guidelines. It helps teams work from consistent design resources instead of maintaining separate versions of the same elements.',
    ],
    lead: 'Our Figma design system work can include:',
    items: [
      'Organised Figma libraries and component collections.',
      'Reusable buttons, forms, cards, navigation and other UI elements.',
      'Component properties, variants and interaction states.',
      'Figma variables and theme modes where appropriate.',
      'Responsive component layouts.',
      'Naming conventions and library organisation.',
      'Usage guidance for designers.',
    ],
    outro: [
      'Components are organised around actual product requirements so designers can find and apply the right elements more easily.',
    ],
  },
  {
    title: '4. Reusable UI Components and Design Patterns',
    intro: [
      'Components provide consistent building blocks for digital interfaces. Design patterns bring these elements together to support common tasks and user journeys.',
    ],
    lead: 'We can help define and organise:',
    items: [
      'Buttons, inputs, forms and validation messages.',
      'Navigation menus, tabs and page controls.',
      'Cards, tables, lists and content layouts.',
      'Dialogues, notifications and feedback elements.',
      'Loading, empty, success and error states.',
      'Form and navigation patterns.',
      'Reusable page structures and templates.',
      'Component behaviour and usage rules.',
    ],
    outro: [
      'Each component should have a clear purpose and defined states. This helps designers and developers understand how it should be used and where it may need to be adapted.',
    ],
  },
  {
    title: '5. Coded Component Libraries and Developer Documentation',
    intro: [
      'A design system becomes more useful when its design decisions are reflected in the application code. We can plan and develop reusable frontend components based on the agreed technology and architecture.',
    ],
    lead: 'This work can include:',
    items: [
      'Translating approved component designs into frontend components.',
      'Defining component properties and supported variants.',
      'Applying shared design values through the implementation.',
      'Documenting component behaviour and usage.',
      'Supporting developer handover and reuse.',
      'Reviewing how components fit into the existing application.',
    ],
    outro: [
      'Where suitable for the project, component documentation tools such as Storybook can help teams view and understand components independently of individual application screens. The implementation approach depends on your existing technology and requirements.',
    ],
  },
  {
    title: '6. Design Token Integration and Synchronisation',
    intro: [
      'Design tokens help connect visual decisions with implementation values. A clear integration approach reduces the risk of colours, spacing, typography and other design properties becoming inconsistent between design files and production code.',
    ],
    lead: 'We can help with:',
    items: [
      'Organising token names, groups and values.',
      'Defining relationships between primitive and semantic tokens.',
      'Mapping design values to frontend implementation.',
      'Supporting themes and brand variations.',
      'Reviewing changes to shared design values.',
      'Documenting how tokens should be updated and used.',
    ],
    outro: [
      'The integration method depends on the design tools, codebase and workflow already used by your team. We agree with the approach before implementation rather than assuming every environment needs the same setup.',
    ],
  },
  {
    title: '7. Accessibility and Component Testing',
    intro: [
      'Accessibility should be considered when components and interaction patterns are designed, not left until the product is ready to launch. Reusable components can support more consistent accessible behaviour across an application.',
    ],
    lead: 'Our work can address:',
    items: [
      'Colour contrast and readable text.',
      'Keyboard navigation and visible focus states.',
      'Form labels and clear error messages.',
      'Component states and interaction feedback.',
      'Responsive behaviour across screen sizes.',
      'Relevant WCAG 2.2 considerations.',
      'Component and visual testing where included in the project scope.',
    ],
    outro: [
      'A design system provides reusable accessibility guidance, but the completed application still needs appropriate implementation and testing.',
    ],
  },
  {
    title: '8. Design System Documentation and Governance',
    intro: [
      'A design system needs clear guidance so teams know which components to use and how changes should be managed. Without documentation and ownership, libraries can become outdated or difficult to maintain.',
    ],
    lead: 'We can help establish:',
    items: [
      'Component descriptions and usage guidelines.',
      'Design and development documentation.',
      'Contribution and review processes.',
      'Naming and organisation rules.',
      'Versioning and release guidance.',
      'Component update and deprecation practices.',
      'Ownership and maintenance responsibilities.',
      'Feedback and improvement processes.',
    ],
    outro: ['This gives teams a clearer way to use the system, request changes and keep shared resources up to date.'],
  },
  {
    title: '9. Design System Migration and Modernisation',
    intro: [
      'If your existing system is difficult to maintain, a complete replacement may not be necessary. We assess the current structure and help plan improvements that fit your product and development workflow.',
    ],
    lead: 'This can include:',
    items: [
      'Reviewing legacy components and design libraries.',
      'Identifying reusable assets.',
      'Consolidating duplicated styles and components.',
      'Updating outdated design foundations.',
      'Planning component migration.',
      'Documenting changes and replacement rules.',
      'Supporting gradual adoption across product teams.',
    ],
    outro: ['A staged approach can help reduce disruption while teams move towards a more consistent system.'],
  },
  {
    title: '10. Multi-Brand and Multi-Product Design Systems',
    intro: [
      'Businesses managing several products or brands may need shared design foundations with room for different visual identities. A well-organised system can support common rules without forcing every product to look identical.',
    ],
    lead: 'Our work can include:',
    items: [
      'Shared foundations across products.',
      'Brand-specific colour and typography tokens.',
      'Theme and mode definitions.',
      'Reusable components with controlled variations.',
      'Shared patterns and product-specific rules.',
      'Documentation for different product teams.',
    ],
    outro: [
      'The structure depends on how much your products need to share and where they require separate design decisions.',
    ],
  },
];

const reasons = [
  {
    title: 'Software and Design Understanding',
    text: [
      'A design system must work for both designers and developers. Our software development experience helps us consider how design foundations and components will be used during implementation, not just how they appear in a design file.',
    ],
  },
  {
    title: 'A Scope Based on Your Product',
    text: [
      'Not every business needs a large enterprise design system. We consider your existing product, team size, design maturity and technical environment before defining the work. This helps keep the system relevant and manageable.',
    ],
  },
  {
    title: 'Reusable and Clearly Organised Components',
    text: [
      'Components need more than a visual appearance. Their properties, variants, states and usage rules should be clear. We focus on creating organised resources that teams can understand and reuse.',
    ],
  },
  {
    title: 'Practical Documentation and Governance',
    text: [
      'A design system needs a way to stay useful as products change. We consider documentation, ownership, contribution processes and maintenance so that teams have guidance beyond the initial build.',
    ],
  },
  {
    title: 'Clear Project Communication',
    text: [
      'You should understand what is being developed, why decisions are being made and what is expected at each stage. We keep the project scope and delivery activities clear so you can review progress and provide feedback.',
    ],
  },
  {
    title: 'Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Paid Discovery and Requirements',
    text: [
      'We discuss your business goals, product requirements, intended users, existing design assets and development environment. We identify the main problems the design system needs to address and agree on the proposed scope.',
      'If you proceed with the associated development project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Audit and Planning',
    text: [
      'We review the existing design resources, components and workflows where available. We identify what can be reused, what needs improvement and which foundations should be created first.',
    ],
  },
  {
    title: '3. Foundations and Architecture',
    text: [
      'We define the visual foundations, token structure, component organisation and relevant usage rules. The approach is planned around your products, design tools and technical requirements.',
    ],
  },
  {
    title: '4. Design and Component Development',
    text: [
      'We create the agreed Figma libraries, components, patterns and documentation. Where implementation is included, we develop the corresponding coded components and align them with the approved designs.',
    ],
  },
  {
    title: '5. Review and Quality Checks',
    text: [
      'We review the components and their states, check the agreed design requirements and carry out relevant testing. You can review the work and provide feedback before the agreed deliverables are finalised.',
    ],
  },
  {
    title: '6. Handover and Ongoing Improvement',
    text: [
      'We provide the agreed files, code, documentation and handover information. Where included in the engagement, we can also support adoption, maintenance and future improvements as your products evolve.',
    ],
  },
];

const caseStudies = [
  {
    title: 'AI Document Intelligence for a UK Law Firm',
    href: '/case-studies/ai-document-intelligence-law-firm',
    details: [
      {
        label: 'Challenge:',
        text: 'The project involved improving a document-processing workflow that required significant manual time.',
      },
      {
        label: 'Solution:',
        text: 'Clickmasters delivered an AI-powered document intelligence application to support the processing workflow.',
      },
      { label: 'Technology:', text: 'The project involved AI and software application development.' },
      {
        label: 'Outcome:',
        text: 'Processing time reduced from 3.2 hours to 42 minutes, a reduction of approximately 78%. The project was delivered in 12 weeks, with a reported cost of £108,000 against a £120,000 budget.',
      },
    ],
  },
  {
    title: 'GovTech Housing Benefits Digital Service',
    href: '/case-studies/govtech-housing-benefits-digital-service',
    details: [
      {
        label: 'Challenge:',
        text: 'The service needed to support a high volume of housing benefit claims and improve the digital handling of complex processes.',
      },
      {
        label: 'Solution:',
        text: 'Clickmasters delivered a digital service using integrated application workflows and automated processes.',
      },
      {
        label: 'Technology:',
        text: 'Next.js 14, Node.js, Fastify and PostgreSQL, alongside relevant government service integrations.',
      },
      {
        label: 'Outcome:',
        text: 'Processing time reduced from 28.4 days to 11.2 days, while digital completion reached 72.4%.',
      },
    ],
  },
];

const packages = [
  {
    title: 'Design System Audit and Strategy',
    description:
      'This package is for businesses that already have design assets or components and need a clear understanding of what is working, what needs improvement and what to do next.',
    items: [
      'A review of your existing design assets.',
      'Identified inconsistencies and gaps.',
      'Improvement priorities based on the review.',
      'A recommended design system roadmap.',
    ],
  },
  {
    title: 'Design System Foundations and Components',
    description:
      'This package is for businesses that need organised design foundations and reusable design components to create more consistent product interfaces.',
    items: [
      'Design foundations and design tokens.',
      'A Figma component library.',
      'Reusable UI components.',
      'Component usage guidelines.',
      'The agreed design deliverables for your project.',
    ],
  },
  {
    title: 'Complete Design System Development and Handoff',
    description:
      'This package is for businesses that need a more complete system connecting design foundations, reusable Figma components and coded components with documentation for development teams.',
    items: [
      'Design tokens and foundations.',
      'Figma components and libraries.',
      'Coded component libraries.',
      'Design system documentation and governance.',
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

export default function DesignSystemsPage() {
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
              Design System Development Services
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build a consistent digital product experience with design system development services from Clickmasters.
              We help UK businesses create organised design foundations, reusable UI components, design tokens and
              clear guidelines that connect design and development teams.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              When products grow, separate teams can create different versions of the same interface. Design files
              become difficult to manage, developers spend time rebuilding components, and updates become harder to
              control. A well-planned design system gives teams a shared set of design rules and reusable resources.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are creating a new system or improving an existing one, we can help you plan its structure,
              develop its components and make it easier for your teams to use.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your design system requirements with Clickmasters. We begin with a paid discovery phase to
              understand your product, existing design assets, users and technical requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white">
              <Link href="/contact" className={heroLinkClass}>
                Contact Clickmasters
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Design System Development Services for Consistent Digital Products</H2>
            <P>
              Our design system development services help businesses create a shared foundation for their digital
              products. This can include visual foundations, design tokens, Figma libraries, reusable components,
              implementation guidance and documentation.
            </P>
            <P>
              A design system is more than a collection of screens or ready-made UI elements. It brings together the
              rules, components and patterns that guide how a product looks and works. Designers and developers can use
              the same agreed foundations instead of creating separate solutions for each feature.
            </P>
            <P>A design system can help your organisation:</P>
            <Bullets items={benefits} />
            <P>
              The right scope depends on your product, existing technology, team structure and future plans. We focus on
              building a system that supports real product work rather than adding unnecessary complexity.
            </P>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Us</H2>
            <P>
              Clickmasters is a UK-focused software development company with 10+ years of experience. We have delivered
              200+ projects, served 50+ clients and worked across 12+ industries.
            </P>
            <P>
              Our work brings together software development, product design and technical delivery. This broader
              understanding helps us consider how design decisions affect the products that businesses build and
              maintain.
            </P>
            <P>
              We approach design systems with attention to both the design experience and the needs of development
              teams. The aim is to give your organisation a practical foundation that can support current products and
              future changes.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Services</H2>
          <P className="max-w-5xl">
            We provide design system services based on your product requirements, existing assets and implementation
            needs. The scope can cover design-only foundations, design and development, or a wider system for multiple
            products.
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
          <H2>Why Choose Us</H2>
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
          <H2>Our Process</H2>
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
            Our published projects demonstrate experience delivering software for different business and technical
            requirements. The examples below are broader software delivery projects, not dedicated design-system
            engagements.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((cs) => (
              <article key={cs.title} className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
                <h3 className="font-heading text-2xl font-bold text-primary">{cs.title}</h3>
                {cs.details.map((d) => (
                  <p key={d.label} className={cardText}>
                    <strong className="font-semibold text-primary">{d.label}</strong> {d.text}
                  </p>
                ))}
                <p className={cardText}>
                  <Link href={cs.href} className={linkClass}>
                    Read the case study
                  </Link>
                  .
                </p>
              </article>
            ))}
          </div>
          <P className="max-w-5xl">
            These projects demonstrate wider software delivery experience. They should not be interpreted as evidence
            that either client commissioned a design-system implementation.
          </P>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Design System Development Packages</H2>
          <P className="max-w-5xl">
            Our design system packages provide different levels of support, depending on your existing design
            resources, product requirements and implementation needs. You can start with an audit, establish
            foundations and components, or choose a complete design system with developer handoff.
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
            Pricing is shared according to your requirements after you contact us. The scope and cost depend on the work
            involved. Discovery remains a paid service.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {designSystemsFaqs.map((f, i) => (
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
