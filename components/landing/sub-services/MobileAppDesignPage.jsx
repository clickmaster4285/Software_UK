// components/landing/sub-services/MobileAppDesignPage.jsx
// Dedicated content for /design-ui-ux/mobile-app-design
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the internal URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const MOBILE_APP_DESIGN_SLUG = 'mobile-app-design';
export const MOBILE_APP_DESIGN_META_TITLE = 'Mobile App Design Services UK | Clickmasters';
export const MOBILE_APP_DESIGN_META_DESCRIPTION =
  'Clickmasters provides mobile app design services for UK businesses, creating user-focused iOS and Android app experiences through UX research, wireframes, prototypes and UI design.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number. `answerNode` is the visible
// version where the brief applies a link; `answer` is the same wording as text.
export const mobileAppDesignFaqs = [
  {
    number: '1.',
    question: 'What do mobile app design services include?',
    answer:
      'They can include UX planning, user journeys, information architecture, wireframes, interactive prototypes, UI design, reusable components and developer handoff. The exact deliverables depend on your application and agreed project scope.',
  },
  {
    number: '2.',
    question: 'How much do mobile app design services cost in the UK?',
    answer:
      'The cost depends on the number of screens, user journeys, platforms, complexity, research needs, prototype requirements and design-system scope. We begin with a paid discovery phase to understand your requirements. If you proceed with the associated mobile app development project, the discovery fee is adjusted against the project cost. Contact us for a free quote based on your requirements.',
  },
  {
    number: '3.',
    question: 'How long does it take to design a mobile app?',
    answer:
      'There is no single timeline for every application. A focused MVP has different requirements from a large product with several user roles and complex workflows. The expected schedule is agreed after the scope is understood.',
  },
  {
    number: '4.',
    question: 'Can you design an app for both iOS and Android?',
    answer:
      'Yes. The design can support both platforms, with shared branding and product journeys alongside platform-specific layouts and interactions where needed.',
  },
  {
    number: '5.',
    question: 'Can you design an app if I only have an idea?',
    answer:
      'Yes. We can discuss your idea, intended users, business goals and key features before defining the design scope. We begin with a paid discovery phase to understand your requirements. If you proceed with the associated mobile app development project, the discovery fee is adjusted against the project cost. Contact us for a free quote based on your requirements.',
  },
  {
    number: '6.',
    question: 'Can you redesign an existing mobile application?',
    answer:
      'Yes. The scope can include reviewing current screens, navigation and user journeys, identifying usability issues and preparing improved designs. The work depends on the condition and requirements of your existing app.',
  },
  {
    number: '7.',
    question: 'Can my developers use the designs you provide?',
    answer:
      'The agreed handoff can include Figma files, prototypes, reusable components, design specifications and assets. These materials help your development team understand the intended screens and interactions.',
  },
  {
    number: '8.',
    question: 'Do you provide mobile app development as well as design?',
    answer:
      'Clickmasters provides software and mobile app development services in addition to design. If you need implementation, we can discuss how the approved designs connect with the development requirements. For design-only projects, the handoff can be prepared for your own development team.',
    answerNode: (
      <>
        Clickmasters provides software and{' '}
        <Link href="/mobile-development/mobile-app-development" className={linkClass}>
          mobile app development services
        </Link>{' '}
        in addition to design. If you need implementation, we can discuss how the approved designs connect with the
        development requirements. For design-only projects, the handoff can be prepared for your own development team.
      </>
    ),
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const mobileAppDesignFaqSchemaItems = mobileAppDesignFaqs.map((f) => ({
  question: f.question,
  answer: f.answer,
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Entries may be React nodes where the brief applies a link.
const services = [
  {
    title: 'Mobile App UX Design',
    intro: [
      'Mobile app UX design focuses on how people use an application and complete its tasks. We organise features and user journeys so the experience is clear, logical and easy to follow.',
    ],
    lead: 'Depending on the project, UX activities can include:',
    items: [
      'Reviewing your app idea, business goals and user requirements.',
      'Mapping user journeys and important tasks.',
      'Creating user flows for key features.',
      'Planning information architecture and navigation.',
      'Identifying unnecessary steps or confusing interactions.',
      'Considering onboarding, forms, search and account journeys.',
      'Reviewing error handling and other important interaction states.',
    ],
    outro: [
      'This work helps identify experience issues before they become more expensive to change during development.',
    ],
  },
  {
    title: 'Mobile App UI Design',
    intro: [
      'Mobile app UI design defines how users see and interact with the application. It turns the agreed experience into clear screens and consistent interface components.',
    ],
    lead: 'Our design scope can include:',
    items: [
      'Screen layouts and visual hierarchy.',
      'Typography, colours and icon styles.',
      'Buttons, forms, cards, tabs and navigation elements.',
      'Input, loading, empty, success and error states.',
      'Light and dark interface variations where required.',
      'Consistent components across the application.',
      'High-fidelity screen designs for the agreed platforms.',
    ],
    outro: [
      'The aim is to make each screen understandable and visually consistent while supporting the tasks users need to complete.',
    ],
  },
  {
    title: 'iOS and Android App Design',
    intro: [
      'An application should reflect the conventions of the platforms on which people use it. We consider relevant Apple Human Interface Guidelines and Android design guidance when planning platform-specific experiences.',
    ],
    lead: 'For iOS and Android projects, design considerations may include:',
    items: [
      'Navigation patterns and familiar system controls.',
      'Screen layouts, safe areas and device sizes.',
      'Typography and accessible text settings.',
      'Touch interactions and interface feedback.',
      'Platform-specific icons and components.',
      'Dark and light modes where required.',
      'Phone and tablet layouts when included in the project scope.',
    ],
    outro: [
      'The goal is to maintain a consistent product identity while respecting the expectations of each platform.',
    ],
  },
  {
    title: 'Cross-Platform App Design',
    intro: [
      'If your application is planned for both iOS and Android, its design needs to work across platforms without creating an inconsistent experience.',
      'We consider which elements can remain consistent and which need platform-specific treatment. This can support products planned for technologies such as Flutter or React Native, while leaving the final technical implementation to the development team.',
    ],
    lead: 'The design scope may include:',
    items: [
      'Shared user journeys and feature structures.',
      'Platform-aware screen layouts.',
      'Consistent branding and product components.',
      'Platform-specific navigation and interaction details.',
      'Design variations for supported device sizes.',
      'Documented design decisions for implementation.',
    ],
  },
  {
    title: 'Mobile App Wireframing and Prototyping',
    intro: [
      'We create wireframes to plan screen layouts and interactive prototypes to help stakeholders review key app journeys before development.',
      <>
        For more detail, see our{' '}
        <Link href="/design-ui-ux/wireframing-prototyping" className={linkClass}>
          wireframing and prototyping services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Mobile App Redesign and UX Improvements',
    intro: [
      'An existing app may have useful functionality but still be difficult to navigate or understand. A redesign can help address these issues without assuming that every feature needs to be rebuilt.',
    ],
    lead: 'Our design review and improvement scope can include:',
    items: [
      'Reviewing existing screens and navigation.',
      'Identifying confusing or inconsistent interactions.',
      'Examining important user journeys.',
      'Reviewing forms, onboarding and task completion.',
      'Identifying visual and usability issues.',
      'Recommending design improvements.',
      'Preparing revised screens and prototypes.',
    ],
    outro: ['The work is based on the condition of the existing app and the improvements agreed for the project.'],
  },
  {
    title: 'Mobile App Design Systems and Developer Handoff',
    intro: [
      'We can prepare reusable interface components and supporting design information to help maintain consistency and communicate the approved designs to developers.',
      <>
        For more detail, see our{' '}
        <Link href="/design-ui-ux/design-systems" className={linkClass}>
          design system development services
        </Link>
      </>,
    ],
    lead: 'Depending on the agreed scope, developer handoff can include:',
    items: [
      'Figma design files and interactive prototypes.',
      'Design annotations and interaction specifications.',
      'Exported assets and supporting documentation.',
      'Handoff information for the development team.',
    ],
    outro: [
      'The handoff is intended to reduce uncertainty about screen layouts, component behaviour and design requirements during implementation.',
    ],
  },
];

const reasons = [
  {
    title: 'Experience Across Digital Products',
    text: "Our experience spans 200+ projects, 50+ clients, 10+ years and 12+ industries. This wider software delivery background helps us consider how an app's design relates to its features, users and intended use.",
  },
  {
    title: 'Design Connected to Business Requirements',
    text: 'We consider what the application needs to achieve, who will use it and which tasks matter most. This keeps design decisions connected to practical requirements rather than visual appearance alone.',
  },
  {
    title: 'Clear Project Scope and Deliverables',
    text: 'You should understand what is included in your design engagement. We agree on the relevant screens, user journeys, platforms, prototype requirements and handoff materials before work progresses.',
  },
  {
    title: 'Consideration for Real-World Use',
    text: 'Mobile experiences need to account for more than ideal conditions. We consider navigation, input, feedback, loading, errors and interrupted journeys where they are relevant to the application.',
  },
  {
    title: 'Design That Can Move into Development',
    text: 'Our software development capabilities allow us to discuss how approved designs can connect with implementation. You can also discuss design deliverables intended for your own internal or external development team.',
  },
  {
    title: 'Clear Communication and Project Reviews',
    text: 'Design decisions need feedback from the people responsible for the product. We keep the agreed scope, review points and required decisions clear so stakeholders can assess the work as it develops.',
  },
];

const processSteps = [
  {
    title: '1. Paid Discovery and Requirements',
    text: 'We begin with a paid discovery phase to discuss your application idea, business objectives, intended users, key features and platform requirements. If you proceed with the associated mobile app development project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. User Experience Planning',
    text: 'We organise the important features, user journeys, navigation and task flows. This helps establish how people will move through the application before detailed screens are designed.',
  },
  {
    title: '3. Wireframes and Prototypes',
    text: 'We prepare screen structures and, where included in the scope, clickable prototypes. You can review important journeys and provide feedback before the visual design is finalised.',
  },
  {
    title: '4. User Interface Design',
    text: 'We develop the agreed screen designs, visual components and platform variations. Relevant interface states and device layouts are considered within the project scope.',
  },
  {
    title: '5. Review and Refinement',
    text: 'We present the designs for review, discuss feedback and make the agreed refinements. Usability testing or additional validation can be included where required and agreed.',
  },
  {
    title: '6. Final Design and Handoff',
    text: 'We prepare the agreed design files, components, assets and supporting specifications. These give the development team a clearer reference for implementing the approved experience.',
  },
];

const packages = [
  {
    title: 'Mobile App UX Audit and Discovery',
    description:
      'For businesses that need to assess an existing app or clarify an idea before committing to detailed design.',
    items: [
      'A review of your existing app or proposed application idea.',
      'Findings from the review of user journeys.',
      'Identified usability issues and areas for improvement.',
      'Prioritised recommendations based on the findings.',
      'Recommended next steps for the project.',
    ],
  },
  {
    title: 'Mobile App UI/UX Design',
    description:
      'For businesses that need the user experience and interface designed for an iOS or Android application.',
    items: [
      'User flows for the agreed app features.',
      'Wireframes for the required screens.',
      'Agreed app screen designs for iOS and Android.',
      'Design reviews and refinement.',
      'The agreed design files and other project deliverables.',
    ],
  },
  {
    title: 'Complete App Design and Developer Handoff',
    description:
      'For businesses that need support from initial discovery through to a structured design handoff for implementation.',
    items: [
      'Research findings from the discovery phase.',
      'User flows and wireframes.',
      'App screen designs and clickable prototypes.',
      'Design system components.',
      'Design documentation and specifications.',
      'Developer handoff materials and agreed assets.',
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

export default function MobileAppDesignPage() {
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
              Mobile App Design Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              An effective mobile app needs more than attractive screens. People should be able to understand its
              features, move through tasks easily and complete actions without unnecessary steps.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides mobile app design services for UK businesses planning a new application, developing
              an MVP or improving an existing product. We bring user experience (UX), user interface (UI), user
              journeys, wireframes and interactive prototypes together to create clear, practical app experiences.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need designs for iOS, Android or both platforms, we help turn your requirements into an
              organised design that your stakeholders can review and your development team can use.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a mobile application?{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact our team
              </Link>{' '}
              to discuss your requirements.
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
              Clickmasters is a UK-focused software development company with more than 10 years of experience
              delivering digital products and software solutions. We have delivered 200+ projects, served 50+ clients
              and worked across 12+ industries.
            </P>
            <P>
              Our approach connects product requirements with the experience people will use. We consider the purpose
              of the application, its intended users, important tasks and technical requirements before shaping the
              interface.
            </P>
            <P>
              You can engage us for mobile app design or discuss how the design could connect with a wider software
              development project. This helps keep the intended user experience in view as the product moves towards
              implementation.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Mobile App Design Services</H2>
          <P className="max-w-5xl">
            Our mobile app design services cover the planning, structure and visual design of an application. The exact
            scope depends on your product, users, platforms and project requirements.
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Mobile App Design Process</H2>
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
            Our published projects demonstrate experience delivering digital products and software for different
            business needs. They are not presented as standalone mobile app design engagements unless the design
            contribution is specifically documented.
          </P>
          <div className="mt-10 max-w-5xl">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">Mobile Healthcare Product Delivery</h3>
              <p className={cardText}>
                Clickmasters&apos; MedTech AI Wound Assessment project involved a mobile healthcare solution designed for
                a community care context.
              </p>
              <p className={cardText}>The published project information identifies:</p>
              <Bullets
                items={[
                  'A product serving a context involving 84,000 patients.',
                  'React Native for mobile application development.',
                  'FastAPI for backend services.',
                  'MobileNetV3 for image-based AI functionality.',
                  'FHIR R4 for healthcare data interoperability.',
                ]}
              />
              <p className={cardText}>
                This example demonstrates relevant mobile product and engineering experience. It should not be
                interpreted as a claim that the published results document a separate mobile app design engagement.
              </p>
              <p className={cardText}>
                <Link href="/case-studies/medtech-ai-wound-assessment-community" className={linkClass}>
                  Read the project details
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Mobile App Design Packages</H2>
          <P className="max-w-5xl">
            Our packages provide different levels of support depending on whether you need an initial review, complete
            app interface designs or a more comprehensive design-to-development handoff. The final scope and quotation
            are based on your requirements. Discovery remains a paid service.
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
            <strong className="font-semibold text-primary">Pricing:</strong> We share a quotation based on your
            application, requirements and selected scope after you contact us. The discovery phase is paid. If you
            proceed with the associated mobile app development project, the discovery fee is adjusted against the
            project cost.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {mobileAppDesignFaqs.map((f, i) => (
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
                  <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                    {f.answerNode || f.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
