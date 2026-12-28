// components/landing/main-service/DesignUiUxPage.jsx
// Dedicated content for /design-ui-ux (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const DESIGN_UI_UX_META_TITLE = 'UI/UX Design Services UK | ClickMasters';
export const DESIGN_UI_UX_META_DESCRIPTION =
  'ClickMasters provides UI/UX design services in UK, designing clear, consistent interfaces and user experiences for websites, mobile apps and software products.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const designUiUxSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux#webpage',
      '@type': 'WebPage',
      about: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux#service',
      },
      breadcrumb: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux#breadcrumb',
      },
      description:
        'ClickMasters provides UI/UX design services in UK, designing clear, consistent interfaces and user experiences for websites, mobile apps and software products.',
      inLanguage: 'en-GB',
      isPartOf: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website',
      },
      name: 'UI/UX Design Services UK | ClickMasters',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux',
    },
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux#service',
      '@type': 'Service',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      description:
        'ClickMasters provides UI/UX design services for UK businesses, including UI design, UX design, UX research and product discovery, wireframing and prototyping, website and mobile app design, SaaS and software product design, design systems and developer handoff, and usability and accessibility considerations.',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'UI Design Services',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'UX Design Services',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'UX Research and Product Discovery',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Wireframing and Prototyping',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Website and Web Application UI/UX Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile App UI/UX Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'SaaS and Software Product Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Design Systems and Developer Handoff',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Usability and Accessibility Considerations',
            },
          },
        ],
        name: 'UI/UX Design Services',
      },
      name: 'UI/UX Design Services',
      provider: {
        '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization',
      },
      serviceType: 'UI/UX Design Services',
    },
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux#breadcrumb',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
          name: 'Home',
          position: 1,
        },
        {
          '@type': 'ListItem',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux',
          name: 'UI/UX Design Services',
          position: 2,
        },
      ],
    },
    {
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/design-ui-ux#faq',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'UI/UX design services can include user research, information architecture, user journeys, wireframes, visual interface design, interactive prototypes, design systems and developer handoff. The exact deliverables depend on the project scope.',
          },
          name: 'What do UI/UX design services include?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'UX design focuses on the overall experience, including navigation, workflows and how easily users complete tasks. UI design focuses on the visual and interactive elements, such as layouts, typography, buttons, forms and interface components.',
          },
          name: 'What is the difference between UI and UX design?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the product, number of screens, user roles, workflow complexity, research requirements, prototype depth and design-system needs. A quotation can be prepared once the project requirements and expected deliverables are understood.',
          },
          name: 'How much do UI/UX design services cost in the UK?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The timeline depends on the scope, product complexity, number of user journeys and screens, research requirements, feedback rounds and stakeholder availability.',
          },
          name: 'How long does a UI/UX design project take?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'UX work helps establish user needs, information structure and important workflows before detailed visual design begins.',
          },
          name: 'Do I need UX design before UI design?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, the design scope can focus on an existing product. The work may begin by reviewing its navigation, screen layouts, workflows and known usability problems before agreeing which areas need improvement.',
          },
          name: 'Can you redesign an existing website or application?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Design and development are related but separate activities. UI/UX work defines the experience and interface, while developers implement the approved designs.',
          },
          name: 'Do UI/UX design services include development?',
        },
        {
          '@type': 'Question',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The published ClickMasters service covers SaaS and software product design, including dashboards, admin panels, reporting, forms, tables and workflows.',
          },
          name: 'Do you design SaaS platforms and business dashboards?',
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const lightLinkClass =
  'font-semibold text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

const services = [
  {
    title: 'UI Design Services',
    intro:
      'User interface design focuses on the visual and interactive elements people use when accessing a digital product. We organise these elements to make screens clear, consistent and easy to understand.',
    lead: 'Our UI design work can include:',
    items: [
      'Page and screen layouts.',
      'Typography, colours and visual hierarchy.',
      'Buttons, forms, navigation and interface components.',
      'Cards, tables, dashboards and notifications.',
      'Responsive interface layouts.',
      'Hover, active, loading, empty and error states.',
      'Clear visual feedback for user actions.',
    ],
    outro:
      'The aim is to give users a consistent interface that helps them understand available actions and what happens next.',
  },
  {
    title: 'UX Design Services',
    intro:
      'User experience design focuses on how people interact with a website, application or software product. It considers their needs, tasks, navigation and the steps required to complete an action.',
    lead: 'UX design activities can include:',
    items: [
      'Understanding business requirements and user needs.',
      'Reviewing existing user journeys and product workflows.',
      'Organising information and navigation.',
      'Mapping user journeys and task flows.',
      'Structuring screens around important tasks.',
      'Identifying confusing steps and usability issues.',
      'Refining the experience based on feedback.',
    ],
    outro:
      'A clear UX structure helps teams make informed design decisions before detailed interface work begins.',
  },
  {
    title: 'UX Research and Product Discovery',
    intro:
      'Good design starts with understanding the problem. Product discovery helps clarify what the product needs to do, who will use it and which requirements matter most.',
    lead: 'Depending on the project, this work can involve:',
    items: [
      'Reviewing your product idea and business objectives.',
      'Understanding target users and their requirements.',
      'Reviewing an existing website or application.',
      'Examining available customer feedback or product data.',
      'Identifying important user tasks and potential barriers.',
      'Defining priorities for the design work.',
    ],
    outro: 'The findings help establish a practical direction before moving into wireframes and visual design.',
  },
  {
    title: 'Wireframing and Prototyping',
    intro:
      'Wireframes show the structure of a screen before detailed visual styling is added. Prototypes help demonstrate how screens and interactions may work together.',
    lead: 'These deliverables can include:',
    items: [
      'Low-fidelity wireframes.',
      'Screen layouts and content hierarchy.',
      'Navigation and user-flow diagrams.',
      'Interactive prototypes.',
      'Screen transitions and interaction examples.',
      'Design revisions based on stakeholder feedback.',
    ],
    outro:
      'Wireframes help clarify structure early, while prototypes make it easier to review important journeys before development.',
  },
  {
    title: 'Website and Web Application UI/UX Design',
    href: '/web-development/web-application-development',
    intro:
      'A website or web application needs a clear structure across its pages and user journeys. We consider how visitors find information, move between sections and complete actions.',
    lead: 'Design activities can include:',
    items: [
      'Website layouts and navigation.',
      'Landing pages and content structure.',
      'Business and customer portals.',
      'Web application screens.',
      'Forms and conversion journeys.',
      'Responsive layouts for different screen sizes.',
      'Interface consistency across pages.',
    ],
    outro:
      "The result is a design direction that considers both the visitor's experience and the website's purpose.",
  },
  {
    title: 'Mobile App UI/UX Design',
    href: '/mobile-development/mobile-app-development',
    intro:
      'Mobile interfaces need to work within smaller screens and support touch-based interaction. Their navigation, content and controls should be designed around the way people use mobile devices.',
    lead: 'Depending on your requirements, mobile app design can include:',
    items: [
      'App navigation and screen layouts.',
      'Registration and onboarding journeys.',
      'User profiles and settings.',
      'Forms, search and dashboards.',
      'Touch interactions and interface states.',
      'Responsive design considerations.',
      'Prototype flows for important app features.',
    ],
    outro:
      'Mobile experiences should be considered separately from desktop layouts rather than simply shrinking a larger interface.',
  },
  {
    title: 'SaaS and Software Product Design',
    href: '/software-development/saas-product-development',
    intro:
      'Software products often include dashboards, settings, reporting, permissions and multi-step workflows. Their interfaces need to make complex functionality understandable without removing features users rely on.',
    lead: 'Our product design scope can cover:',
    items: [
      'SaaS dashboards and account areas.',
      'Admin panels and reporting interfaces.',
      'Customer and user portals.',
      'Forms, tables, filters and search.',
      'Onboarding and account management.',
      'Role-based screens and workflows.',
      'Consistent interface components.',
    ],
    outro:
      'The design should support the tasks users need to complete, whether they are customers, administrators or internal teams.',
  },
  {
    title: 'Design Systems and Developer Handoff',
    intro:
      'A design system helps maintain consistency across a growing digital product. It brings together reusable interface elements and the rules that guide their use.',
    lead: 'Depending on the project scope, this can include:',
    items: [
      'Typography and spacing rules.',
      'Colours and design tokens.',
      'Buttons, forms and reusable components.',
      'Navigation and interface patterns.',
      'Component states and usage guidance.',
      'Design specifications and supporting notes.',
      'Handoff information for development teams.',
    ],
    outro:
      'A structured handoff helps developers understand the approved layouts, components, interactions and responsive behaviour.',
  },
  {
    title: 'Usability and Accessibility Considerations',
    intro:
      'A design should help people understand information, use controls and recover from mistakes. Accessibility and usability considerations can therefore influence decisions throughout the design process.',
    lead: 'Relevant considerations include:',
    items: [
      'Readable typography and clear content hierarchy.',
      'Colour contrast and visible focus states.',
      'Keyboard-friendly interaction requirements.',
      'Clear form labels and error messages.',
      'Consistent navigation and interaction patterns.',
      'Understandable feedback and confirmation messages.',
    ],
    outro:
      'Accessibility requirements depend on the product and its intended users. Where applicable, designs can be considered against WCAG 2.2 guidance. The final product still needs appropriate implementation and accessibility testing.',
  },
];

const reasons = [
  {
    title: 'Design with Software Implementation in Mind',
    text: 'Our software development background helps us consider how interface designs relate to functionality, application requirements and technical implementation. This can support clearer communication between design and development.',
  },
  {
    title: 'Understand the Business Behind the Product',
    text: 'A digital product needs to support more than its visual appearance. We consider the business requirements, important workflows and user tasks that the design needs to address.',
  },
  {
    title: 'Plan the Work Around Your Requirements',
    text: 'A small website redesign and a complex SaaS platform do not need the same design scope. We discuss the product, priorities and expected deliverables before defining the work.',
  },
  {
    title: 'Keep Design Decisions Clear',
    text: 'Wireframes, prototypes and interface specifications can help stakeholders review the proposed experience before development begins. This gives teams a clearer basis for discussing changes and priorities.',
  },
  {
    title: 'Consider Usability and Accessibility',
    text: 'Clear navigation, consistent components, readable content and helpful feedback all contribute to a more usable interface. Accessibility considerations should be part of design decisions rather than an afterthought.',
  },
  {
    title: 'Connect Design with Wider Development Needs',
    text: (
      <>
        If your project also requires engineering, ClickMasters can discuss the related{' '}
        <Link href="/software-development/custom-software-development" className={linkClass}>
          software development services
        </Link>
        , including the development work needed to implement an approved design.
      </>
    ),
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We discuss your business objectives, product idea, intended users, existing challenges and project requirements. This helps define the design scope and priorities.',
  },
  {
    title: '2. User and Product Research',
    text: 'Where required, we review available user feedback, product information and existing workflows to understand the experience that needs to be designed or improved.',
  },
  {
    title: '3. UX Strategy and Information Architecture',
    text: "We organise the product's content and functionality into a clear structure. This can include navigation planning, information architecture and important user journeys.",
  },
  {
    title: '4. User Flows and Wireframes',
    text: 'We map important tasks and create wireframes to show how screens, content and actions fit together. You can review the proposed structure before detailed UI design.',
  },
  {
    title: '5. Visual UI Design',
    text: 'We develop the approved structure into interface designs, considering typography, colours, spacing, components, hierarchy and responsive layouts.',
  },
  {
    title: '6. Prototyping and Review',
    text: 'Where the project requires it, we create interactive prototypes to demonstrate important interactions. Feedback is reviewed, and relevant design refinements are agreed.',
  },
  {
    title: '7. Design Preparation and Handoff',
    text: 'We prepare the agreed design files, specifications and supporting information for implementation. If ClickMasters is also handling development, the design can inform the next engineering stage.',
  },
];

const caseStudyRows = [
  {
    label: 'Challenge:',
    text: 'A UK metropolitan local authority processing 42,000 Housing Benefit claims per year needed to modernise its legacy Civica system with a GDS-compliant digital service.',
  },
  {
    label: 'Solution:',
    text: 'The service was designed around GDS service design principles using the GOV.UK Design System. The application was split into 28 one-thing-per-page screens, so applicants answer one question at a time. The interface meets WCAG 2.1 AA accessibility standards.',
  },
  {
    label: 'Deliverables:',
    text: '28 one-thing-per-page application screens; GDS-compliant service design; accessible interface (WCAG 2.1 AA).',
  },
  {
    label: 'Technology:',
    text: 'Next.js 14, Node.js/Fastify, PostgreSQL, GOV.UK One Login, GOV.UK Pay, GOV.UK Notify, Housing Benefit API, HMRC PAYE API, VOA LHA Rate API.',
  },
  {
    label: 'Outcome:',
    text: 'Digital completion is 72.4% vs 38% for the legacy service. Processing time: 28.4 days to 11.2 days.',
  },
];

const faqs = [
  {
    question: '1. What do UI/UX design services include?',
    answer:
      'UI/UX design services can include user research, information architecture, user journeys, wireframes, visual interface design, interactive prototypes, design systems and developer handoff. The exact deliverables depend on the project scope.',
  },
  {
    question: '2. What is the difference between UI and UX design?',
    answer:
      'UX design focuses on the overall experience, including navigation, workflows and how easily users complete tasks. UI design focuses on the visual and interactive elements, such as layouts, typography, buttons, forms and interface components. Both work together to create a usable digital product.',
  },
  {
    question: '3. How much do UI/UX design services cost in the UK?',
    answer:
      'The cost depends on the product, number of screens, user roles, workflow complexity, research requirements, prototype depth and design-system needs. A quotation can be prepared once the project requirements and expected deliverables are understood.',
  },
  {
    question: '4. How long does a UI/UX design project take?',
    answer:
      'The timeline depends on the scope, product complexity, number of user journeys and screens, research requirements, feedback rounds and stakeholder availability. A focused redesign will usually require a different plan from a new multi-role software platform.',
  },
  {
    question: '5. Do I need UX design before UI design?',
    answer:
      'UX work helps establish user needs, information structure and important workflows before detailed visual design begins. Starting with this structure can help teams identify problems before investing time in polished screens.',
  },
  {
    question: '6. Can you redesign an existing website or application?',
    answer:
      'Yes, the design scope can focus on an existing product. The work may begin by reviewing its navigation, screen layouts, workflows and known usability problems before agreeing which areas need improvement.',
  },
  {
    question: '7. Do UI/UX design services include development?',
    answer:
      'Design and development are related but separate activities. UI/UX work defines the experience and interface, while developers implement the approved designs. ClickMasters can also discuss the software development requirements for your project.',
  },
  {
    question: '8. Do you design SaaS platforms and business dashboards?',
    answer:
      "The published ClickMasters service covers SaaS and software product design, including dashboards, admin panels, reporting, forms, tables and workflows. The exact scope depends on your product's functionality and user requirements.",
  },
];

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

export default function DesignUiUxPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(designUiUxSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">UI/UX Design Services</span>
          </nav>
        </div>
      </div>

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
              UI/UX Design Services UK
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              We design digital experiences around your users, business goals and product requirements, helping people
              navigate information, understand features and complete important tasks.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are planning a new digital product, developing an MVP or improving an existing platform, our
              approach connects user experience with clear, consistent interface design. From user journeys and
              wireframes to interactive prototypes and developer-ready designs, we help turn product requirements into
              practical design solutions.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Planning a new project or improving an existing product?{' '}
              <Link href="/contact" className={lightLinkClass}>
                Contact ClickMasters
              </Link>{' '}
              to discuss your UI/UX design requirements.
            </p>
          </div>
        </div>
      </section>

      {/* About ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About ClickMasters</H2>
            <P>
              ClickMasters is a London-based software development company providing digital solutions for businesses
              across the UK. With 10+ years of company experience, 200+ projects delivered, 50+ clients served and
              experience across 12+ industries, we understand the importance of building software around real business
              requirements.
            </P>
            <P>
              Our software development background helps us consider how design decisions relate to functionality, user
              workflows and implementation. We look beyond individual screens to understand how people will use a
              website, application or software product as a whole.
            </P>
            <P>
              Whether you are a startup planning a new product or an established business improving an existing
              system, we can discuss your requirements and the design work needed to support your goals.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our UI/UX Design Services</H2>
            <P>
              We provide UI and UX design capabilities for websites, mobile applications and software products. The
              scope depends on your project, existing product and the experience you want to create.
            </P>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">
                  {s.href ? (
                    <Link href={s.href} className={linkClass}>
                      {s.title}
                    </Link>
                  ) : (
                    s.title
                  )}
                </h3>
                <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{s.intro}</p>
                <p className="mt-4 font-body text-base md:text-lg leading-7 font-semibold text-primary">{s.lead}</p>
                <Bullets items={s.items} />
                <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{s.outro}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Links to the child service pages */}
      <ServiceHubLinks parentPath="/design-ui-ux" />

      {/* Why Choose ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters?</H2>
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
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our UI/UX Design Process</H2>
          <P className="max-w-4xl">
            The exact process depends on your project, but a typical engagement can follow these stages:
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

      {/* Case study */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>UI/UX Design Case Studies</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">
              GovTech Housing Benefits Digital Service — UK Local Authority
            </h3>
            {caseStudyRows.map((row) => (
              <p key={row.label} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                <strong className="text-primary">{row.label}</strong> {row.text}
              </p>
            ))}
            <p className="mt-6 font-body text-base md:text-lg leading-7 text-slate-600">
              Read the case study:{' '}
              <Link href="/case-studies/govtech-housing-benefits-digital-service" className={`${linkClass} font-semibold`}>
                GovTech Housing Benefits Digital Service
              </Link>
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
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
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">{f.question}</h3>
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
        <div className={`${WIDE} relative text-center`}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Ready to Discuss Your UI/UX Design Project?
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Tell us about your project and what you want to design.{' '}
            <Link href="/contact" className={lightLinkClass}>
              Contact ClickMasters
            </Link>{' '}
            to discuss your requirements and the next steps.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Phone:</strong> +44 7988 576086
            </p>
            <p>
              <strong className="text-white">Email:</strong> sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
