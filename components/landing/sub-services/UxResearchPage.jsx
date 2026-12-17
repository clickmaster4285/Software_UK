// components/landing/sub-services/UxResearchPage.jsx
// Dedicated content for /design-ui-ux/ux-research
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the internal URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const UX_RESEARCH_SLUG = 'ux-research';
export const UX_RESEARCH_META_TITLE = 'UX Research Services UK | User Research Company | Clickmasters';
export const UX_RESEARCH_META_DESCRIPTION =
  'Clickmasters provides UX research services for UK businesses, using user interviews, usability testing and journey mapping to identify problems and improve digital products.';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
export const uxResearchFaqs = [
  {
    number: '1.',
    question: 'What are UX research services?',
    answer:
      'UX research services help businesses understand how people use and experience digital products. They can include user interviews, usability testing, journey mapping, surveys and expert evaluations to identify user needs, problems and opportunities for improvement.',
  },
  {
    number: '2.',
    question: 'How much do UX research services cost in the UK?',
    answer:
      'The cost depends on the research objectives, methods, participant requirements, number of sessions, product complexity and final deliverables. We begin with a paid discovery phase to discuss your requirements. If you proceed with the associated software development project, the discovery fee is adjusted against the project cost. Contact Clickmasters for a quote based on your requirements.',
  },
  {
    number: '3.',
    question: 'What UX research methods do you use?',
    answer:
      'The method depends on what your business needs to learn. Options can include moderated interviews, contextual research, usability testing, surveys, card sorting, journey mapping, heuristic evaluation and competitive UX analysis. We recommend methods according to the research objectives rather than using the same approach for every project.',
  },
  {
    number: '4.',
    question: 'How long does a UX research project take?',
    answer:
      'The duration depends on the scope, research methods, participant recruitment, number of sessions and analysis required. A focused evaluation may require less work than research involving several user groups or complex customer journeys. We discuss the expected schedule during planning.',
  },
  {
    number: '5.',
    question: 'Do I need UX research before developing a new application?',
    answer:
      'Research can be valuable before development because it helps test assumptions, understand intended users and identify important product requirements. We begin with a paid discovery phase to discuss your business goals, users and project requirements. If you proceed with the associated software development project, the discovery fee is adjusted against the project cost. Contact us for a quote based on your requirements.',
  },
  {
    number: '6.',
    question: 'How many participants are needed for UX research?',
    answer:
      'There is no universal participant number. It depends on the method, research objectives and number of distinct user groups. Interviews and usability testing often use smaller, focused groups, while surveys and quantitative studies may require larger samples. The research plan should set appropriate participant criteria and numbers.',
  },
  {
    number: '7.',
    question: 'What will we receive after a UX research project?',
    answer:
      'Deliverables depend on the agreed scope. They may include a research plan, interview findings, usability observations, journey maps, evaluation results, research reports and prioritised recommendations. The expected outputs are agreed upon before the research begins.',
  },
  {
    number: '8.',
    question: 'Can UX research improve an existing digital product?',
    answer:
      'Yes. Research can help identify why users struggle with an existing product, which tasks cause friction and what changes may improve the experience. Findings can inform future design and, where required, our software development services.',
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const uxResearchFaqSchemaItems = uxResearchFaqs.map((f) => ({
  question: f.question,
  answer: f.answer,
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it.
const services = [
  {
    title: 'User Interviews and Discovery Research',
    intro: [
      'User interviews help you understand what people need, what they expect and how they currently solve a problem. They are useful when you are planning a product, exploring a new feature or investigating an issue that analytics alone cannot explain.',
    ],
    lead: 'Our research can include:',
    items: [
      'Defining research objectives and key questions.',
      'Identifying relevant participant groups and screening criteria.',
      'Preparing interview guides and discussion topics.',
      'Conducting structured interviews with relevant users.',
      'Exploring motivations, expectations, frustrations and workarounds.',
      'Identifying common themes and unmet user needs.',
      'Summarising findings for product and business teams.',
    ],
    outro: [
      'The findings help your team understand the problem before deciding which features or changes to prioritise.',
    ],
  },
  {
    title: 'Usability Testing for Websites and Applications',
    intro: [
      'Usability testing examines how people interact with a website, mobile application, SaaS platform or prototype while completing realistic tasks. It helps reveal where users become confused, make errors or struggle to reach their goals.',
    ],
    lead: 'Depending on the product and research objectives, testing can include:',
    items: [
      'Defining realistic user tasks and scenarios.',
      'Moderated or unmoderated usability sessions.',
      'Remote testing or other agreed research formats.',
      'Observing navigation, task completion and user behaviour.',
      'Identifying confusing content, labels and interactions.',
      'Reviewing task completion, errors and points of friction.',
      'Ranking findings by their impact on the user experience.',
      'Recommending practical improvements.',
    ],
    outro: ['Testing can be carried out on an existing product or a prototype before development progresses.'],
  },
  {
    title: 'User Journey Mapping and Experience Analysis',
    intro: [
      'User journey mapping helps your team understand the steps people take when using a product or service. It shows where the experience works well and where users encounter unnecessary effort or uncertainty.',
    ],
    lead: 'Our journey research can cover:',
    items: [
      'Defining the user group and journey being examined.',
      'Mapping key stages, actions and touchpoints.',
      'Identifying user expectations and pain points.',
      'Reviewing gaps between intended and actual experiences.',
      'Highlighting confusing handovers and repeated tasks.',
      'Identifying opportunities to improve the journey.',
      'Preparing findings and recommendations for stakeholders.',
    ],
    outro: [
      'This can be particularly useful for onboarding, customer portals, applications, payment journeys and complex business workflows.',
    ],
  },
  {
    title: 'Heuristic Evaluation and UX Audits',
    intro: [
      'A heuristic evaluation is an expert review of a digital product against recognised usability principles. It can help identify likely interface problems without requiring a full round of participant testing.',
    ],
    lead: 'Our review can examine:',
    items: [
      'Navigation and information structure.',
      'Consistency across screens and workflows.',
      'Clarity of labels, instructions and messages.',
      'Visibility of system status and feedback.',
      'Error prevention and recovery.',
      'User control and freedom.',
      'Form design and interaction patterns.',
      'Potential accessibility and usability barriers.',
    ],
    outro: [
      'Findings can be documented with examples, severity priorities and recommendations. An expert review is useful for identifying potential problems, but it does not replace testing with real users.',
    ],
  },
  {
    title: 'Qualitative and Quantitative UX Research',
    intro: [
      'Different research questions need different types of evidence. Qualitative research explores why people behave in a certain way, while quantitative research helps measure patterns across a larger group or dataset.',
    ],
    lead: 'Depending on your objectives, we can consider:',
    items: [
      'In-depth interviews and contextual research.',
      'Surveys and structured questionnaires.',
      'Behavioural analytics and journey data.',
      'Task completion and error measurements.',
      'Concept and prototype testing.',
      'Research synthesis across multiple evidence sources.',
    ],
    outro: [
      'Combining these approaches can help your team understand both what is happening and why. The right balance depends on your product, audience, available data and decisions to be made.',
    ],
  },
  {
    title: 'UX Research for Financial Services and Fintech',
    intro: [
      'Financial products involve important customer journeys where clarity and ease of use matter. Research can investigate account onboarding, identity verification, payments, consent, financial information and customer support experiences.',
      'Research can help identify where users struggle to understand information or complete tasks. It does not replace regulatory, legal or compliance advice.',
    ],
  },
  {
    title: 'UX Research for Apps, SaaS and Digital Products',
    intro: [
      'Research can be applied to different types of digital products, from early-stage applications to established enterprise platforms. The methods depend on the users, product maturity and questions your team needs to answer.',
    ],
    lead: 'We can investigate:',
    items: [
      'Mobile and web application journeys.',
      'SaaS dashboards and business workflows.',
      'Customer portals and self-service tools.',
      'Internal applications used by employees.',
      'Onboarding and account management.',
      'Feature discovery and navigation.',
      'Product concepts and proposed functionality.',
      'AI-enabled features and automated workflows.',
    ],
    outro: [
      "For AI-enabled products, research may explore whether users understand the system's responses, know when AI is involved and can review or correct its output.",
    ],
  },
  {
    title: 'Competitive UX Analysis',
    intro: [
      'Competitive UX analysis reviews how similar products handle important user tasks and present information. It helps your team understand common patterns, identify experience gaps and find opportunities to improve your own product.',
    ],
    lead: 'This may include:',
    items: [
      'Reviewing relevant competing products.',
      'Comparing navigation and key user journeys.',
      'Examining onboarding and important interactions.',
      'Identifying useful and confusing design patterns.',
      'Comparing content clarity and feature discoverability.',
      'Documenting opportunities for product improvement.',
    ],
    outro: [
      'The purpose is not to copy competitors. It is to understand the experience users may already expect and identify where your product can serve them better.',
    ],
  },
];

// Entries may be React nodes where the brief applies a link.
const reasons = [
  {
    title: 'Research Connected to Product Decisions',
    text: [
      'Research should help your team decide what to do next. We focus on findings that explain user needs, identify problems and support practical product decisions rather than producing reports without a clear purpose.',
    ],
  },
  {
    title: 'Methods Selected for Your Requirements',
    text: [
      'There is no single research method for every product. We consider your objectives, users, available evidence and project stage before recommending an approach.',
    ],
  },
  {
    title: 'Understanding of Design and Development',
    text: [
      "Research findings can have a direct effect on design and engineering decisions. Clickmasters' wider digital product capabilities help connect user insight with interface improvements and software delivery when required.",
      <>
        You can also explore our{' '}
        <Link href="/design-ui-ux/software-ui-ux-design" className={linkClass}>
          UI/UX design services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Clear Findings and Practical Recommendations',
    text: [
      'Your team needs to understand what the research means. We organise findings around user needs, observed issues, their importance and possible next steps.',
    ],
  },
  {
    title: 'Flexible Research Scope',
    text: [
      'You may need a focused usability review, a discovery study or research across several user journeys. The scope can be discussed around your product, audience, budget and available resources.',
    ],
  },
  {
    title: 'Responsible Research Practices',
    text: [
      'Research involving people must consider informed consent, participant privacy and appropriate handling of research data. The research plan should explain what information is collected, how it will be used and who can access it. Requirements are agreed upon according to the project and applicable data protection obligations.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Paid Discovery and Research Planning',
    text: [
      'We begin with a paid discovery phase to discuss your business goals, intended users, research questions and project requirements. We agree on what needs to be understood, which assumptions need testing and which methods may be suitable.',
      'If you proceed with the associated software development project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Research Scope and Method Selection',
    text: [
      'We define the research objectives, participant requirements, methods, activities and expected outputs. This may involve interviews, usability testing, surveys, journey mapping or a combination of approaches.',
    ],
  },
  {
    title: '3. Participant Preparation and Research Sessions',
    text: [
      'Where participant research is required, we agree on the relevant user groups and recruitment approach. We prepare research materials, explain participation and consent requirements, and conduct the agreed sessions.',
    ],
  },
  {
    title: '4. Analysis and Research Synthesis',
    text: [
      'We review observations, responses and available product evidence to identify patterns. Findings are grouped into themes, user needs, usability problems and opportunities for improvement.',
    ],
  },
  {
    title: '5. Reporting and Recommendations',
    text: [
      'We present the agreed research outputs, explaining what was discovered and why it matters. Recommendations are prioritised to help your team decide which issues to address first and what may need further investigation.',
    ],
  },
  {
    title: '6. Review and Next Steps',
    text: [
      'We discuss the findings with your stakeholders and answer questions about the research. Where required, the results can inform future design work, product planning or software development.',
    ],
  },
];

const packages = [
  {
    title: 'UX Audit and Discovery',
    description:
      'For businesses that need an expert review of an existing product and a clear view of its main usability problems.',
    items: [
      'A heuristic evaluation of the existing product.',
      'Identified usability issues and improvement priorities.',
      'Recommended next steps.',
    ],
  },
  {
    title: 'UX Research',
    description:
      'For businesses that need direct user feedback to understand how people experience a product or complete important tasks.',
    items: [
      'User interviews or usability testing sessions.',
      'Research findings.',
      'User journey insights.',
      'Prioritised recommendations.',
    ],
  },
  {
    title: 'Complete UX Research and Recommendations',
    description:
      'For businesses that need a more complete research process, from planning and user investigation through to recommendations for design and development.',
    items: [
      'Research plan.',
      'User interviews and usability testing.',
      'User journey mapping.',
      'Research report.',
      'Prioritised improvement recommendations for design and development.',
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

export default function UxResearchPage() {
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
              UX Research Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Make better product decisions with UX research based on real user needs and behaviour. Clickmasters
              provides UX research services for UK businesses that want to understand their customers, identify
              usability problems and improve digital products before investing in major changes.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are planning a new product, improving an existing application or reviewing a customer
              journey, our research helps you understand what users need, where they struggle and what should change.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We use methods such as user interviews, usability testing, journey mapping and heuristic evaluation to
              turn research findings into practical recommendations for your product team.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your UX research requirements with Clickmasters —{' '}
              <Link href="/contact" className={heroLinkClass}>
                Contact Clickmasters
              </Link>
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
              Clickmasters is a UK-focused software development company with experience delivering digital products
              for businesses across different industries. We bring together product understanding, UX research, design
              and software development capabilities to help businesses make informed decisions about their digital
              services.
            </P>
            <P>
              Our experience includes 10+ years in business, 200+ projects delivered, 50+ clients served and 12+
              industries covered.
            </P>
            <P>
              We approach UX research as part of the wider product lifecycle. This means findings can inform product
              priorities, interface improvements and development decisions where required. You can commission research
              around an existing product or use it to guide a new digital project.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our UX Research Services</H2>
          <P className="max-w-5xl">
            Our UX research services help businesses understand users, evaluate digital experiences and identify
            improvements based on evidence rather than assumptions.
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
          <div className="mt-10 max-w-5xl">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">GovTech Housing Benefits Digital Service</h3>
              <p className={cardText}>
                A digital public service project provides a relevant example of the complexity involved in improving
                important user-facing services.
              </p>
              <p className={cardText}>
                The project involved a digital service supporting a high volume of housing benefit claims. The solution
                used Next.js 14, Node.js with Fastify and PostgreSQL, alongside integrations with government digital
                services.
              </p>
              <p className={cardText}>Verified project outcomes included:</p>
              <Bullets
                items={[
                  'Supporting approximately 42,000 claims each year.',
                  'Reducing processing time from 28.4 days to 11.2 days.',
                  'Achieving a 72.4% digital completion rate.',
                  'Automating the relevant API process.',
                ]}
              />
              <p className={cardText}>
                These are outcomes from the wider software delivery project. They are not presented as measured results
                of a standalone UX research engagement.
              </p>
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
          <H2>UX Research Packages</H2>
          <P className="max-w-5xl">
            Our UX research packages provide different levels of evaluation and research, depending on your
            product&apos;s current stage and the decisions you need to make. Pricing is shared according to your
            requirements after you contact us. Discovery remains a paid service.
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
          <H2>FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {uxResearchFaqs.map((f, i) => (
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
