// components/landing/sub-services/CicdPipelineSetupPage.jsx
// Dedicated content for /cloud-and-devops/cicd-pipeline-setup
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const CICD_PIPELINE_SETUP_SLUG = 'cicd-pipeline-setup';
export const CICD_PIPELINE_SETUP_META_TITLE = 'CI/CD Pipeline Setup Services UK | Clickmasters';
export const CICD_PIPELINE_SETUP_META_DESCRIPTION =
  'CI/CD pipeline setup services for UK businesses. Automated builds, testing, security controls and deployment workflows from Clickmasters.';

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
export const cicdPipelineSetupFaqs = [
  {
    number: '1.',
    question: 'What is included in CI/CD pipeline setup?',
    answer: [
      'CI/CD pipeline setup can include repository integration, automated builds, testing, security checks, deployment configuration, environment controls and release validation. The exact scope depends on your application and existing development workflow.',
    ],
  },
  {
    number: '2.',
    question: 'How much does CI/CD pipeline setup cost in the UK?',
    answer: [
      'The cost depends on the number of repositories, application complexity, CI/CD platform, testing requirements, hosting environment and deployment controls. We use a paid discovery process to understand the requirements and define the project scope. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '3.',
    question: 'How long does it take to implement a CI/CD pipeline?',
    answer: [
      'The implementation time depends on the application, existing infrastructure, test coverage, number of environments and required integrations. A straightforward pipeline will usually involve less work than a multi-service application with complex deployment requirements. We confirm the expected timeline after reviewing the scope.',
    ],
  },
  {
    number: '4.',
    question: 'Can you set up a CI/CD pipeline for an existing application?',
    answer: [
      'Yes. We can review an existing application and its release process, then configure a pipeline around its repositories, build requirements, tests and hosting environment. The work can also include improving an existing pipeline rather than replacing it.',
    ],
  },
  {
    number: '5.',
    question: 'Which CI/CD platforms and tools can you work with?',
    answer: [
      'The technologies listed for our CI/CD and cloud engineering work include Jenkins, GitHub Actions, GitLab CI, CircleCI, AWS, Azure, Google Cloud, Docker and Kubernetes. The selection depends on your existing technology stack and project requirements.',
    ],
  },
  {
    number: '6.',
    question: 'How do you secure a CI/CD pipeline?',
    answer: [
      "Security measures can include restricted permissions, secure secrets management, protected branches, dependency scanning, code checks and controlled production deployments. We select suitable controls based on the application's architecture and security requirements.",
    ],
  },
  {
    number: '7.',
    question: 'Can you fix a CI/CD pipeline that keeps failing or running slowly?',
    answer: [
      'We can review pipeline configuration, build logs, dependencies, test execution, runner resources and deployment steps to identify potential causes. Improvements may include correcting configuration errors, reducing unnecessary jobs, improving caching or adjusting parallel execution.',
    ],
  },
  {
    number: '8.',
    question: 'Will our team retain access to the CI/CD pipeline after implementation?',
    answer: [
      'The agreed handover can include access to the configured repositories and pipeline environments, workflow configuration, technical documentation and relevant operating instructions. Access and responsibilities are agreed as part of the project scope.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const cicdPipelineSetupFaqSchemaItems = cicdPipelineSetupFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of blocks rendered in order:
// { p } paragraph (rich text allowed) or { list } bullet list.
const services = [
  {
    title: 'CI/CD Pipeline Design and Setup',
    blocks: [
      {
        p: 'A reliable pipeline starts with a design that fits your software and development process. We review how your team manages code, builds applications and prepares releases before defining the pipeline stages.',
      },
      { p: 'This can include:' },
      {
        list: [
          'Reviewing repositories, branching strategies and existing workflows.',
          'Defining build, testing and deployment stages.',
          'Selecting suitable CI/CD tools and pipeline triggers.',
          'Configuring development, staging and production environments.',
          'Creating pipeline configuration files and reusable workflow components.',
          'Establishing release approvals and environment permissions.',
        ],
      },
      {
        p: 'The result is a structured workflow that gives your team a consistent way to move code changes through the delivery process.',
      },
    ],
  },
  {
    title: 'CI/CD Pipeline Implementation',
    blocks: [
      {
        p: "If your business needs a working automated delivery process, we can implement the pipeline around your application's requirements. This includes connecting source control, build tools, automated checks and deployment environments.",
      },
      { p: 'Implementation activities can include:' },
      {
        list: [
          'Connecting Git repositories to the CI/CD platform.',
          'Configuring automated builds when code is committed or merged.',
          'Managing dependencies and build artefacts.',
          'Running suitable automated tests during pipeline execution.',
          'Setting up deployment jobs for the required environments.',
          'Validating successful builds and releases.',
        ],
      },
      {
        p: 'We can work with existing development workflows where suitable, helping your team adopt automation without unnecessary changes to its wider engineering process.',
      },
    ],
  },
  {
    title: 'Automated Build and Testing Integration',
    blocks: [
      {
        p: 'Manual builds and inconsistent testing can allow errors to reach later stages of development. We configure build and testing steps so that suitable checks run as part of the pipeline.',
      },
      { p: 'Depending on the application, this can include:' },
      {
        list: [
          'Automated compilation and application builds.',
          'Unit and integration test execution.',
          'API and functional testing.',
          'Code quality and static analysis checks.',
          'Dependency and security scanning.',
          'Test reports and build failure notifications.',
        ],
      },
      {
        p: "The checks are selected according to the application's architecture and available test coverage. A pipeline can automate existing tests, while improvements to the test suite can be scoped separately where needed.",
      },
    ],
  },
  {
    title: 'Deployment Automation and Release Management',
    blocks: [
      {
        p: 'Manual deployment steps can lead to inconsistent configurations and avoidable release errors. Deployment automation helps teams follow a repeatable process when moving approved changes between environments.',
      },
      { p: 'We can configure:' },
      {
        list: [
          'Automated deployments to development and staging environments.',
          'Controlled production deployment workflows.',
          'Environment-specific configuration.',
          'Manual approval steps where required.',
          'Post-deployment smoke tests and health checks.',
          'Deployment logs and release records.',
          'Rollback procedures appropriate to the application.',
        ],
      },
      {
        p: 'The deployment strategy depends on the hosting environment and the level of release control your business needs.',
      },
    ],
  },
  {
    title: 'CI/CD Pipeline Security',
    blocks: [
      {
        p: 'Pipeline security matters because automated workflows can access source code, cloud environments, deployment credentials and software artefacts. These access points need appropriate protection.',
      },
      { p: 'Security measures can include:' },
      {
        list: [
          'Secure storage and handling of secrets.',
          'Restricted permissions for pipeline jobs and users.',
          'Protected branches and deployment environments.',
          'Dependency and container image scanning.',
          'Code security checks at suitable pipeline stages.',
          'Controlled access to production deployment.',
          'Logs that help trace pipeline and release activity.',
        ],
      },
      {
        p: 'We consider security as part of the pipeline design rather than treating it as a final deployment task.',
      },
    ],
  },
  {
    title: 'CI/CD Pipeline Audit and Optimisation',
    blocks: [
      {
        p: 'An existing pipeline may be slow, unreliable, expensive to run or difficult for developers to maintain. A review can help identify where improvements are needed before changes are made.',
      },
      { p: 'Depending on the project, an audit can examine:' },
      {
        list: [
          'Build failures and recurring pipeline errors.',
          'Slow jobs and unnecessary execution steps.',
          'Test duration and unreliable test behaviour.',
          'Build caching and parallel job opportunities.',
          'Runner or build-agent resource usage.',
          'Repeated workflows across repositories.',
          'Deployment permissions and security gaps.',
          'Artefact storage and retention practices.',
        ],
      },
      {
        p: 'The findings can be used to prioritise practical changes. The aim is to improve pipeline reliability, maintainability and resource use without adding unnecessary complexity.',
      },
    ],
  },
  {
    title: 'Cloud and Container Deployment Integration',
    blocks: [
      {
        p: "CI/CD pipelines often connect application delivery with cloud infrastructure and container platforms. We can configure these integrations where they are part of the project's requirements.",
      },
      { p: 'Relevant technologies include:' },
      {
        list: [
          'Cloud platforms: Amazon Web Services (AWS), Microsoft Azure and Google Cloud.',
          'CI/CD tools: Jenkins, GitHub Actions, GitLab CI and CircleCI.',
          'Containers: Docker and Kubernetes.',
          'Infrastructure automation: Terraform and Ansible.',
          'Monitoring: Grafana and Prometheus.',
        ],
      },
      {
        p: [
          'The selection of tools depends on your existing environment, application architecture and deployment needs. For related requirements, explore our ',
          { text: 'Cloud and DevOps', href: `${SITE}/cloud-and-devops` },
          ' services, ',
          { text: 'DevOps Services', href: `${SITE}/cloud-and-devops/devops-services` },
          ', ',
          { text: 'Containerization', href: `${SITE}/cloud-and-devops/containerization` },
          ' and ',
          { text: 'Infrastructure as Code', href: `${SITE}/cloud-and-devops/infrastructure-as-code` },
          '.',
        ],
      },
    ],
  },
];

const reasons = [
  {
    title: 'Designed Around Your Application',
    text: [
      'Every application has different build requirements, dependencies and deployment environments. We consider your existing architecture and development workflow before recommending a pipeline approach.',
    ],
  },
  {
    title: 'Practical Engineering Decisions',
    text: [
      'We focus on the stages and controls your software actually needs. This helps avoid unnecessary tools, complex workflows and automation that adds little value to your delivery process.',
    ],
  },
  {
    title: 'Clear Communication and Project Visibility',
    text: [
      'You receive clear information about the agreed scope, implementation activities and progress. We discuss technical decisions and review the pipeline as the work moves forward.',
    ],
  },
  {
    title: 'Security and Release Control',
    text: [
      "We consider repository permissions, deployment credentials, environment separation and release approvals as part of the implementation. The controls are selected to suit your application's risks and requirements.",
    ],
  },
  {
    title: 'Documentation and Knowledge Transfer',
    text: [
      'A pipeline should be understandable and maintainable after implementation. We provide agreed technical documentation and explain how the configured workflows operate so your team can work with them.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Technical Review',
    text: [
      'We discuss your application, repositories, current release process, hosting environment and delivery challenges. If you already have a pipeline, we review its configuration and identify areas that need attention. Discovery is a paid engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Pipeline Planning and Design',
    text: [
      'We define the pipeline stages, tools, environments, testing requirements and deployment controls. We also agree on the implementation scope and expected deliverables before development begins.',
    ],
  },
  {
    title: '3. Pipeline Configuration and Implementation',
    text: [
      'We configure the selected CI/CD platform, connect the required repositories and implement build, test and deployment workflows. Where needed, we also configure environment variables, secrets and access permissions.',
    ],
  },
  {
    title: '4. Testing and Validation',
    text: [
      'We run the pipeline against the agreed workflows and check that builds, tests and deployment steps behave as expected. We address identified configuration issues and validate the release process in the relevant environments.',
    ],
  },
  {
    title: '5. Deployment and Handover',
    text: [
      'We complete the agreed deployment setup, provide documentation and review the pipeline with your team. Any ongoing optimisation or support can be discussed as a separate requirement.',
    ],
  },
];

const experience = ['200+ Projects.', '50+ Clients.', '10+ Years.', '12+ Industries.'];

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

export default function CicdPipelineSetupPage() {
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
              CI/CD Pipeline Setup Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Manual builds, inconsistent testing and risky deployments can slow down software delivery. Clickmasters
              provides CI/CD pipeline setup services to help UK businesses automate how they build, test and release
              software.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We design and implement continuous integration and continuous delivery pipelines around your
              application, development workflow and hosting environment. This can include automated builds, code
              checks, testing, security controls and deployment workflows, helping your team release changes with
              greater consistency and control.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a new CI/CD pipeline or want to improve an existing setup, we can help you choose a
              suitable approach for your software and team.
            </p>
            <div className="mt-8 space-y-2 font-body text-lg leading-8 text-white">
              <p>
                Discuss your CI/CD requirements:{' '}
                <Link href={`${SITE}/contact`} className={heroLinkClass}>
                  Contact Clickmasters
                </Link>
              </p>
              <p>Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk</p>
              <p>Phone: +44 7988 576086</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a software development company with experience delivering applications and technology
              solutions across different business sectors. Our work covers software engineering, cloud environments,
              application architecture and related development services.
            </P>
            <P>
              We bring this experience into CI/CD pipeline projects by considering how your application is built,
              tested, deployed and maintained. Rather than applying the same configuration to every project, we
              consider your existing codebase, tools, infrastructure, security requirements and release process.
            </P>
            <P className="font-heading font-semibold text-primary">Our experience:</P>
            <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              {experience.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white p-5 text-center font-heading text-lg font-bold text-primary shadow-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our CI/CD Pipeline Setup Services</H2>
          <P className="max-w-5xl">
            We provide CI/CD pipeline setup and implementation to help development teams move from manual release
            tasks to repeatable, automated workflows. The scope depends on your application, existing infrastructure
            and delivery requirements.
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
          <H2>Why Choose Clickmasters for CI/CD Pipeline Setup?</H2>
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
          <H2>Our CI/CD Pipeline Setup Process</H2>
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
            {cicdPipelineSetupFaqs.map((f, i) => (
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
