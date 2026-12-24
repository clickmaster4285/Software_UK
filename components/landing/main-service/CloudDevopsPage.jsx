// components/landing/main-service/CloudDevopsPage.jsx
// Dedicated content for /cloud-and-devops (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const CLOUD_DEVOPS_META_TITLE = 'Cloud DevOps Services UK | ClickMasters';
export const CLOUD_DEVOPS_META_DESCRIPTION =
  'ClickMasters provides Cloud DevOps services in the UK, including cloud migration, CI/CD pipelines, infrastructure automation and monitoring.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const cloudDevopsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops',
      name: 'Cloud DevOps Services UK | ClickMasters',
      description:
        'ClickMasters provides Cloud DevOps services in the UK, including cloud migration, CI/CD pipelines, infrastructure automation and monitoring.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops#service',
      name: 'Cloud DevOps Services',
      serviceType: 'Cloud DevOps Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops',
      description:
        'ClickMasters provides Cloud DevOps services in the UK, including cloud migration, CI/CD pipelines, infrastructure automation and monitoring.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Cloud DevOps Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cloud Architecture and Migration' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'DevOps Consulting and CI/CD Pipelines' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Infrastructure as Code and Containerisation' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cloud Cost Management and Optimisation' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Cloud Monitoring, Reliability and Operations' },
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops#breadcrumb',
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
          name: 'Cloud DevOps Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cloud-and-devops#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What are Cloud DevOps Services?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cloud DevOps Services combine cloud infrastructure work with practices that help teams build, test, deploy and operate software. They can include cloud architecture, migration, CI/CD pipelines, infrastructure automation, monitoring and operational improvements.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which cloud platforms do you work with?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The technologies listed by ClickMasters include Amazon Web Services (AWS), Microsoft Azure and Google Cloud. The appropriate platform depends on your application, existing systems, integrations, security requirements and budget.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you migrate an existing application to the cloud?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Cloud migration is included in our published service offering. The approach depends on the application's architecture, dependencies, data, performance needs and acceptable disruption. An initial assessment helps establish a suitable migration plan.",
          },
        },
        {
          '@type': 'Question',
          name: 'Can cloud infrastructure costs be reduced?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A cloud cost review can identify underused resources, unsuitable resource sizes, unnecessary running environments and storage or usage patterns that need attention. Any potential savings depend on the current environment and the changes that are practical.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you approach cloud security?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Security requirements are considered alongside architecture and configuration. Relevant areas include identity and access management, permissions, secure configuration, application security, monitoring and data protection. The exact controls depend on the cloud services and the information being processed.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does a Cloud DevOps project take?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Timing depends on the work involved. A pipeline improvement may have a different scope from a cloud migration or infrastructure redesign. We review the existing environment and requirements before proposing a project timeline.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do Cloud DevOps services cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Costs depend on the cloud platform, infrastructure, application complexity, migration requirements, automation, security needs and ongoing support scope. ClickMasters uses a paid discovery phase to understand the requirements before preparing a project proposal.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the software developed for my project?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You own the software we build for you, subject to the agreed project terms. Third-party software, libraries and external services may have separate licence terms.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// `intro` / `outro` entries are paragraphs; `lead` is the line introducing the bullet list.
// Bullet items are either plain strings or { label, text } (label rendered bold).
const services = [
  {
    title: 'Cloud Architecture and Migration',
    intro: [
      'A cloud environment should fit the application, workload, security needs and budget. We help plan cloud architecture and migration approaches for new and existing systems.',
    ],
    lead: 'Depending on your requirements, this work can include:',
    items: [
      {
        label: 'Cloud architecture',
        text: 'Plan infrastructure, networking, compute, storage and database requirements.',
      },
      {
        label: 'Cloud platform selection',
        text: 'Assess AWS, Microsoft Azure and Google Cloud against your application and business needs.',
      },
      {
        label: 'Cloud migration',
        text: 'Plan moves from on-premises infrastructure or existing hosting to a suitable cloud environment.',
      },
      {
        label: 'Migration approaches',
        text: 'Consider rehosting (moving an application with few changes), replatforming (moving it with selected technical changes) or re-architecting (redesigning how it is built), based on application dependencies and the expected benefits.',
      },
      {
        label: 'Hybrid and multi-cloud environments',
        text: 'Assess whether a combination of cloud and existing infrastructure is appropriate.',
      },
      {
        label: 'Migration validation',
        text: 'Plan application, integration and performance checks before and after migration.',
      },
    ],
    outro: [
      'The right migration approach depends on the system. Moving an application without changing its architecture may be suitable in some cases, while others may benefit from modernisation.',
    ],
  },
  {
    title: 'DevOps Consulting and CI/CD Pipelines',
    intro: [
      'Manual releases can make software delivery slow and difficult to repeat. DevOps practices and Continuous Integration/Continuous Delivery (CI/CD) — a process that checks code changes, runs tests and prepares or releases software updates — help organise the steps between a code change and a production release.',
    ],
    lead: 'Our published DevOps capabilities include GitHub Actions and deployment automation. Depending on the project, pipeline work can cover:',
    items: [
      { label: 'Continuous Integration', text: 'Run code checks and tests when changes are submitted.' },
      { label: 'Build automation', text: 'Create consistent application builds and deployment packages.' },
      {
        label: 'Automated testing',
        text: 'Include relevant unit, integration and smoke tests (quick checks that confirm key application functions work) in the delivery workflow.',
      },
      {
        label: 'Deployment pipelines',
        text: 'Organise releases across development, staging and production environments.',
      },
      { label: 'Release controls', text: 'Use reviews or approvals before production changes.' },
      { label: 'Rollback planning', text: 'Prepare a way to respond when a deployment causes an issue.' },
    ],
    outro: [
      'A well-planned pipeline can reduce repetitive manual work and make releases easier to review. It does not remove the need for testing, approval or engineering oversight.',
    ],
  },
  {
    title: 'Infrastructure as Code and Containerisation',
    intro: [
      'Infrastructure changes can become difficult to track when environments rely on manual configuration. Infrastructure as Code (IaC) helps define infrastructure through version-controlled files so that environments can be created and updated more consistently.',
    ],
    lead: 'Our listed technologies include Terraform, Docker and Kubernetes. Relevant activities may include:',
    items: [
      { label: 'Infrastructure as Code', text: 'Define and manage cloud resources through reusable configuration.' },
      {
        label: 'Environment management',
        text: 'Keep development, testing and production environments more consistent.',
      },
      { label: 'Containerisation', text: 'Package applications and their dependencies using Docker.' },
      {
        label: 'Container orchestration',
        text: "Use Kubernetes where the application's scale and architecture justify it.",
      },
      {
        label: 'Configuration management',
        text: 'Make infrastructure changes easier to review, reproduce and maintain.',
      },
      {
        label: 'Deployment consistency',
        text: 'Reduce differences between development and production environments.',
      },
    ],
    outro: [
      'Not every application needs Kubernetes or a complex container platform. We consider the operational needs of the system before choosing an architecture.',
    ],
  },
  {
    title: 'Cloud Cost Management and Optimisation',
    intro: [
      'Cloud costs can become difficult to predict when resources are poorly sized, environments remain active unnecessarily or usage is not reviewed.',
    ],
    lead: 'Cloud cost optimisation examines how infrastructure is being used and where spending can be better aligned with application requirements. Depending on the environment, this can include:',
    items: [
      'Reviewing compute and database resource usage.',
      'Identifying idle or underused infrastructure.',
      'Assessing storage requirements and data retention.',
      'Reviewing scaling settings and non-production environments.',
      'Examining cloud usage and cost reports.',
      'Considering capacity needs alongside performance and reliability.',
    ],
    outro: [
      'The goal is not simply to choose the cheapest resources. It is to make informed infrastructure decisions that balance cost, application performance and operational requirements.',
    ],
  },
  {
    title: 'Cloud Monitoring, Reliability and Operations',
    intro: [
      'A production application needs more than a successful deployment. Teams also need to understand how it behaves and how to respond when something goes wrong.',
    ],
    lead: 'Our published technology stack includes Prometheus and Grafana, alongside cloud monitoring and operational practices. Depending on the engagement, relevant work can include:',
    items: [
      {
        label: 'Monitoring and alerting',
        text: 'Track application and infrastructure indicators and identify conditions that need attention.',
      },
      {
        label: 'Logs and metrics',
        text: 'Use operational data to investigate errors, performance and resource use.',
      },
      {
        label: 'Site Reliability Engineering (SRE)',
        text: 'Define suitable service reliability objectives where the system and team are ready for them.',
      },
      {
        label: 'Incident response',
        text: 'Establish runbooks (written, step-by-step instructions for handling operational tasks and issues) and response steps for known operational issues.',
      },
      {
        label: 'Post-incident reviews',
        text: 'Examine causes and identify actions that can help prevent repeat problems.',
      },
      {
        label: 'Operational documentation',
        text: 'Record important configuration, procedures and recovery information.',
      },
    ],
    outro: [
      'Monitoring helps teams identify and investigate issues. It does not guarantee that outages will never happen. Reliability planning should also consider backup arrangements, recovery requirements and the responsibilities of everyone involved.',
    ],
  },
];

const reasons = [
  {
    title: 'Software and infrastructure considered together',
    text: 'Cloud decisions affect application design, integrations, performance and future development. Our software development background helps us consider the application as well as the infrastructure it depends on.',
  },
  {
    title: 'Technology selected around the requirement',
    text: 'AWS, Azure, Google Cloud, Docker and Kubernetes serve different needs. We consider the existing technology, workload and operational requirements rather than assuming that every project needs the same platform or tools.',
  },
  {
    title: 'Clearer delivery and release processes',
    text: 'CI/CD and infrastructure automation can make repeatable tasks easier to manage. We focus on suitable checks, deployment controls and documentation rather than adding automation without a clear purpose.',
  },
  {
    title: 'Cost and maintainability considered early',
    text: 'Infrastructure decisions affect ongoing spending and maintenance. We consider resource use, scaling, architecture and operational complexity as part of the wider solution.',
  },
  {
    title: 'Security considered throughout the work',
    text: 'Cloud security involves more than selecting a provider. Access, configuration, data protection, application security and operational monitoring all need attention. The approach should reflect the system and the information it handles.',
  },
];

const processSteps = [
  {
    title: '1. Requirements and Environment Review',
    text: 'We discuss your business goals, existing applications, infrastructure, integrations and current delivery challenges. This helps identify the work that needs attention and any important dependencies.',
  },
  {
    title: '2. Architecture and Delivery Planning',
    text: 'We assess suitable cloud platforms, infrastructure options, migration needs and DevOps improvements. You can review the proposed scope, priorities and delivery approach before implementation begins.',
  },
  {
    title: '3. Implementation and Configuration',
    text: 'The agreed work is carried out in stages. This may include cloud environment configuration, migration activities, infrastructure automation, containerisation or CI/CD pipeline development.',
  },
  {
    title: '4. Testing and Validation',
    text: 'We check the agreed application and infrastructure requirements. Depending on the project, this may include deployment checks, integration tests, performance checks, security-related reviews and operational validation.',
  },
  {
    title: '5. Handover and Next Steps',
    text: 'We review the completed work, relevant configuration and documentation, and explain the next steps. Any ongoing monitoring, maintenance or operational support must be agreed as part of the project scope.',
  },
];

const faqs = [
  {
    question: '1. What are Cloud DevOps Services?',
    answer:
      'Cloud DevOps Services combine cloud infrastructure work with practices that help teams build, test, deploy and operate software. They can include cloud architecture, migration, CI/CD pipelines, infrastructure automation, monitoring and operational improvements.',
  },
  {
    question: '2. Which cloud platforms do you work with?',
    answer:
      'The technologies listed by ClickMasters include Amazon Web Services (AWS), Microsoft Azure and Google Cloud. The appropriate platform depends on your application, existing systems, integrations, security requirements and budget.',
  },
  {
    question: '3. Can you migrate an existing application to the cloud?',
    answer:
      "Cloud migration is included in our published service offering. The approach depends on the application's architecture, dependencies, data, performance needs and acceptable disruption. An initial assessment helps establish a suitable migration plan.",
  },
  {
    question: '4. Can cloud infrastructure costs be reduced?',
    answer:
      'A cloud cost review can identify underused resources, unsuitable resource sizes, unnecessary running environments and storage or usage patterns that need attention. Any potential savings depend on the current environment and the changes that are practical.',
  },
  {
    question: '5. How do you approach cloud security?',
    answer:
      'Security requirements are considered alongside architecture and configuration. Relevant areas include identity and access management, permissions, secure configuration, application security, monitoring and data protection. The exact controls depend on the cloud services and the information being processed.',
  },
  {
    question: '6. How long does a Cloud DevOps project take?',
    answer:
      'Timing depends on the work involved. A pipeline improvement may have a different scope from a cloud migration or infrastructure redesign. We review the existing environment and requirements before proposing a project timeline.',
  },
  {
    question: '7. How much do Cloud DevOps services cost in the UK?',
    answer:
      'Costs depend on the cloud platform, infrastructure, application complexity, migration requirements, automation, security needs and ongoing support scope. ClickMasters uses a paid discovery phase to understand the requirements before preparing a project proposal.',
  },
  {
    question: '8. Who owns the software developed for my project?',
    answer:
      'You own the software we build for you, subject to the agreed project terms. Third-party software, libraries and external services may have separate licence terms.',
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

export default function CloudDevopsPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cloudDevopsSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Cloud DevOps Services</span>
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
              Cloud DevOps Services for Smarter, More Reliable Operations
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              Build and run business software with cloud infrastructure and more reliable delivery processes.
              ClickMasters provides Cloud DevOps services for UK businesses, covering cloud architecture, migration,
              deployment automation, infrastructure management and monitoring.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are moving an existing application to the cloud, improving a slow release process or
              planning infrastructure for a new software product, the right approach starts with your business and
              technical requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We help businesses plan and improve cloud environments using platforms and tools such as AWS, Microsoft
              Azure, Google Cloud, Terraform, GitHub Actions, Docker and Kubernetes, where appropriate to the project.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our aim is to make your systems easier to deploy, manage and maintain, while keeping security,
              performance and running costs in view.
            </p>
            <p className="mt-8 inline-block rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-body text-base md:text-lg text-white backdrop-blur-sm">
              Planning a cloud or DevOps project? Tell us about your current systems and requirements. We can discuss
              the right approach and arrange a paid discovery phase.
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
              ClickMasters is a London-based software development company working with businesses across the UK. We
              design, build and support software around business requirements, including the infrastructure and
              delivery processes needed to run it.
            </P>
            <P>
              Our experience includes 10+ years in software development, 200+ projects delivered, 50+ clients served
              and 12+ industries served. These are company-wide figures, not claims about Cloud DevOps projects alone.
            </P>
            <P>
              Our wider engineering work includes{' '}
              <Link href="/software-development" className={linkClass}>
                web and mobile applications and enterprise systems
              </Link>
              ,{' '}
              <Link href="/artificial-intelligence-ai" className={linkClass}>
                AI development
              </Link>
              ,{' '}
              <Link href="/software-development/api-development-integration" className={linkClass}>
                API development and integration
              </Link>{' '}
              and cloud-related development. This allows us to consider how infrastructure decisions affect the
              applications, integrations and users that depend on them.
            </P>
            <P>
              Project discussions can take place remotely. We work with you to understand your existing environment,
              technical priorities and plans before recommending a suitable approach.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Cloud DevOps Services</H2>
            <P>
              Cloud infrastructure provides the environment where applications run. DevOps practices help teams build,
              test, deploy and operate those applications in a more consistent way. ClickMasters brings these areas
              together through the following services.
            </P>
          </div>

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
                <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>
                <Bullets items={s.items} />
                {s.outro.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServiceHubLinks parentPath="/cloud-and-devops" />

      {/* Why Choose ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters</H2>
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

      {/* Case studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <div className="mt-10 max-w-5xl">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">GovTech Housing Benefits Digital Service</h3>
              <p className={cardText}>
                <strong className="text-primary">Challenge:</strong> A UK metropolitan local authority processing
                42,000 Housing Benefit claims per year needed to replace a legacy system with a cloud-based digital
                service.
              </p>
              <p className={cardText}>
                <strong className="text-primary">Solution:</strong> ClickMasters built the service on AWS cloud
                infrastructure (eu-west-2), integrating the Housing Benefit API, HMRC PAYE API and VOA Local Housing
                Allowance Rate API with GOV.UK One Login, GOV.UK Pay and GOV.UK Notify.
              </p>
              <p className={`${cardText} font-semibold text-primary`}>Reported results:</p>
              <Bullets
                items={[
                  'Processing time reduced from 28.4 to 11.2 days.',
                  'Digital completion 72.4%, compared with 38% for the legacy service.',
                  'Housing Benefit API 100% automated.',
                  'Local Housing Allowance accuracy: 99.8%.',
                  'Live at 24 weeks for £128,000 (under the £140,000 budget).',
                ]}
              />
              <p className={cardText}>
                This is a related example. It shows a live service running on AWS cloud infrastructure, rather than a
                standalone Cloud DevOps project.
              </p>
              <p className={cardText}>
                <strong className="text-primary">Case study:</strong>{' '}
                <Link href="/case-studies/govtech-housing-benefits-digital-service" className={linkClass}>
                  View GovTech Housing Benefits Digital Service
                </Link>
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">Discuss Your Cloud DevOps Project</h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Contact{' '}
            <Link
              href="/contact"
              className="font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors"
            >
              ClickMasters
            </Link>{' '}
            to arrange a paid discovery call.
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
