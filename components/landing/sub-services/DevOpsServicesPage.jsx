// components/landing/sub-services/DevOpsServicesPage.jsx
// Dedicated content for /cloud-and-devops/devops-services
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const DEVOPS_SERVICES_SLUG = 'devops-services';
export const DEVOPS_SERVICES_META_TITLE = 'DevOps Services UK | Clickmasters';
export const DEVOPS_SERVICES_META_DESCRIPTION =
  'DevOps services for UK businesses. CI/CD pipelines, infrastructure automation, cloud configuration and monitoring from Clickmasters. Paid discovery available.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Rich text: an array of plain strings and { text, href } link segments.
function Rich({ parts, className = linkClass }) {
  if (typeof parts === 'string') return parts;
  return parts.map((part, i) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Link key={i} href={part.href} className={className}>
        {part.text}
      </Link>
    )
  );
}

// Visible FAQs (numbered as supplied). Each answer is a list of paragraphs.
// The FAQPage schema uses the same questions and answers without the list number.
export const devOpsServicesFaqs = [
  {
    number: '1.',
    question: 'What are DevOps services?',
    answer: [
      'DevOps services help businesses improve the way software is developed, tested, deployed and maintained. They can include DevOps consulting, CI/CD pipelines, infrastructure automation, cloud configuration, monitoring, security integration and reliability engineering.',
    ],
  },
  {
    number: '2.',
    question: 'What is included in DevOps consulting services?',
    answer: [
      'DevOps consulting can include reviewing your infrastructure, development workflows, deployment pipelines, monitoring and security controls. The findings are used to recommend improvements based on your technical environment and business requirements.',
    ],
  },
  {
    number: '3.',
    question: 'How much do DevOps services cost in the UK?',
    answer: [
      'The cost depends on the work involved, existing infrastructure, tools, application complexity and level of support required. We discuss your requirements during paid discovery and provide a project scope and cost proposal. If you proceed, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between DevOps consulting and managed DevOps services?',
    answer: [
      'DevOps consulting focuses on assessing systems and recommending improvements. Managed DevOps services involve an agreed level of ongoing responsibility for infrastructure, deployment workflows or operational tasks. The scope and support arrangements should be clearly defined before work begins.',
    ],
  },
  {
    number: '5.',
    question: 'Which cloud platforms and DevOps tools do you support?',
    answer: [
      'Relevant technologies include AWS, Microsoft Azure, Google Cloud, Docker, Kubernetes, Terraform, Ansible, GitHub Actions, GitLab CI, Jenkins, Prometheus and Grafana. The tools selected depend on your existing systems and project requirements.',
    ],
  },
  {
    number: '6.',
    question: 'What is the difference between DevOps and DevSecOps?',
    answer: [
      'DevOps brings development and operations practices together to improve software delivery and system operation. DevSecOps builds security checks and controls into those workflows, including code scanning, dependency checks, secrets management and infrastructure security reviews.',
    ],
  },
  {
    number: '7.',
    question: 'Can you improve our existing infrastructure without rebuilding everything?',
    answer: [
      'Yes. DevOps improvements can often be introduced into an existing environment. We first assess the current infrastructure and identify changes that can improve deployment, automation, security or monitoring without requiring an unnecessary rebuild.',
    ],
  },
  {
    number: '8.',
    question: 'Can you work with our existing development and IT teams?',
    answer: [
      "Yes. DevOps work can be planned around your existing developers, engineers and IT staff. We agree responsibilities, access requirements, communication and handover arrangements so the work fits your team's existing processes.",
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const devOpsServicesFaqSchemaItems = devOpsServicesFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of blocks rendered in order:
// { p } paragraph (rich text allowed) or { list } bullet list.
const services = [
  {
    title: 'DevOps Consulting and Assessment',
    blocks: [
      {
        p: 'Our DevOps consulting services help you understand where your current delivery process needs improvement. We review your infrastructure, tools and workflows before recommending practical changes.',
      },
      { p: 'An assessment may cover:' },
      {
        list: [
          'Existing development and deployment workflows.',
          'CI/CD pipeline performance and failure points.',
          'Cloud infrastructure and environment configuration.',
          'Monitoring, logging and incident management.',
          'Security controls and access permissions.',
          'Opportunities for automation and cost optimisation.',
        ],
      },
      { p: 'You receive clear recommendations that can guide implementation and future improvements.' },
    ],
  },
  {
    title: 'CI/CD Pipeline Implementation',
    blocks: [
      {
        p: [
          'Manual releases can create delays and make deployments harder to repeat. We implement Continuous Integration and Continuous Delivery (CI/CD) pipelines to automate key stages of software delivery. Learn more about our ',
          { text: 'CI/CD Pipeline Setup', href: `${SITE}/cloud-and-devops/cicd-pipeline-setup` },
          '.',
        ],
      },
      { p: 'Depending on your application, this can include:' },
      {
        list: [
          'Source control workflows using Git.',
          'Automated builds and dependency checks.',
          'Unit, integration and regression testing.',
          'Code and container security scanning.',
          'Automated Docker image creation.',
          'Staging deployment and smoke testing.',
          'Production approval controls and deployment validation.',
          'Rollback procedures for failed releases.',
        ],
      },
      {
        p: 'We work with tools such as GitHub Actions, GitLab CI, Jenkins, CircleCI and Azure Pipelines where they suit the project.',
      },
    ],
  },
  {
    title: 'Cloud DevOps Services: AWS, Azure and Google Cloud',
    blocks: [
      {
        p: 'Cloud environments need careful configuration to support application performance, security and future growth. Our cloud DevOps services help businesses automate and manage the infrastructure behind their software.',
      },
      { p: 'Work can include:' },
      {
        list: [
          'AWS, Microsoft Azure and Google Cloud environment configuration.',
          'Compute, storage, networking and database setup.',
          'Identity and access management.',
          'Environment separation for development, testing and production.',
          'Deployment automation and cloud resource management.',
          'Backup planning and recovery configuration.',
          'Monitoring and cloud cost visibility.',
        ],
      },
      {
        p: 'We consider your existing architecture and application needs before recommending changes. The aim is to improve the environment without introducing tools or services that your team does not need.',
      },
    ],
  },
  {
    title: 'Infrastructure as Code and Automation',
    blocks: [
      {
        p: [
          'Infrastructure as Code (IaC) allows infrastructure to be defined, reviewed and managed through version-controlled configuration rather than relying on manual setup. Our ',
          { text: 'Infrastructure as Code', href: `${SITE}/cloud-and-devops/infrastructure-as-code` },
          ' services help make infrastructure changes more consistent and easier to maintain.',
        ],
      },
      { p: 'We use automation to support activities such as:' },
      {
        list: [
          'Terraform-based infrastructure provisioning.',
          'Ansible configuration management.',
          'Reusable infrastructure modules.',
          'Automated environment creation.',
          'Configuration and infrastructure change reviews.',
          'Detection of configuration drift.',
          'Automated patching and scheduled maintenance tasks.',
          'Backup verification and operational checks.',
        ],
      },
      {
        p: 'This approach helps reduce manual errors and makes it easier to reproduce environments across development, testing and production.',
      },
    ],
  },
  {
    title: 'DevSecOps and Pipeline Security',
    blocks: [
      {
        p: 'Security needs to be considered throughout software development and deployment, not added only after an application is built. Our DevSecOps approach integrates suitable security checks into engineering workflows.',
      },
      { p: 'Depending on the project, this can include:' },
      {
        list: [
          'Static code and dependency scanning.',
          'Container image vulnerability checks.',
          'Secrets management and secure credential handling.',
          'Access controls and least-privilege permissions.',
          'Infrastructure configuration reviews.',
          'Security checks within CI/CD pipelines.',
          'Separation of production and non-production environments.',
          'Audit trails for infrastructure and deployment changes.',
        ],
      },
      {
        p: 'We consider relevant security requirements, including UK GDPR where personal data is involved. Controls are selected according to the application, infrastructure and risks involved.',
      },
    ],
  },
  {
    title: 'Containerisation and Kubernetes',
    blocks: [
      {
        p: [
          'Containers help package applications with their dependencies so they can run more consistently across environments. We help businesses use container technology where it supports their deployment and infrastructure needs. Find out more about our ',
          { text: 'Containerization', href: `${SITE}/cloud-and-devops/containerization` },
          ' services.',
        ],
      },
      { p: 'Our work can include:' },
      {
        list: [
          'Docker application containerisation.',
          'Docker image build and deployment workflows.',
          'Container registry configuration.',
          'Kubernetes deployment and configuration.',
          'Helm-based application packaging.',
          'Container monitoring and resource management.',
          'Environment and deployment configuration.',
        ],
      },
      {
        p: 'Kubernetes is not necessary for every application. We assess the scale and operational needs of your system before recommending container orchestration.',
      },
    ],
  },
  {
    title: 'Monitoring, Observability and Incident Response',
    blocks: [
      {
        p: 'A successful deployment does not guarantee that an application will continue to work as expected. Monitoring and observability help teams identify problems, understand system behaviour and respond to incidents.',
      },
      { p: 'We can configure:' },
      {
        list: [
          'Prometheus metrics collection.',
          'Grafana dashboards and visual reporting.',
          'Centralised application and infrastructure logs.',
          'Error tracking with tools such as Sentry.',
          'Alerting for relevant service conditions.',
          'Application performance monitoring.',
          'Runbooks for common operational issues.',
          'Incident investigation and root-cause analysis.',
        ],
      },
      {
        p: 'Metrics, logs and distributed traces provide different views of application behaviour. Used together, they help engineering teams investigate issues more effectively.',
      },
    ],
  },
  {
    title: 'Site Reliability Engineering and DevOps Support',
    blocks: [
      {
        p: 'Site Reliability Engineering (SRE) applies engineering practices to improve the reliability and operation of software systems. We help businesses introduce suitable reliability practices as their applications and infrastructure become more demanding.',
      },
      { p: 'This can include:' },
      {
        list: [
          'Defining Service Level Indicators (SLIs) and Service Level Objectives (SLOs).',
          'Establishing error budgets where appropriate.',
          'Reviewing availability, latency and error rates.',
          'Reducing repetitive operational work, known as toil.',
          'Creating incident response procedures and runbooks.',
          'Conducting blameless post-incident reviews.',
          'Reviewing deployment and recovery performance.',
        ],
      },
      {
        p: 'Where ongoing DevOps support or managed services are required, responsibilities, access, support hours and escalation arrangements are agreed as part of the engagement.',
      },
    ],
  },
];

const reasons = [
  {
    title: 'Engineering That Considers the Whole Application',
    text: [
      'DevOps decisions affect application code, infrastructure, databases, security and operations. Our software engineering background helps us consider how these parts work together rather than treating deployment as an isolated task.',
    ],
  },
  {
    title: 'Solutions Based on Your Existing Environment',
    text: [
      'You may already have cloud infrastructure, development tools and deployment workflows in place. We assess what is useful before recommending changes, so you do not have to replace working systems without a clear reason.',
    ],
  },
  {
    title: 'Practical Automation',
    text: [
      'Automation should solve real problems. We focus on repeatable deployments, reliable infrastructure changes, useful monitoring and reduced manual work rather than adding tools for their own sake.',
    ],
  },
  {
    title: 'Security and Reliability in the Delivery Process',
    text: [
      'We consider access controls, secrets, testing, deployment approvals and monitoring as part of the engineering approach. This helps make security and reliability part of everyday delivery.',
    ],
  },
  {
    title: 'Clear Documentation and Knowledge Transfer',
    text: [
      'Your team needs to understand how its systems are built, deployed and maintained. We place importance on configuration documentation, deployment instructions and relevant operational procedures.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: [
      'We begin by understanding your application, infrastructure, development team and business goals. We discuss current problems, technical requirements and the improvements you want to make.',
      'Discovery is a paid engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. DevOps Assessment and Planning',
    text: [
      'We review the relevant infrastructure, CI/CD workflows, deployment process, monitoring and security controls. We then identify the main issues and agree on a practical implementation plan.',
    ],
  },
  {
    title: '3. Architecture and Implementation',
    text: [
      'We configure the agreed tools, infrastructure and workflows. This may involve building CI/CD pipelines, introducing Infrastructure as Code, improving cloud configuration or setting up monitoring and security checks.',
    ],
  },
  {
    title: '4. Testing and Validation',
    text: [
      'We test the implementation against the agreed requirements. This can include pipeline testing, deployment validation, infrastructure checks, security scanning, monitoring tests and recovery procedures.',
    ],
  },
  {
    title: '5. Handover and Further Support',
    text: [
      'We provide the agreed documentation and explain how the implemented workflows operate. If ongoing support is required, we agree on its scope, responsibilities and service arrangements separately.',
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

function Bullets({ items, className = 'text-slate-600 marker:text-accent' }) {
  return (
    <ul className={`mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Blocks({ blocks }) {
  return blocks.map((b, i) =>
    b.list ? (
      <Bullets key={i} items={b.list} />
    ) : (
      <p key={i} className={cardText}>
        <Rich parts={b.p} />
      </p>
    )
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function DevOpsServicesPage() {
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
              DevOps Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides DevOps services to UK businesses that want to release software more reliably,
              automate infrastructure and improve the way their applications run. We help development teams reduce
              manual deployment work, improve cloud environments and build secure, repeatable delivery processes.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are setting up your first CI/CD pipeline, improving an existing cloud platform or addressing
              production reliability issues, we can help you plan and implement the right engineering improvements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our work can include DevOps consulting, CI/CD implementation, infrastructure automation, cloud
              configuration, monitoring, security controls and Site Reliability Engineering (SRE) practices. Explore
              our{' '}
              <Link href={`${SITE}/cloud-and-devops`} className={heroLinkClass}>
                Cloud and DevOps
              </Link>{' '}
              services to learn more.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Need help improving your DevOps environment? Contact our team at
              sales@clickmasterssoftwaredevelopmentcompany.co.uk or +44 7988 576086, or visit our{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                Contact page
              </Link>{' '}
              to discuss your requirements.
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
              Clickmasters is a software development company providing engineering services to businesses across
              different industries. Our experience includes building software platforms, integrating systems and
              developing solutions that support business operations.
            </P>
            <P>
              We bring this engineering knowledge into DevOps projects, helping teams consider application requirements
              alongside infrastructure, deployment, testing and ongoing maintenance.
            </P>
            <P className="font-heading font-semibold text-primary">
              200+ Projects, 50+ Clients, 10+ Years and 12+ Industries
            </P>
            <P>
              Our approach focuses on practical solutions that fit the customer&apos;s existing systems, team structure
              and technical goals.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our DevOps Services</H2>
          <P className="max-w-5xl">
            We provide DevOps consulting and engineering services to help businesses improve their development
            workflows, cloud infrastructure and production operations. The exact scope depends on your current
            environment and the problems you need to solve.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Blocks blocks={s.blocks} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters?</H2>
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
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our DevOps Process</H2>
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

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {devOpsServicesFaqs.map((f, i) => (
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
