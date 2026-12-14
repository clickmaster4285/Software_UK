// components/landing/sub-services/WebApplicationDevelopmentPage.jsx
// Dedicated content for /web-development/web-application-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the two case study URLs from the brief, each used exactly once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const WEB_APP_DEV_SLUG = 'web-application-development';
export const WEB_APP_DEV_META_TITLE = 'Web Application Development Services UK | Clickmasters';
export const WEB_APP_DEV_META_DESCRIPTION =
  'Looking for web application development services in the UK? Clickmasters builds custom web applications and portals for UK businesses.';

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
export const webAppDevFaqs = [
  {
    number: '1.',
    question: 'What are web application development services?',
    answer:
      'Web application development services involve planning, designing, building, testing and maintaining software that people access through a web browser. Applications can include customer portals, business dashboards, booking systems, SaaS platforms and internal management tools.',
  },
  {
    number: '2.',
    question: 'What is the difference between a website and a web application?',
    answer:
      'A website mainly provides information, content or marketing pages. A web application provides interactive functionality, allowing users to log in, manage information, complete transactions, access dashboards and perform business tasks.',
  },
  {
    number: '3.',
    question: 'How much does custom web application development cost in the UK?',
    lead: 'The cost depends on functionality, design, user roles, database requirements, integrations and project complexity. Typical Clickmasters pricing tiers are:',
    items: [
      'Internal Tool: £10,000–£35,000',
      'B2B Web App: £30,000–£100,000',
      'SaaS Platform: £50,000–£150,000',
    ],
    outro: "The final estimate depends on your project's specific requirements and scope.",
  },
  {
    number: '4.',
    question: 'How long does it take to build a web application?',
    answer:
      "Development time depends on the application's scope, complexity, integrations and testing requirements. A focused first release will generally require less work than a large enterprise platform. We establish realistic delivery stages after reviewing the project requirements.",
  },
  {
    number: '5.',
    question: 'Can a custom web application integrate with existing business software?',
    answer:
      'Yes, where the existing system provides suitable integration options. Applications can connect with CRM, ERP, accounting, payment and other platforms through APIs or other supported integration methods.',
  },
  {
    number: '6.',
    question: 'Which technologies do you use for web application development?',
    answer:
      'Clickmasters works with technologies including React, Next.js, Node.js, Python and .NET. The appropriate combination depends on application functionality, technical requirements, integrations and long-term maintenance needs.',
  },
  {
    number: '7.',
    question: 'Are custom web applications secure?',
    answer:
      'Security depends on the application architecture, implementation and ongoing maintenance. Relevant measures can include secure authentication, role-based permissions, input validation, encryption, secure API communication, dependency updates and appropriate data protection controls.',
  },
  {
    number: '8.',
    question: 'Who owns the source code of a custom web application?',
    answer: 'You own the software we build for you.',
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const webAppDevFaqSchemaItems = webAppDevFaqs.map((f) => ({
  question: f.question,
  answer: f.items ? [f.lead, ...f.items.map((item) => `- ${item}`), f.outro].join('\n') : f.answer,
}));

// `intro` entries are paragraphs; `lead` introduces the bullet list; `outro` follows it.
const services = [
  {
    title: '1. Custom Web Application Development',
    intro: [
      'We build custom web applications around your business processes instead of forcing your requirements into a generic template. Each application is planned around its users, functionality, data and future needs.',
    ],
    lead: 'Typical functionality includes:',
    items: [
      'Custom business workflows and application logic.',
      'User accounts, authentication and permissions.',
      'Interactive dashboards and reporting.',
      'Document management and data processing.',
      'Booking, payment and subscription functionality.',
      'Custom databases and third-party integrations.',
    ],
  },
  {
    title: '2. Frontend Web Application Development',
    intro: [
      'Frontend development creates the screens and interactive features people use through their web browsers. We focus on making applications responsive, accessible and straightforward to navigate.',
    ],
    lead: 'Our frontend development can include:',
    items: [
      'React and Next.js application interfaces.',
      'Responsive layouts for desktop, tablet and mobile.',
      'Interactive dashboards, forms and data tables.',
      'Search, filtering and navigation.',
      'API-connected user interfaces.',
      'UI components and reusable design elements.',
    ],
  },
  {
    title: '3. Backend Web Application Development',
    intro: [
      'The backend manages the application logic, data processing and operations that happen behind the user interface. We develop backend functionality to support reliable application behaviour and future improvements.',
    ],
    lead: 'Typical backend capabilities include:',
    items: [
      'Server-side application logic.',
      'User authentication and access permissions.',
      'Database connections and data management.',
      'REST API development and integration.',
      'Payment and subscription processing.',
      'Notifications and automated workflows.',
      'Background processing and reporting.',
    ],
  },
  {
    title: '4. Customer Portals and Business Dashboards',
    intro: [
      'Give customers, employees and business partners a central place to access relevant information and complete tasks. Custom portals can reduce repetitive communication and make business information easier to manage.',
    ],
    lead: 'Depending on your requirements, these applications can include:',
    items: [
      'Customer and partner account areas.',
      'Secure document access and uploads.',
      'Order, booking and request tracking.',
      'Staff dashboards and administration panels.',
      'User-specific information and permissions.',
      'Reporting and activity management.',
    ],
  },
  {
    title: '5. API Development and System Integration',
    intro: [
      'Disconnected software can create duplicate data entry, manual administration and delays. We develop API integrations that allow your web application to exchange information with existing business systems.',
    ],
    lead: 'Integrations can involve:',
    items: [
      'CRM and ERP platforms.',
      'Accounting and financial software.',
      'Payment gateways.',
      'Third-party SaaS platforms.',
      'Authentication services.',
      'Business databases and internal systems.',
      'Communication and notification services.',
    ],
    outro: [
      'Integration requirements are assessed individually to establish available APIs, data formats, permissions and technical limitations.',
    ],
  },
  {
    title: '6. Web Application Modernisation and Maintenance',
    intro: [
      'Older applications can become difficult to maintain as technologies change and business requirements grow. We help improve existing applications without assuming that a complete rebuild is always necessary.',
    ],
    lead: 'Depending on the application, work can include:',
    items: [
      'Frontend and backend improvements.',
      'Legacy code modernisation.',
      'Database optimisation.',
      'API and integration updates.',
      'Performance improvements.',
      'Security and dependency updates.',
      'Bug fixes, monitoring and new functionality.',
    ],
    outro: [
      'We assess the existing system before recommending whether incremental improvements, migration or redevelopment are appropriate.',
    ],
  },
];

const reasons = [
  {
    title: '10+ Years of Software Development Experience',
    text: 'Our experience across software projects and industries helps us understand different business requirements, technical challenges and application needs.',
  },
  {
    title: 'Applications Designed Around Your Business',
    text: 'We focus on your actual workflows, users and operational requirements. The aim is to develop software that supports the way your organisation works rather than adding unnecessary complexity.',
  },
  {
    title: 'Connected Business Systems',
    text: 'We consider how your application will interact with existing platforms, databases and third-party services. This helps reduce disconnected processes and unnecessary manual work.',
  },
  {
    title: 'Security and Data Protection Considerations',
    text: 'We consider authentication, access permissions, secure data handling and application security during development. Where personal data is involved, we consider applicable UK GDPR and Data Protection Act 2018 requirements during application design and development.',
  },
  {
    title: 'Clear Project Scope and Communication',
    text: 'You should understand what is being developed, what is included and which decisions need your approval. We discuss requirements, project scope, deliverables and commercial expectations before development progresses.',
  },
  {
    title: 'Ownership and Future Development',
    text: 'We discuss source code access, documentation, handover and ongoing responsibilities so that future maintenance and development can be planned clearly. Third-party licences may apply.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    paragraphs: [
      'We begin by understanding your business, intended users and the problem the application needs to solve.',
      'This includes discussing required features, user roles, existing systems, data requirements, integrations and project priorities.',
    ],
  },
  {
    title: '2. Planning and Application Design',
    paragraphs: [
      'We turn the agreed requirements into an application plan. This can include user journeys, wireframes, interface designs, technical architecture and database planning.',
      'You can review the proposed functionality and design before development moves forward.',
    ],
  },
  {
    title: '3. Frontend and Backend Development',
    paragraphs: [
      'Our engineers build the application according to the agreed scope. This includes the user interface, backend functionality, databases, APIs and required integrations.',
      'We review progress with you and address feedback against the agreed requirements.',
    ],
  },
  {
    title: '4. Testing and Quality Assurance',
    paragraphs: ['Before launch, we test the application to identify issues and check that its main features work as intended.'],
    lead: 'Testing can include:',
    items: [
      'Functional and workflow testing.',
      'User access and permission checks.',
      'Integration and data validation.',
      'Responsive and browser testing.',
      'Performance and security checks.',
      'Accessibility considerations.',
    ],
  },
  {
    title: '5. Deployment and Launch',
    paragraphs: [
      'Once the application is reviewed and approved, we prepare it for production deployment. This includes the required environment configuration, database setup, release checks and deployment activities.',
    ],
  },
  {
    title: '6. Maintenance and Ongoing Support',
    paragraphs: [
      'After launch, applications may need bug fixes, security updates, performance improvements and new features. We can discuss ongoing maintenance and support based on your application and operational requirements.',
    ],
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

export default function WebApplicationDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      {/* Hero: H1 */}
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
              Custom Web Applications for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build a web application around the way your business works. Clickmasters provides custom web application
              development services for UK businesses that need more than a standard website or off-the-shelf software.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a customer portal, business management system, booking platform, SaaS product or internal
              application, we develop browser-based software around your users, workflows, data and business
              requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our services cover application planning, UX/UI design, frontend and backend development, databases, API
              integrations, testing, deployment and ongoing support. We help startups, SMEs and established
              organisations turn complex processes into practical digital solutions.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Need a custom web application for your business? Contact Clickmasters to discuss your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a London-based software development company with 10+ years of experience delivering
              software solutions for businesses. We have delivered 200+ projects, served 50+ clients and worked across
              12+ industries.
            </P>
            <P>
              We approach web application development by understanding the business problem before deciding what needs
              to be built. This helps us identify the right functionality, technical requirements and integrations for
              each project.
            </P>
            <P>
              Our engineers develop applications using modern technologies, including React, Next.js, Node.js, Python
              and .NET. We also consider data protection, application security, accessibility and long-term maintenance
              throughout the development process.
            </P>
            <P>We work with UK businesses through remote collaboration.</P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Web Application Development Services</H2>
            <P>
              We develop custom web applications for different business requirements, from straightforward internal
              tools to complex, data-driven platforms.
            </P>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.intro.map((text) => (
                  <p key={text} className={cardText}>
                    {text}
                  </p>
                ))}
                <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>
                <Bullets items={s.items} />
                {(s.outro || []).map((text) => (
                  <p key={text} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters for Web Application Development?</H2>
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
          <H2>Our Web Application Development Process</H2>
          <P className="max-w-5xl">
            We follow a structured development process that keeps business requirements, technical decisions and
            delivery activities connected.
          </P>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                {step.paragraphs.map((text) => (
                  <p key={text} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
                {step.lead && (
                  <p className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 font-semibold text-primary">
                    {step.lead}
                  </p>
                )}
                {step.items && <Bullets items={step.items} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Web Application Development Case Studies</H2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                Open Banking AISP Platform – UK FinTech
              </h3>
              <p className={cardText}>
                A UK FinTech startup needed an Account Information Service Provider platform to connect with multiple
                banks, present financial insights and support a freemium subscription model.
              </p>
              <p className={cardText}>
                Clickmasters developed the platform using Next.js, Node.js, TypeScript and PostgreSQL, with TrueLayer
                Open Banking integration, Stripe billing and AWS infrastructure.
              </p>
              <p className={cardText}>
                <Link href="/case-studies/open-banking-aisp-platform-fintech" className={linkClass}>
                  Read the Open Banking AISP Platform case study
                </Link>
                .
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">Housing Benefits Digital Service</h3>
              <p className={cardText}>
                A local authority needed to modernise its benefits service and provide a more accessible digital process
                for housing benefit and Council Tax Reduction applications.
              </p>
              <p className={cardText}>
                The project delivered improvements to digital claim completion, Local Housing Allowance (LHA) accuracy
                and processing times.
              </p>
              <p className={`${cardText} font-semibold text-primary`}>Reported project outcomes included:</p>
              <Bullets
                items={[
                  'Digital claim completion increased to 72.4%, compared with 38%.',
                  'LHA accuracy reached 99.8%.',
                  'Processing time reduced from 28.4 days to 11.2 days.',
                  '£2.8 million in overpayments recovered in year one.',
                ]}
              />
              <p className={cardText}>
                <Link href="/case-studies/govtech-housing-benefits-digital-service" className={linkClass}>
                  Read the Housing Benefits Digital Service case study
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {webAppDevFaqs.map((f, i) => (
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

      {/* Contact CTA */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
              Have a web application project in mind?
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Tell us about your business requirements, existing systems and the challenges you want to solve.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Contact Clickmasters to discuss your web application development requirements.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
            <p className="mt-2 font-body text-lg leading-8 text-white">Phone: +44 7988 576086</p>
          </div>
        </div>
      </section>
    </main>
  );
}
