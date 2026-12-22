// components/landing/sub-services/ContainerizationPage.jsx
// Dedicated content for /cloud-and-devops/containerization
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const CONTAINERIZATION_SLUG = 'containerization';
export const CONTAINERIZATION_META_TITLE = 'App Containerisation Services UK | Clickmasters';
export const CONTAINERIZATION_META_DESCRIPTION =
  'Clickmasters provides app containerisation services for UK businesses using Docker and cloud platforms to make deployment more consistent and easier to manage.';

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
export const containerizationFaqs = [
  {
    number: '1.',
    question: 'What are app containerisation services?',
    answer: [
      'App containerisation services pack an application and the things it needs to run into container images. These images can then run in compatible environments, helping reduce differences between development, testing and production.',
    ],
  },
  {
    number: '2.',
    question: 'Can you containerise an existing or legacy application?',
    answer: [
      'Yes, after a technical assessment. Some apps need only small changes. Others need configuration updates or code changes first. Older Windows applications can be more difficult.',
    ],
  },
  {
    number: '3.',
    question: 'What is the difference between Docker and Kubernetes?',
    answer: [
      'Docker builds and runs containers. Kubernetes manages many containers across a group of servers. Docker does not need Kubernetes.',
    ],
  },
  {
    number: '4.',
    question: 'Can you containerise applications for AWS, Azure and Google Cloud?',
    answer: [
      'Yes. Options can include Amazon ECS or EKS, Azure Container Apps or AKS, and Google Cloud Run or Google Kubernetes Engine. The choice depends on your workload and management needs.',
    ],
  },
  {
    number: '5.',
    question: 'Are containerised applications secure?',
    answer: [
      'Containers can be set up with security controls, but containerisation alone does not guarantee security. Image scanning, trusted base images, suitable permissions, secrets protection, network controls and regular updates all help reduce risk.',
    ],
  },
  {
    number: '6.',
    question: 'How much does app containerisation cost?',
    answer: [
      'Cost depends on application complexity, number of services, where data is stored, testing needs, target platform, security checks and documentation. Hosting savings are not automatic.',
    ],
  },
  {
    number: '7.',
    question: 'How long does application containerisation take?',
    answer: [
      'Time depends on application complexity, number of services, data storage, testing, target platform and security checks. A simple app takes less work than a legacy system with many connected parts.',
    ],
  },
  {
    number: '8.',
    question: 'What happens after the application has been containerised?',
    answer: [
      'Handover can include container configuration, image build instructions, deployment details, environment settings and documentation. Ongoing monitoring, maintenance and updates can be agreed separately.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const containerizationFaqSchemaItems = containerizationFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of paragraphs (rich text allowed).
const services = [
  {
    title: 'Application Containerisation Assessment',
    blocks: [
      'First, we check how your app works today. We look at its code, tools, database connections, file storage and other systems it connects to.',
      'We also check your current hosting, deployment method, network and security needs. Then we recommend a suitable container platform and a practical plan.',
    ],
  },
  {
    title: 'Docker Application Containerisation',
    blocks: [
      'Docker packs your app and the things it needs into a container image. An image is the packed version of your app that can be run in different places.',
      'We create Dockerfiles, build images, and set up the settings your app needs. For apps with several connected parts, we can set up Docker Compose so they run together.',
      'We also organise image versions so releases stay controlled and your team can rebuild and update images easily.',
    ],
  },
  {
    title: 'Legacy Application Containerisation',
    blocks: [
      'Older apps can be hard to move. They may depend on old software versions or special server settings. Containerisation can help keep a working setup together and make deployment more consistent.',
      'Older Windows applications can be difficult to containerise and may need extra work or changes first.',
      'Containerisation does not clean old code or make an app modern by itself. We explain the limits clearly before work starts.',
    ],
  },
  {
    title: 'Container Migration and Cloud Deployment',
    blocks: [
      'Moving to containers is more than building an image. The new environment must support your app settings, network, storage and security.',
      'We prepare images for the chosen platform, set up environment settings, and test the app before it goes live. For data that must stay saved, we plan storage carefully. In many cases, a managed database is better than running the database inside a container.',
      [
        'We can assess AWS, Microsoft Azure and Google Cloud. The right choice depends on your workload and how much platform management your team wants. Explore our ',
        { text: 'Cloud and DevOps', href: `${SITE}/cloud-and-devops` },
        ' services for related help.',
      ],
      'For UK businesses, we also consider UK GDPR, UK cloud regions, where data is stored, backup and monitoring.',
    ],
  },
  {
    title: 'Container Orchestration and Kubernetes',
    blocks: [
      'If you run many containers, you need a way to manage them. Kubernetes is a tool that manages containers across a group of servers. It helps with deployment, scaling and keeping services available.',
      'We check if Kubernetes is right for your app and set it up where needed. This can include Amazon EKS and Azure Kubernetes Service (AKS).',
      'Not every app needs Kubernetes. For smaller workloads, a simpler managed container service is often easier to run.',
    ],
  },
  {
    title: 'Container Security and Image Optimisation',
    blocks: [
      'Containers need security from the start. Old software in images, too many permissions, and exposed secrets can create risk.',
      'We check base images and dependencies, scan images for known problems, and remove files that are not needed. We set suitable permissions and control who can access image registries and deployment environments.',
      'Kubernetes secrets are not encrypted by default, so they need extra protection. We plan secrets handling carefully.',
    ],
  },
  {
    title: 'Container Deployment and CI/CD Integration',
    blocks: [
      'Your team needs a safe way to move container images from development to production. We connect container builds to your code repository, add automated tests, and publish versioned images to a registry.',
      [
        'We can work with GitHub Actions, GitLab CI, Jenkins and CircleCI. For broader delivery help, see our ',
        { text: 'DevOps Services', href: `${SITE}/cloud-and-devops/devops-services` },
        '. For automated build, test and deployment, explore our ',
        { text: 'CI/CD Pipeline Setup', href: `${SITE}/cloud-and-devops/cicd-pipeline-setup` },
        ' service. We can also use ',
        { text: 'Infrastructure as Code', href: `${SITE}/cloud-and-devops/infrastructure-as-code` },
        ' to manage infrastructure in a consistent way.',
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Application-Led Technical Decisions',
    text: [
      'Containerisation should solve a real problem. We look at your software, infrastructure and team needs before recommending Docker, Kubernetes or a managed platform.',
    ],
  },
  {
    title: 'Practical Implementation',
    text: [
      'We focus on what is needed to make your app run reliably: image setup, settings, network, storage, deployment and testing.',
    ],
  },
  {
    title: 'Security Considered During Delivery',
    text: [
      'Security is part of the work, not a final checklist. We consider image sources, dependencies, permissions, secrets and access.',
    ],
  },
  {
    title: 'Clear Communication and Project Visibility',
    text: ['You should understand what is being changed and why. We keep requirements, decisions and progress clear.'],
  },
  {
    title: 'Documentation and Knowledge Transfer',
    text: [
      'Your team should understand the setup after delivery. We provide agreed documentation on image builds, configuration and deployment.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Technical Assessment',
    text: [
      'We learn about your app, current hosting and why you are considering containerisation.',
      'Discovery is a paid engagement. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Containerisation Planning',
    text: [
      'We plan how the app will be packed and where it will run, including network, storage and whether you need Kubernetes or a simpler service.',
    ],
  },
  {
    title: '3. Image Development and Configuration',
    text: ['We create the container images and settings your app needs for testing.'],
  },
  {
    title: '4. Testing and Security Review',
    text: [
      'We test the app in the agreed environment and check behaviour, data access, security and resource needs.',
    ],
  },
  {
    title: '5. Deployment and Handover',
    text: [
      'After testing, we support deployment and provide agreed documentation so your team understands the setup.',
    ],
  },
];

const experience = ['200+ Projects', '50+ Clients', '10+ Years', '12+ Industries'];

const whenToUse = [
  'Your app runs on a laptop but not on the server.',
  'Deployment has many manual steps.',
  'Only one developer knows how to deploy the app.',
  'Development, testing and production behave differently.',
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

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function ContainerizationPage() {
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
              App Containerisation Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              A container is like a box. Your app and everything it needs to run go inside the box together. This
              helps the app run more consistently on different computers and servers.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides app containerisation services for UK businesses. We pack your application into
              containers using Docker and suitable cloud platforms.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              If your app works on one computer but not on the server, or deployment takes too many manual steps,
              containerisation can help. We check your app first, plan the right setup, and prepare it for testing
              and deployment.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your application requirements with Clickmasters:{' '}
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
              Our work covers application development, cloud environments, infrastructure and software delivery.
            </P>
            <P>
              We look at the whole application, not just the container. That includes the code, the tools it depends
              on, databases, other systems it connects to, and how it is deployed.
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
              We work with Docker, Kubernetes and major cloud platforms. We choose the tools based on what your app
              needs, not to add extra complexity.
            </P>
          </div>
        </div>
      </section>

      {/* When Do You Need Containers? */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>When Do You Need Containers?</H2>
            <P>Containers can help when:</P>
            <Bullets items={whenToUse} />
            <P>
              You may not need containers if your app is small, runs in one place, and deployment is already simple
              and reliable.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our App Containerisation Services</H2>
          <P className="max-w-5xl">
            We help businesses make deployments more consistent and easier to manage. The work can cover an existing
            app, a new app, or selected parts of a larger system.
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
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters for App Containerisation?</H2>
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
          <H2>Our App Containerisation Process</H2>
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
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>App Containerisation Services FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {containerizationFaqs.map((f, i) => (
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
              Discuss Your Containerisation Project
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Tell us about your application and deployment problems. We will assess whether containerisation is
              right for you and explain the next step clearly.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
