// components/landing/main-service/SupportOutsourcingPage.jsx
// Dedicated content for /support-and-outsourcing (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';

export const SUPPORT_OUTSOURCING_META_TITLE = 'Software Support & Outsourcing Services UK | ClickMasters';
export const SUPPORT_OUTSOURCING_META_DESCRIPTION =
  'Software support and outsourcing services in the UK for application maintenance, technical support, dedicated teams and staff augmentation.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const supportOutsourcingSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing',
      name: 'Software Support & Outsourcing Services UK | ClickMasters',
      description:
        'Software support and outsourcing services in the UK for application maintenance, technical support, dedicated teams and staff augmentation.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing#service',
      name: 'Software Support & Outsourcing Services',
      serviceType: 'Software Support and Outsourcing Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing',
      description:
        'Software support and outsourcing services in the UK for application maintenance, technical support, dedicated teams and staff augmentation.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software Support and Outsourcing Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Software Maintenance and Support' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technical Support' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Dedicated Development Teams' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IT Staff Augmentation' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Software Support and Outsourcing Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/support-and-outsourcing#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is included in software maintenance?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Software maintenance may include bug fixes, software updates, dependency changes, compatibility improvements, code improvements, and agreed feature enhancements. The exact scope depends on the application and the maintenance arrangement.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between software maintenance and technical support?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Software maintenance focuses on keeping an application updated, stable, and suitable for changing requirements. Technical support focuses on investigating and resolving specific problems. A business may need both.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you support software developed by another company?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'An application may be suitable for support by a different development provider, but its condition and available technical information need to be assessed first. Source code, repository access, documentation, dependencies, and deployment arrangements can all affect the transition.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between a dedicated development team and staff augmentation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A dedicated development team provides an ongoing group of external developers for agreed development requirements. Staff augmentation adds individual specialists to an existing customer team. The main difference is the team structure and how day-to-day work is managed.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do software support and maintenance services cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Costs depend on the application's size, complexity, technology, codebase condition, integrations, and the amount of work required. Team-based outsourcing costs also depend on the roles, skills, and engagement duration. ClickMasters uses a paid discovery phase to understand requirements before agreeing on the scope and cost.",
          },
        },
        {
          '@type': 'Question',
          name: 'How do you protect our software and business data?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Access to source code, systems, and personal data should be limited to what the agreed work requires. Where personal data is processed on behalf of a customer, the relevant contractual and UK data protection responsibilities should be established. Security arrangements depend on the application and engagement.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you improve an older or legacy application?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Older applications may be suitable for maintenance, targeted improvements, or modernisation. The appropriate option depends on the technology, code quality, dependencies, security considerations, and business requirements. An assessment helps determine the practical next step.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the software and source code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ownership and intellectual property rights are defined by contract. Third-party libraries, software, platforms, and external services may have separate licence terms. These arrangements should be understood before development or support work begins.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// `intro` / `outro` entries are paragraphs; `lead` introduces the bullet list.
// Bullet items are strings, or { label, text } where the label is shown in bold.
const services = [
  {
    title: 'Software Maintenance and Support',
    href: '/support-and-outsourcing/maintenance-support',
    intro: [
      'Software maintenance helps keep an existing application useful, compatible, and easier to manage as business and technology requirements change. It can involve fixing defects, updating software components, and improving existing functionality.',
    ],
    lead: 'Depending on the application and agreed scope, maintenance activities may include:',
    items: [
      { label: 'Bug fixes', text: 'Investigating and correcting defects that affect application features or business processes.' },
      { label: 'Software updates', text: 'Updating relevant frameworks, libraries, and dependencies.' },
      {
        label: 'Compatibility improvements',
        text: 'Addressing changes in browsers, operating systems, devices, or connected services.',
      },
      { label: 'Code improvements', text: 'Reviewing and improving areas of the codebase that are difficult to maintain.' },
      { label: 'Feature enhancements', text: 'Updating existing functionality as business requirements change.' },
      { label: 'Technical debt', text: 'Identifying older or fragile code that may make future changes harder.' },
      { label: 'Testing and release support', text: 'Checking agreed changes before they are deployed.' },
    ],
    outro: [
      'Software maintenance can include corrective work to fix defects, adaptive changes to keep an application compatible, perfective improvements to existing features, and preventive work to reduce future technical problems.',
      "The exact activities depend on the application's condition, technology, and maintenance requirements.",
    ],
  },
  {
    title: 'Technical Support',
    href: '/support-and-outsourcing/technical-support',
    intro: [
      'When an application stops working as expected, the cause may not be immediately clear. Technical support helps investigate reported problems, understand their cause, and identify suitable corrective work.',
    ],
    lead: 'Depending on the issue and agreed scope, support may cover:',
    items: [
      { label: 'Application troubleshooting', text: 'Investigating errors, unexpected behaviour, and failed features.' },
      {
        label: 'API issues',
        text: 'Looking into failed requests, integration errors, and communication between systems.',
      },
      {
        label: 'Database problems',
        text: 'Investigating connection issues, data access problems, and application queries.',
      },
      {
        label: 'Login and authentication issues',
        text: 'Examining problems that prevent authorised users from accessing an application.',
      },
      {
        label: 'Performance problems',
        text: 'Investigating slow pages, delayed processes, and application bottlenecks.',
      },
      { label: 'Post-update defects', text: 'Checking problems that appear after a software change or release.' },
      { label: 'Corrective development', text: 'Implementing and testing agreed fixes.' },
    ],
    outro: [
      'The work begins by understanding the reported issue, its impact, and the available technical information. More complex problems may require access to source code, application logs, databases, or a suitable testing environment.',
    ],
  },
  {
    title: 'Dedicated Development Teams',
    intro: [
      'A dedicated development team provides additional engineering capacity for businesses with ongoing software development requirements. It can be suitable when your product roadmap, development backlog, or planned improvements require continued technical work.',
    ],
    lead: 'Depending on the agreed team structure and project needs, activities may include:',
    items: [
      'Developing new application features.',
      'Improving existing software functionality.',
      'Building web and mobile application components.',
      'Developing APIs and system integrations.',
      'Working on frontend and backend requirements.',
      'Supporting testing and code reviews.',
      'Addressing technical debt and planned improvements.',
      'Working with your product or internal development team.',
    ],
    outro: [
      "The team's responsibilities, technical roles, communication arrangements, and delivery expectations should be agreed upon before work begins.",
      'A dedicated team can be considered when you need continuing development capacity rather than a single, separately scoped task.',
    ],
  },
  {
    title: 'IT Staff Augmentation',
    intro: [
      'Staff augmentation adds external technical specialists to an existing development team. It can help businesses address a skills gap, manage a growing workload, or add development capacity without immediately recruiting permanent employees.',
    ],
    lead: 'Depending on availability and requirements, an engagement may involve:',
    items: [
      'Adding developers with relevant technical skills.',
      'Extending an existing frontend or backend team.',
      'Supporting specific development tasks.',
      'Helping manage a growing development backlog.',
      'Working with internal developers and technical leads.',
      'Contributing to agreed coding, testing, and documentation activities.',
    ],
    outro: [
      "Unlike a fully outsourced project, staff augmentation generally involves specialists working within the customer's existing team structure. The customer usually retains day-to-day direction of the work, with responsibilities agreed upon at the start.",
      'Staff augmentation may suit businesses that have technical leadership in place but need additional development capacity.',
    ],
  },
];

const reasons = [
  {
    title: 'Experience across software projects',
    text: 'ClickMasters has 10+ years of experience and has delivered more than 200 projects for over 50 clients across 12+ industries. This wider software development experience helps us understand the technical and business considerations involved in building and improving applications.',
  },
  {
    title: 'Support based on your existing software',
    text: 'Every application has its own architecture, dependencies, and business requirements. We consider the software you already have and the work you need done rather than assuming that every customer needs a new system.',
  },
  {
    title: 'Clear scope and expectations',
    text: 'Support work needs an agreed scope. Before work begins, the requirements, responsibilities, expected outputs, and any exclusions should be understood. This helps customers make informed decisions about the work and its cost.',
  },
  {
    title: 'Development that considers the wider application',
    text: 'A small change can affect other parts of an application. Work should consider relevant integrations, dependencies, compatibility, and testing needs, not just the immediate request.',
  },
  {
    title: 'Communication and customer involvement',
    text: 'You should understand what is being worked on and what decisions need your input. Project communication, approvals, and reporting arrangements can be agreed upon around the engagement.',
  },
  {
    title: 'Security and ownership considerations',
    text: 'Access to source code, systems, and business data should be handled carefully. Ownership and intellectual property rights are defined by contract; third-party software and services may have separate licence terms.',
  },
];

const processSteps = [
  {
    title: '1. Paid Discovery and Requirements',
    text: 'We begin by discussing your application, business needs, and the support or development work you require. Discovery is paid and provides an opportunity to understand the scope before agreeing to the next steps.',
  },
  {
    title: '2. Technical Assessment',
    text: 'Where relevant, we review available information about the application, including its technology, codebase, dependencies, integrations, and known issues. The assessment helps identify technical requirements and potential risks.',
  },
  {
    title: '3. Scope and Engagement Planning',
    text: 'We agree on the work to be undertaken, responsibilities, priorities, deliverables, and commercial arrangements. For team-based engagements, we also establish the required roles and working arrangements.',
  },
  {
    title: '4. Development and Support Work',
    text: 'The agreed maintenance, troubleshooting, or development activities are carried out within the defined scope. Where customer input or approval is needed, this is discussed as part of the work.',
  },
  {
    title: '5. Testing and Review',
    text: 'Relevant changes are checked before delivery. Depending on the application and type of work, this may involve functional checks, integration testing, or regression testing to identify problems affecting existing features.',
  },
  {
    title: '6. Delivery and Next Steps',
    text: 'Completed work is reviewed and delivered according to the agreed arrangements. Any further maintenance, improvements, or development requirements can be discussed separately or as part of an ongoing engagement.',
  },
];

const faqs = [
  {
    question: '1. What is included in software maintenance?',
    answer:
      'Software maintenance may include bug fixes, software updates, dependency changes, compatibility improvements, code improvements, and agreed feature enhancements. The exact scope depends on the application and the maintenance arrangement.',
  },
  {
    question: '2. What is the difference between software maintenance and technical support?',
    answer:
      'Software maintenance focuses on keeping an application updated, stable, and suitable for changing requirements. Technical support focuses on investigating and resolving specific problems. A business may need both.',
  },
  {
    question: '3. Can you support software developed by another company?',
    answer:
      'An application may be suitable for support by a different development provider, but its condition and available technical information need to be assessed first. Source code, repository access, documentation, dependencies, and deployment arrangements can all affect the transition.',
  },
  {
    question: '4. What is the difference between a dedicated development team and staff augmentation?',
    answer:
      'A dedicated development team provides an ongoing group of external developers for agreed development requirements. Staff augmentation adds individual specialists to an existing customer team. The main difference is the team structure and how day-to-day work is managed.',
  },
  {
    question: '5. How much do software support and maintenance services cost?',
    answer:
      "Costs depend on the application's size, complexity, technology, codebase condition, integrations, and the amount of work required. Team-based outsourcing costs also depend on the roles, skills, and engagement duration. ClickMasters uses a paid discovery phase to understand requirements before agreeing on the scope and cost.",
  },
  {
    question: '6. How do you protect our software and business data?',
    answer:
      'Access to source code, systems, and personal data should be limited to what the agreed work requires. Where personal data is processed on behalf of a customer, the relevant contractual and UK data protection responsibilities should be established. Security arrangements depend on the application and engagement.',
  },
  {
    question: '7. Can you improve an older or legacy application?',
    answer:
      'Older applications may be suitable for maintenance, targeted improvements, or modernisation. The appropriate option depends on the technology, code quality, dependencies, security considerations, and business requirements. An assessment helps determine the practical next step.',
  },
  {
    question: '8. Who owns the software and source code?',
    answer:
      'Ownership and intellectual property rights are defined by contract. Third-party libraries, software, platforms, and external services may have separate licence terms. These arrangements should be understood before development or support work begins.',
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
      {items.map((item) =>
        typeof item === 'string' ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.label}>
            <strong className="font-semibold text-primary">{item.label}:</strong> {item.text}
          </li>
        )
      )}
    </ul>
  );
}

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function SupportOutsourcingPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(supportOutsourcingSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Software Support and Outsourcing Services</span>
          </nav>
        </div>
      </div>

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
              Software Support and Outsourcing Services UK
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Keep your business software working, resolve technical problems, and get the development support your team
              needs. ClickMasters provides software support and outsourcing services for UK businesses that need help
              maintaining existing applications, fixing issues, or extending their engineering capacity.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need ongoing software maintenance, help with an application problem, a dedicated development
              team, or additional developers to work alongside your staff, we can discuss an approach that fits your
              requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We support businesses looking to improve existing software, manage technical changes, and continue
              development without having to build every capability in-house.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your software support requirements with ClickMasters. Start with a{' '}
              <Link
                href="/contact"
                className="font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white transition-colors"
              >
                paid discovery phase
              </Link>{' '}
              so we can understand your application, priorities, and technical needs.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Us</H2>
            <P>
              ClickMasters is a London-based{' '}
              <Link href="/software-development" className={linkClass}>
                software development company
              </Link>{' '}
              working with businesses across the UK. We design, build, and support software solutions for different
              business needs, from{' '}
              <Link href="/web-development" className={linkClass}>
                web and mobile applications
              </Link>{' '}
              to integrations and{' '}
              <Link href="/artificial-intelligence-ai" className={linkClass}>
                AI-powered tools
              </Link>
              .
            </P>
            <P>
              With 10+ years of experience, 200+ projects delivered, 50+ clients served, and experience across 12+
              industries, we understand that software needs attention beyond its initial launch. Applications may need
              updates, fixes, new features, and changes as business requirements develop.
            </P>
            <P>
              Our aim is to help customers make informed technical decisions and find a practical way to maintain or
              extend their software. We can discuss requirements through remote meetings.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Services</H2>
            <P>
              Our services cover the ongoing maintenance of existing applications, technical problem-solving, and
              additional software development capacity. The right approach depends on your software, internal resources,
              and the work you need completed.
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
                {s.intro.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
                {s.lead && <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>}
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
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Us</H2>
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
          <H2>Our Process</H2>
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

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>FAQs</H2>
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
    </main>
  );
}
