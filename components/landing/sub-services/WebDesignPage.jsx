// components/landing/sub-services/WebDesignPage.jsx
// Dedicated content for /design-ui-ux/web-design
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the internal URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const WEB_DESIGN_SLUG = 'web-design';
export const WEB_DESIGN_META_TITLE = 'Web Design Services UK | Website Design Company | Clickmasters';
export const WEB_DESIGN_META_DESCRIPTION =
  'Clickmasters provides web design services for UK businesses, creating clear, responsive and user-friendly websites designed around your brand, audience and goals.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
export const webDesignFaqs = [
  {
    number: '1.',
    question: 'What do web design services include?',
    answer:
      "Web design services can include website planning, page layouts, visual design, responsive layouts, navigation, wireframes, prototypes and design systems. The exact scope depends on the website's purpose and requirements. Development, content production and ongoing support should be confirmed separately in the project scope.",
  },
  {
    number: '2.',
    question: 'How much do professional web design services cost in the UK?',
    answer:
      'The cost depends on the number of pages, design complexity, required features, content needs and whether development is included. A simple business website has different requirements from a large corporate or ecommerce website. Clickmasters discusses the requirements during paid discovery before confirming the project scope and cost.',
  },
  {
    number: '3.',
    question: 'How long does it take to design a website?',
    answer:
      'The timeline depends on the number of pages, the complexity of the design, the feedback and approval stages, and the amount of content required. A smaller website will usually involve less design work than a complex platform. A realistic timeline can be discussed once the requirements are understood.',
  },
  {
    number: '4.',
    question: 'Why is responsive web design important?',
    answer:
      'Responsive web design helps a website adapt to different screen sizes and devices. It makes content easier to read, navigation easier to use and important actions more accessible to visitors using mobile phones, tablets and desktops.',
  },
  {
    number: '5.',
    question: 'Can web design improve SEO?',
    answer:
      'Good web design can support SEO by making information easier to navigate and understand. Clear page layouts, mobile usability, readable content and sensible internal navigation can contribute to a better website experience. However, design alone does not guarantee rankings. Technical SEO, content quality, indexing and other search factors also matter.',
  },
  {
    number: '6.',
    question: 'Can you redesign an existing website without losing its Google rankings?',
    answer:
      'A redesign can be planned to reduce the risk of avoidable search visibility losses. This involves reviewing existing URLs, important pages, content, internal links and redirects before changes are made. Rankings cannot be guaranteed, but careful planning and monitoring can help protect existing SEO value.',
  },
  {
    number: '7.',
    question: 'Can you design a website around our existing brand and business requirements?',
    answer:
      'Yes. Website designs can take account of your existing brand identity, audience, content, business goals and required features. The design direction is discussed during discovery so that the proposed layouts reflect your organisation rather than relying on a generic template.',
  },
  {
    number: '8.',
    question: 'Do you provide website development and support after the design is complete?',
    answer:
      "Clickmasters provides website development as a separate but related service. Where design and development are both included in the agreed project, the work can progress from approved designs into implementation, testing and launch. Ongoing support can also be discussed and agreed according to the project's needs.",
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const webDesignFaqSchemaItems = webDesignFaqs.map((f) => ({
  question: f.question,
  answer: f.answer,
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Entries may be React nodes where the brief applies a link.
const services = [
  {
    title: '1. Custom Website Design',
    intro: [
      'A business website should reflect your organisation, not look like a generic template used by every competitor. We design website layouts around your brand, content, audience and business objectives.',
    ],
    lead: 'This can include:',
    items: [
      'Custom page layouts that reflect your brand identity.',
      'Homepage and service page design.',
      'Clear navigation and content presentation.',
      'Consistent colours, typography and visual elements.',
      'Calls to action that help visitors understand what to do next.',
      'Design concepts suited to your business and target audience.',
    ],
    outro: [
      'The result is a website design planned around your requirements rather than a one-size-fits-all layout.',
    ],
  },
  {
    title: '2. Responsive and Mobile-Friendly Web Design',
    intro: [
      'Visitors may access your website from smartphones, tablets, laptops and desktop computers. A responsive design helps keep the experience clear and usable across different screen sizes.',
    ],
    lead: 'Our responsive website design work considers:',
    items: [
      'Layouts that adapt to different screen sizes.',
      'Readable text and well-spaced content.',
      'Navigation that works on smaller screens.',
      'Buttons and forms that are easy to use.',
      'Images and other visual elements that fit the available space.',
      'Consistent presentation across supported devices and browsers.',
    ],
    outro: [
      'This helps customers browse your website without struggling with content that is too small, crowded or difficult to navigate.',
    ],
  },
  {
    title: '3. UI/UX Web Design',
    intro: [
      "Good website design needs to make information easy to find and actions easy to complete. We consider the visual interface and the visitor's journey when planning website experiences.",
      <>
        Our work can include user journeys, page layouts, interface design and usability considerations. Find out more
        about our{' '}
        <Link href="/design-ui-ux/software-ui-ux-design" className={linkClass}>
          UI/UX design services
        </Link>
      </>,
    ],
  },
  {
    title: '4. Website Redesign Services',
    intro: [
      'An existing website may no longer reflect your business, support your customers or make important information easy to find. A redesign gives you an opportunity to address these issues without changing things simply for the sake of appearance.',
    ],
    lead: 'A website redesign may involve:',
    items: [
      'Reviewing the existing website and its user journeys.',
      'Identifying confusing layouts and navigation problems.',
      'Updating the visual style and page layouts.',
      'Improving mobile usability and content presentation.',
      'Reviewing calls to action and important conversion paths.',
      'Considering existing URLs and search visibility before changes are made.',
    ],
    outro: [
      'Where a redesign involves URL changes or content migration, the work should include a suitable SEO migration plan. This can help reduce avoidable disruption to existing search visibility.',
    ],
  },
  {
    title: '5. Website Wireframing and Prototyping',
    intro: [
      'Wireframes and prototypes help plan website layouts and show how visitors may move through important pages before development begins. They provide a way to review and refine ideas before implementation.',
      <>
        Explore our{' '}
        <Link href="/design-ui-ux/wireframing-prototyping" className={linkClass}>
          wireframing and prototyping services
        </Link>{' '}
        for more information.
      </>,
    ],
  },
  {
    title: '6. Website Design Systems',
    intro: [
      'A design system provides reusable visual and interface guidelines to help keep website pages consistent. It can include typography, colours, buttons, forms, navigation patterns and reusable components.',
      <>
        Learn more about our{' '}
        <Link href="/design-ui-ux/design-systems" className={linkClass}>
          design system development services
        </Link>
      </>,
    ],
  },
  {
    title: '7. Ecommerce Website Design',
    intro: [
      'An online store needs clear product pages, simple navigation and a straightforward shopping journey. We can design layouts for product categories, product details, shopping carts and checkout experiences, with responsive presentation across devices.',
      <>
        The design approach depends on your products, catalogue, customer journey and chosen ecommerce platform. You can
        also explore our{' '}
        <Link href="/web-development" className={linkClass}>
          web development services
        </Link>
        .
      </>,
    ],
  },
];

const reasons = [
  {
    title: 'Design Connected to Business Goals',
    text: 'We consider what your website needs to achieve, who will use it and what information visitors need. This keeps design decisions connected to practical business requirements.',
  },
  {
    title: 'Design and Engineering Understanding',
    text: 'Our software development background helps us consider how website designs will translate into working digital experiences. It also supports communication between design and development activities.',
  },
  {
    title: 'User-Focused Decisions',
    text: 'We consider navigation, content structure, readability and user journeys instead of focusing only on visual appearance. The aim is to make the website easier for visitors to understand and use.',
  },
  {
    title: 'A Clear and Collaborative Process',
    text: 'You can review design work and provide feedback during the agreed project stages. This gives stakeholders an opportunity to discuss layouts, identify changes and agree on the direction before implementation.',
  },
  {
    title: 'Designs That Can Support Future Growth',
    text: 'We consider consistency, reusable components and the needs of future pages when planning a website. This can make later updates easier to manage.',
  },
  {
    title: 'Clear Project Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We begin with a paid discovery phase to understand your business, audience, website goals and requirements. We discuss the pages, features, content and design expectations that may affect the project scope. If you proceed with the associated development project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Research and Planning',
    text: 'We review the information gathered and consider the intended user journeys, content needs and design priorities. Where appropriate, this includes reviewing existing website issues and relevant competitor experiences.',
  },
  {
    title: '3. Wireframes and Page Layouts',
    text: 'We plan the structure of important pages and show how content, navigation and key actions will be arranged. This creates a foundation for reviewing the proposed experience.',
  },
  {
    title: '4. Visual Design and Prototyping',
    text: 'We develop the visual direction, interface elements and relevant page designs. Prototypes can be used where needed to demonstrate how important parts of the website will work.',
  },
  {
    title: '5. Review and Refinement',
    text: 'You review the proposed designs and share feedback. We discuss requested changes and refine the agreed designs within the project scope.',
  },
  {
    title: '6. Development Handover and Support',
    text: 'Once designs are approved, they can move into the development stage. Where Clickmasters is also responsible for implementation, the team works from the agreed designs, tests the resulting website and prepares it for launch. Further support can be discussed according to your requirements.',
  },
];

const packages = [
  {
    title: 'Website Design Audit and Discovery',
    description:
      'For businesses that need to review an existing website or clarify the direction of a new website before proceeding.',
    items: [
      'A review of your existing website or initial website idea.',
      'Findings on user journeys and navigation.',
      'Identified design and usability issues.',
      'Prioritised opportunities for improvement.',
      'Recommended next steps based on the review.',
    ],
  },
  {
    title: 'Web Design',
    description: 'For businesses that need agreed website page layouts and responsive screen designs.',
    items: [
      'Page layouts for the agreed website pages.',
      'Website screen designs based on the agreed requirements.',
      'Responsive designs for mobile and desktop.',
      'Design reviews and refinement.',
      'The agreed website design deliverables.',
    ],
  },
  {
    title: 'Complete Web Design and Handoff',
    description:
      'For projects that need a complete design process, from initial research and planning through to developer handoff.',
    items: [
      'Research findings and design recommendations.',
      'Website wireframes and page layouts.',
      'Website screen designs and clickable prototypes.',
      'Reusable design system components.',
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

function Labelled({ label, children }) {
  return (
    <p className={cardText}>
      <strong className="font-semibold text-primary">{label}</strong> {children}
    </p>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function WebDesignPage() {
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
              Web Design Services That Help Your Business Grow Online
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Your website is often one of the first places potential customers go to learn about your business. If it
              looks outdated, is difficult to use or fails to explain what you offer, visitors may leave before
              contacting you.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides professional web design services for UK businesses that need clear, attractive and
              user-friendly websites. We bring together visual design, user experience and technical understanding to
              create website experiences that reflect your brand and make it easier for customers to take action.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a new business website or want to improve an existing one, we can help plan and design a
              website around your goals, audience and requirements.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a new website or considering a redesign?{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact our team
              </Link>{' '}
              to discuss your requirements and the right approach for your project.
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
              Clickmasters is a UK software development company with 10+ years of experience, 200+ projects delivered,
              50+ clients served and experience across 12+ industries.
            </P>
            <P>
              Our work combines design thinking with software engineering. This helps us consider more than how a
              website looks. We also consider how visitors move through its pages, how information is presented and how
              the design can support the website&apos;s intended purpose.
            </P>
            <P>
              We work with startups, small and medium-sized businesses and established organisations. Each project
              starts by understanding the business, its audience and what the website needs to achieve.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Web Design Services</H2>
          <P className="max-w-5xl">
            Our web design services cover the key stages involved in planning and designing a professional business
            website. Each service can be tailored to the size, purpose and complexity of your project.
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
          <H2>Why Choose Clickmasters for Web Design Services?</H2>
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
          <H2>Our Web Design Process</H2>
          <P className="max-w-5xl">
            Every project has different requirements, but our process provides a clear path from the initial discussion
            to approved designs and implementation.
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
            Our verified project portfolio includes complex digital platforms and software solutions. These examples
            demonstrate related experience in designing and delivering user-focused digital services. They are not
            presented as standalone marketing website design projects.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                AI Document Intelligence for a UK Law Firm
              </h3>
              <p className={cardText}>
                The project involved developing an AI-powered document intelligence solution to improve a
                time-consuming document processing workflow.
              </p>
              <Labelled label="Challenge:">Document processing required significant time and manual effort.</Labelled>
              <Labelled label="Solution:">Clickmasters delivered an AI document intelligence platform.</Labelled>
              <Labelled label="Outcome:">
                Processing time was reduced from 3.2 hours to 42 minutes, a 78% reduction.
              </Labelled>
              <Labelled label="Delivery:">The project was delivered in 12 weeks.</Labelled>
              <p className={cardText}>
                <Link href="/case-studies/ai-document-intelligence-law-firm" className={linkClass}>
                  Read the project details
                </Link>
                .
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">GovTech Housing Benefits Digital Service</h3>
              <p className={cardText}>
                This project involved a digital service designed to support a high-volume housing benefits process.
              </p>
              <Labelled label="Challenge:">The service needed to support complex processes and integrations.</Labelled>
              <Labelled label="Solution:">
                The platform used Next.js 14, Node.js with Fastify and PostgreSQL, alongside relevant government service
                integrations.
              </Labelled>
              <Labelled label="Outcome:">
                The verified results included a reduction in processing time from 28.4 to 11.2 days and a digital
                completion rate of 72.4%.
              </Labelled>
              <p className={cardText}>
                <Link href="/case-studies/govtech-housing-benefits-digital-service" className={linkClass}>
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
          <H2>Web Design Packages</H2>
          <P className="max-w-5xl">
            Our packages provide different levels of design support, depending on whether you need an assessment,
            website designs or a complete design process with developer handoff. The scope and pricing are discussed
            according to your requirements after you contact us. Discovery remains a paid service.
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
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {webDesignFaqs.map((f, i) => (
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
    </main>
  );
}
