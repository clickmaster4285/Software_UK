// components/landing/sub-services/InfrastructureAsCodePage.jsx
// Dedicated content for /cloud-and-devops/infrastructure-as-code
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const INFRASTRUCTURE_AS_CODE_SLUG = 'infrastructure-as-code';
export const INFRASTRUCTURE_AS_CODE_META_TITLE = 'Infrastructure as Code Services UK | Clickmasters';
export const INFRASTRUCTURE_AS_CODE_META_DESCRIPTION =
  'Clickmasters provides Infrastructure as Code services for UK businesses using Terraform to manage cloud infrastructure in a clear and consistent way.';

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
export const infrastructureAsCodeFaqs = [
  {
    number: '1.',
    question: 'What are Infrastructure as Code services?',
    answer: [
      'They help businesses define and manage cloud infrastructure through code. This can include Terraform development, cloud setup, reusable modules, migration, testing and deployment workflows.',
    ],
  },
  {
    number: '2.',
    question: 'What are the benefits of Infrastructure as Code?',
    answer: [
      'It makes infrastructure easier to review, repeat and track. It can reduce manual setup and keep environments consistent.',
    ],
  },
  {
    number: '3.',
    question: 'Can you convert our existing cloud infrastructure into Terraform?',
    answer: [
      'Often, yes, if the resources support import. We first review the environment and check proposed changes before applying them.',
    ],
  },
  {
    number: '4.',
    question: 'Which Infrastructure as Code tools do you work with?',
    answer: ['Terraform is our main tool. We also work with Ansible for automation and configuration management.'],
  },
  {
    number: '5.',
    question: 'Can Infrastructure as Code manage AWS, Azure and Google Cloud?',
    answer: [
      'Yes. Terraform works with all three cloud platforms. The exact setup depends on your services and permissions.',
    ],
  },
  {
    number: '6.',
    question: 'How do you secure Terraform configurations and state files?',
    answer: ['We restrict access, protect credentials, keep secrets out of code, and treat state files as sensitive.'],
  },
  {
    number: '7.',
    question: 'How do you detect infrastructure drift?',
    answer: [
      'Terraform plans and checks can show where live resources differ from your code. We review the cause before making changes.',
    ],
  },
  {
    number: '8.',
    question: 'How much do Infrastructure as Code services cost in the UK?',
    answer: [
      'Cost depends on infrastructure size, cloud platforms, complexity, migration needs and security requirements. Discovery is paid, and if you proceed, the fee is adjusted against the project cost.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const infrastructureAsCodeFaqSchemaItems = infrastructureAsCodeFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of paragraphs (rich text allowed).
const services = [
  {
    title: 'Infrastructure as Code Consulting and Assessment',
    blocks: [
      'First, we check your current infrastructure and how your team manages it. We look at your cloud resources, manual tasks, access needs and deployment process.',
      'Then we recommend the right tools and a practical plan, without adding extra complexity.',
    ],
  },
  {
    title: 'Terraform Development and Implementation',
    blocks: [
      'Terraform is the main tool we use. It lets us describe your cloud infrastructure in code files.',
      'We write Terraform configurations, organise them into reusable modules, and review the plan before any change is applied. This gives your team a clear record of every change.',
    ],
  },
  {
    title: 'Cloud Infrastructure Provisioning',
    blocks: [
      'We set up cloud resources for your applications on AWS, Microsoft Azure or Google Cloud. This can include servers, storage, databases, networks, and development, testing and production environments.',
      'The setup is planned around your application, not copied from a standard design.',
    ],
  },
  {
    title: 'Existing Infrastructure Migration to IaC',
    blocks: [
      'If your cloud resources were created manually, we can bring them under Terraform management step by step.',
      'We review the existing resources, map them to code, and check for unexpected changes before applying anything. Existing infrastructure does not always need to be rebuilt.',
    ],
  },
  {
    title: 'Terraform Modules and Environment Management',
    blocks: [
      'Modules are reusable blocks of infrastructure code. They stop your team repeating the same setup again and again.',
      'We create clear modules, organise settings for each environment, and document how each module works.',
    ],
  },
  {
    title: 'Infrastructure Security and State Management',
    blocks: [
      'Terraform state is a file that records what infrastructure exists. It can contain sensitive information, so it must be protected.',
      'We restrict access to state files and code repositories, keep secrets out of source code, and plan backups and recovery.',
    ],
  },
  {
    title: 'Infrastructure Testing, Drift Detection and CI/CD Integration',
    blocks: [
      'Drift means your live infrastructure no longer matches your code, often because someone changed something manually.',
      [
        'We run Terraform checks, review plans before changes, and help connect infrastructure checks to tools like GitHub Actions, GitLab CI or Jenkins. For wider delivery help, see our ',
        { text: 'Cloud and DevOps', href: `${SITE}/cloud-and-devops` },
        ' services, our ',
        { text: 'DevOps Services', href: `${SITE}/cloud-and-devops/devops-services` },
        ', ',
        { text: 'CI/CD Pipeline Setup', href: `${SITE}/cloud-and-devops/cicd-pipeline-setup` },
        ' and ',
        { text: 'Containerization', href: `${SITE}/cloud-and-devops/containerization` },
        ' services.',
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Software and Infrastructure Together',
    text: [
      'Infrastructure supports your applications. We consider your software, databases and integrations when planning the setup.',
    ],
  },
  {
    title: 'Right Tools for Your Needs',
    text: [
      'We work with Terraform, AWS, Azure, Google Cloud and Ansible. We choose tools based on your existing environment.',
    ],
  },
  {
    title: 'Clear and Maintainable Code',
    text: ['Infrastructure code should be easy to understand later. We keep configurations clear and documented.'],
  },
  {
    title: 'Clear Communication',
    text: ['You should understand what is being changed and why. We explain technical decisions in simple words.'],
  },
  {
    title: 'Security From the Start',
    text: ['We consider access, credentials and deployment controls during planning, not as a final check.'],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Infrastructure Review',
    text: [
      'We discuss your goals, cloud platforms and current problems.',
      'Discovery is a paid engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. IaC Strategy and Technical Planning',
    text: [
      'We recommend the right approach for your infrastructure, including environment separation, access and deployment.',
    ],
  },
  {
    title: '3. Infrastructure Code Development',
    text: [
      'We write the agreed configurations and reusable modules. For existing infrastructure, we plan imports carefully.',
    ],
  },
  {
    title: '4. Testing and Change Validation',
    text: ['We validate the code and review proposed changes before they affect a live environment.'],
  },
  {
    title: '5. Deployment and Handover',
    text: ['We deploy through the planned workflow and provide documentation so your team understands the setup.'],
  },
];

const experience = ['200+ Projects', '50+ Clients', '10+ Years', '12+ Industries'];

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

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function InfrastructureAsCodePage() {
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
              Infrastructure as Code Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Infrastructure as Code means managing your cloud servers and settings with code, instead of setting
              everything up by hand again and again.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters helps UK businesses use Terraform to build cloud environments that are clear, consistent
              and easier to manage.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Manual changes are hard to track. Development and production can become different, and undocumented
              settings can make updates risky. With Infrastructure as Code, your team can see the setup in code,
              review changes, and repeat deployments safely.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your requirements with Clickmasters:{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                Contact Clickmasters
              </Link>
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
              Clickmasters provides software development and cloud engineering services for businesses across the UK.
              Our work covers custom software, cloud platforms, applications, and the infrastructure that supports
              them.
            </P>
            <P className="font-heading font-semibold text-primary">Our experience includes:</P>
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
            <P>
              We look at how infrastructure affects your applications, databases and future development, not just the
              servers.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Infrastructure as Code Services</H2>
          <P className="max-w-5xl">
            We help businesses automate cloud setup, organise infrastructure code, and manage changes in a consistent
            way.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.blocks.map((b, i) => (
                  <p key={i} className={cardText}>
                    <Rich parts={b} />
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
          <H2>Why Choose Clickmasters for Infrastructure as Code?</H2>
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
          <H2>Our Infrastructure as Code Process</H2>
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
          <H2>Infrastructure as Code Services FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {infrastructureAsCodeFaqs.map((f, i) => (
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

      {/* Closing CTA */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
              Discuss Your Infrastructure as Code Project
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Tell us about your cloud infrastructure and manual setup problems. We will assess whether Infrastructure
              as Code is right for you and explain the next step clearly.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
