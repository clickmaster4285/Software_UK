// components/landing/sub-services/WebsiteDevelopmentPage.jsx
// Dedicated content for /web-development/website-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the two internal URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const WEBSITE_DEV_SLUG = 'website-development';
export const WEBSITE_DEV_META_TITLE = 'Website Development Services UK | Clickmasters';
export const WEBSITE_DEV_META_DESCRIPTION =
  'Looking for website development services in the UK? Clickmasters builds custom business and corporate websites for UK businesses.';

// Visible FAQs. The FAQPage schema uses the same questions and answers.
export const websiteDevFaqs = [
  {
    question: 'What do website development services include?',
    answer:
      "Website development services can include planning, website structure, front-end development, CMS functionality, forms, integrations, testing and launch. The exact deliverables depend on the website's purpose and agreed project scope.",
  },
  {
    question: 'How much do website development services cost in the UK?',
    lead: 'Website development costs depend on the type of website, its functionality, design requirements, content, integrations and delivery scope. Our current website project pricing tiers are the following:',
    items: [
      'Landing Page System: £8,000–£20,000 (3–5 weeks).',
      'Corporate Website: £15,000–£40,000 (6–10 weeks).',
      'SaaS Marketing Site: £18,000–£50,000 (7–12 weeks).',
      'Website Redesign: £12,000–£45,000 (6–12 weeks).',
    ],
    outro: 'The final price and delivery schedule depend on the agreed requirements and project scope.',
  },
  {
    question: 'How long does it take to develop a business website?',
    answer:
      "The timeline depends on the website's size, functionality, content readiness, integrations and review process. A clear scope helps establish a realistic schedule. The expected delivery stages and timeline should be agreed before development begins.",
  },
  {
    question: 'What is the difference between website design and website development?',
    answer:
      'Website design focuses on how a website looks and how visitors use it. Website development turns the agreed designs and requirements into a working website, including its structure, functionality and technical features. Many projects require both.',
  },
  {
    question: 'Will my website be optimised for Google?',
    answer:
      'Website development can include technical SEO foundations such as crawlable content, logical URLs, page titles, heading structure, responsive layouts and appropriate redirects. Search visibility also depends on content quality, competition, relevance and other factors beyond development. No ranking position can be guaranteed.',
  },
  {
    question: 'Can I update my website content myself?',
    answer:
      'This depends on the CMS and editing functionality included in the project. Where a CMS is used, authorised users can manage the content areas configured for editing. Access and handover guidance should be agreed as part of the project.',
  },
  {
    question: 'Can you redesign an existing website without affecting its SEO?',
    answer:
      'A redesign can affect organic visibility if important URLs, content, metadata or internal links are changed without proper planning. The work should include a review of existing pages, URL mapping and relevant redirects, followed by checks after launch. Rankings cannot be guaranteed to remain unchanged.',
  },
  {
    question: 'Who owns the website and its source code?',
    answer: 'You own the software we build for you.',
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const websiteDevFaqSchemaItems = websiteDevFaqs.map((f) => ({
  question: f.question,
  answer: f.items ? [f.lead, ...f.items.map((item) => `- ${item}`), f.outro].join('\n') : f.answer,
}));

// `intro` is the opening paragraph; `lead` introduces the bullet list; `outro` follows it.
const services = [
  {
    title: 'Business Website Development',
    intro:
      'A business website should explain what you do, who you help and how customers can contact you. We develop business websites that organise important information and make it easier for visitors to explore your services.',
    lead: 'Depending on the agreed project scope, this can include:',
    items: [
      'Business-focused page layouts and navigation.',
      'Clear service and company information.',
      'Contact and enquiry forms.',
      'Responsive layouts for mobile, tablet and desktop.',
      'Content management requirements.',
      'Search-friendly page structure.',
    ],
    outro: ['The aim is to give your business a useful online presence that customers can understand and navigate.'],
  },
  {
    title: 'Corporate Website Development',
    intro:
      'Corporate websites often need to communicate detailed services, company information and different areas of the organisation. We help plan and develop websites that present this information in a clear and consistent way.',
    lead: 'A corporate website project may include:',
    items: [
      'Company and service page development.',
      'Structured navigation for larger websites.',
      'Reusable page layouts.',
      'Brand-aligned interface development.',
      'Content organisation and migration.',
      'Relevant third-party integrations, where agreed.',
    ],
    outro: [
      'This approach helps visitors find the information they need while giving your organisation a consistent digital presence.',
    ],
  },
  {
    title: 'Custom Website Development',
    intro:
      'When standard website templates do not meet your requirements, a custom-built solution may be more suitable. Custom website development allows the structure, design and functionality to be planned around your business.',
    lead: 'Depending on the project, this may involve:',
    items: [
      'Custom page layouts and website components.',
      'Specific content and navigation requirements.',
      'Interactive website features.',
      'Tailored forms and user journeys.',
      'Integration with agreed business systems.',
      'A technical approach based on the required functionality.',
    ],
    outro: [
      'We consider the requirements before recommending an approach, rather than adding features that do not serve a clear purpose.',
    ],
  },
  {
    title: 'CMS Website Development',
    intro:
      'A content management system (CMS) allows authorised users to manage website content without editing the underlying code for every change. The right CMS depends on your content, functionality, editing needs and future plans.',
    lead: 'CMS-related project requirements may include:',
    items: [
      'Content types and page templates.',
      'Editing access and user permissions.',
      'Content organisation.',
      'Reusable website components.',
      'Content migration from an existing website.',
      'Guidance for managing agreed content areas.',
    ],
    outro: ['The goal is to make routine content management practical while keeping the website structure organised.'],
  },
  {
    title: 'Website Redesign and Redevelopment',
    intro:
      'An outdated website can make it harder for customers to understand your services or complete important actions. A redesign or redevelopment can improve its structure, presentation and functionality.',
    lead: 'We consider the existing website and the changes required, which may include:',
    items: [
      'Reviewing current pages and functionality.',
      'Improving navigation and content organisation.',
      'Updating layouts and responsive behaviour.',
      'Redeveloping agreed website features.',
      'Reviewing existing URLs and important content.',
      'Planning redirects where URLs need to change.',
    ],
    outro: [
      'When a website already receives organic traffic, SEO considerations should be part of the redevelopment plan. Existing URLs, useful content and internal links should not be changed without proper review.',
    ],
  },
  {
    title: 'Responsive Website Development',
    intro:
      'Visitors use different devices and screen sizes to access websites. Responsive development helps a website adapt to those screens so that content and functionality remain usable.',
    lead: 'This can involve:',
    items: [
      'Flexible page layouts.',
      'Responsive images and media.',
      'Mobile-friendly navigation.',
      'Readable text and accessible controls.',
      'Forms that work across screen sizes.',
      'Testing on relevant devices and browsers.',
    ],
    outro: [
      'A responsive website helps provide a more consistent experience, whether someone visits from a phone, tablet or desktop computer.',
    ],
  },
  {
    title: 'Website API and CRM Integration',
    intro:
      'A website may need to exchange information with other business systems. Integrations can reduce manual work and help information move between connected services.',
    lead: 'Depending on your requirements and the systems involved, integration work may include:',
    items: [
      'API connections with supported platforms.',
      'Website enquiry and CRM workflows.',
      'Form data transfer.',
      'Third-party service connections.',
      'Data validation and error handling.',
      'Testing of connected workflows.',
    ],
    outro: ['The systems, access requirements and integration scope should be reviewed before development begins.'],
  },
  {
    title: 'Website Maintenance and Support',
    intro:
      'A website may need updates after launch as content, business requirements and connected technologies change. The maintenance arrangements should be clear before the project is completed.',
    lead: 'Depending on the agreed support scope, ongoing work may cover:',
    items: [
      'Website updates and improvements.',
      'Bug investigation and fixes.',
      'Content or functionality changes.',
      'Technical checks.',
      'Updates to supported components.',
      'Advice on future development requirements.',
    ],
    outro: ['The specific services, response arrangements and costs should be defined in the project agreement.'],
  },
];

const reasons = [
  {
    title: 'Experience Across Different Industries',
    text: 'Clickmasters has delivered 200+ projects for 50+ clients across 12+ industries, supported by more than 10 years of experience. This wider project experience helps us consider different business requirements and technical challenges.',
  },
  {
    title: 'A Solution Based on Your Requirements',
    text: 'Every business has different customers, content and processes. We consider the purpose of the website and the functionality it needs before settling on a development approach.',
  },
  {
    title: 'Practical Technical Decisions',
    text: "Technology should support the website's purpose. We consider the requirements and agree on an appropriate technical approach for each project.",
  },
  {
    title: 'Attention to Usability and Performance',
    text: 'A website needs to work for the people using it. We consider responsive behaviour, navigation, page structure and performance as part of the development requirements.',
  },
  {
    title: 'Clear Project Scope',
    text: 'A clear scope helps both sides understand what is being developed. Requirements, functionality, integrations, deliverables and project responsibilities should be agreed upon before work proceeds.',
  },
  {
    title: 'UK Business Context',
    text: 'Based in London, Clickmasters works with businesses across the UK. We consider relevant requirements such as the UK GDPR where personal data is involved, alongside appropriate security and accessibility considerations.',
  },
];

const processSteps = [
  {
    title: 'Step 1: Requirements and Discovery',
    text: 'We discuss your business, target audience, website goals and current challenges. This helps identify the required pages, functionality, integrations and project constraints.',
  },
  {
    title: 'Step 2: Scope and Planning',
    text: 'We define the project requirements, technical approach and agreed deliverables. The scope also identifies dependencies, responsibilities and any third-party services involved.',
  },
  {
    title: 'Step 3: Website Design and Structure',
    text: "The website's page layouts, navigation and user journeys are planned around the content and customer needs. Design direction and relevant layouts are reviewed before development moves forward.",
  },
  {
    title: 'Step 4: Website Development',
    text: 'The agreed website is developed using the selected technologies. This may include front-end components, CMS functionality, forms and approved integrations.',
  },
  {
    title: 'Step 5: Testing and Review',
    text: 'The website is reviewed against the agreed requirements. Relevant checks may include responsive behaviour, navigation, forms, browser compatibility, functionality, performance and technical SEO foundations.',
  },
  {
    title: 'Step 6: Launch and Handover',
    text: 'After approval and final checks, the website is prepared for launch. Handover arrangements should cover the agreed access, documentation and content-management guidance. Any ongoing support is handled according to the project agreement.',
  },
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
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

export default function WebsiteDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      {/* Hero: H1 + section 1 */}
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
              Custom Websites for UK Businesses
            </h1>
            <h2 className="mt-8 font-heading text-2xl md:text-3xl font-bold tracking-tight text-white">
              1. A Website Built Around Your Business
            </h2>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Your website is often the first place potential customers learn about your business. If it is difficult to
              use, slow to load, outdated or unclear, visitors may leave before they understand what you offer.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides website development services for UK businesses that need a professional, reliable
              and user-friendly online presence. We develop websites around your business goals, audience and
              requirements, helping you present your services clearly and give visitors a better experience.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a new business website, a custom corporate website or an existing website redeveloped,
              the right solution should be easy to use, work across devices and support your wider business needs.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach considers design, functionality, performance, search visibility and future updates from the
              start.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Looking for a website development company in the UK? Contact Clickmasters to discuss your requirements
              and the right approach for your project.
            </p>
          </div>
        </div>
      </section>

      {/* 2. About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>2. About Clickmasters</H2>
            <P>
              Clickmasters is a London-based software development company working with businesses across the UK. We
              have more than 10 years of experience, with 200+ projects delivered, 50+ clients served and experience
              across 12+ industries.
            </P>
            <P>
              Our wider{' '}
              <Link href="/software-development" className={linkClass}>
                software development services
              </Link>{' '}
              help us understand how websites fit into business operations, customer journeys and digital services. We
              consider more than how a website looks. We focus on how people use it, how its content is managed and how
              its functionality supports the organisation.
            </P>
            <P>
              We work with businesses that need a clear digital presence, a more useful website or a solution built
              around specific requirements. The project scope and technical approach are shaped by the needs of each
              business.
            </P>
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>3. Our Website Development Services</H2>
            <P>
              We develop websites around the needs of your business, from professional company websites to more tailored
              digital experiences.
            </P>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <p className={cardText}>{s.intro}</p>
                <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>
                <Bullets items={s.items} />
                {s.outro.map((text) => (
                  <p key={text} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>

          <P className="max-w-5xl">
            For businesses with online selling requirements, explore our{' '}
            <Link href="/web-development/ecommerce-development" className={linkClass}>
              e-commerce development services
            </Link>
            .
          </P>
        </div>
      </section>

      {/* 4. Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>4. Why Choose Clickmasters?</H2>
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

      {/* 5. Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>5. Our Website Development Process</H2>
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

      {/* 6. FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>6. Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {websiteDevFaqs.map((f, i) => (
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
                  {f.items ? (
                    <>
                      <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.lead}</p>
                      <Bullets items={f.items} />
                      <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.outro}</p>
                    </>
                  ) : (
                    <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.answer}</p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
