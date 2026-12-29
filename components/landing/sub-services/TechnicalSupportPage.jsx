// components/landing/sub-services/TechnicalSupportPage.jsx
// Dedicated content for /support-and-outsourcing/technical-support
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Numbering restarts at 1 in each section: services 1-6, process 1-7, FAQs 1-8.
// Links: only the three URLs from the brief, each linked once on its anchor text.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const TECHNICAL_SUPPORT_SLUG = 'technical-support';
export const TECHNICAL_SUPPORT_META_TITLE = 'Technical Support Services UK | Clickmasters';
export const TECHNICAL_SUPPORT_META_DESCRIPTION =
  'Clickmasters provides technical support services for UK businesses, including outsourced software support, application troubleshooting, SaaS support and technical issue investigation.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
const PARENT = `${SITE}/support-and-outsourcing`;
const SOFTWARE_DEVELOPMENT = `${SITE}/software-development`;
const MAINTENANCE_SUPPORT = `${PARENT}/maintenance-support`;

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const darkLinkClass = 'text-white underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs. The FAQPage schema is built from the same data, without the list
// number.
const faqs = [
  {
    question: 'What are technical support services and what do they include?',
    answer:
      'Technical support services help businesses investigate and address problems affecting software, applications and connected systems. They can include troubleshooting, application error investigation, API checks, issue diagnosis, technical escalation and verification. The exact activities depend on the agreed support scope.',
  },
  {
    question: 'What is technical support outsourcing?',
    answer:
      'Technical support outsourcing means using an external provider to handle agreed technical support activities instead of relying entirely on an internal team. It can help businesses access additional technical assistance while allowing their employees and developers to focus on other responsibilities.',
  },
  {
    question: 'Can small businesses outsource technical support?',
    answer:
      'Yes. Small businesses can outsource technical support when they need help with software issues but do not have enough internal technical capacity. The support arrangement can be discussed around the applications, workload and requirements of the business.',
  },
  {
    question: 'What is the difference between L1, L2 and L3 technical support?',
    answer:
      'L1 handles initial requests and basic checks. L2 investigates more complex technical problems and attempts to identify their cause. L3 deals with deeper engineering issues that may require code-level investigation or changes. The responsibilities assigned to each level depend on the support agreement.',
  },
  {
    question: 'Can you provide technical support for SaaS products, websites and ecommerce platforms?',
    answer:
      'Technical support can cover problems affecting supported SaaS applications, websites, ecommerce functionality and connected integrations. The actual scope depends on the platform, technical access, nature of the issue and whether the problem requires involvement from another service provider.',
  },
  {
    question: 'What is the difference between first response time and resolution time?',
    answer:
      'First response time measures how long it takes to acknowledge or respond to a support request. Resolution time measures how long it takes to address the underlying problem. A quick acknowledgement does not mean the issue has been fixed. Any response or resolution targets should be clearly agreed as part of the support arrangement.',
  },
  {
    question: 'How much does technical support outsourcing cost in the UK?',
    answer:
      'The cost depends on application complexity, support volume, issue severity, integrations, documentation, access requirements and the level of technical investigation required. Ongoing support and individual technical tasks may also require different arrangements. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    question: 'How do you protect business information when providing outsourced technical support?',
    answer:
      'Technical access and information-sharing requirements should be agreed before work begins. Businesses should provide only the access needed for the agreed tasks and use appropriate permissions when sharing application information. Data handling, confidentiality, access controls and any relevant data-processing responsibilities should be addressed in the working agreement.',
  },
];

export const technicalSupportFaqSchemaItems = faqs;

const stats = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
  { value: '99.9%', label: 'Uptime' },
];

// intro/outro are lists of paragraphs; a paragraph is plain text or text with one
// link ({ before, label, after, href }).
const services = [
  {
    title: '1. Technical Support Outsourcing',
    intro: [
      'Outsource technical support when your internal team needs additional help investigating software problems and handling technical requests.',
      'Support can be agreed as an ongoing arrangement or as individual technical investigations. Response targets, working hours and responsibilities are agreed before the engagement starts.',
      'Our approach can cover:',
    ],
    items: [
      'Reviewing reported technical issues.',
      'Understanding the affected application or workflow.',
      'Gathering relevant error messages and technical information.',
      'Investigating problems within the agreed access scope.',
      'Identifying whether an issue needs configuration changes, maintenance or development.',
      'Documenting findings and recommended next steps.',
    ],
    outro: [
      'Outsourced technical support can complement an existing IT or development team. It does not have to replace the people who already understand your business.',
    ],
  },
  {
    title: '2. Software and Application Troubleshooting',
    intro: [
      'Application problems can affect individual users, important business processes or entire software functions. We investigate the issue to understand where the problem may originate.',
      'Troubleshooting can include:',
    ],
    items: [
      'Investigating application errors and unexpected behaviour.',
      'Reviewing frontend and backend issues.',
      'Examining relevant application logs and error messages.',
      'Checking database behaviour and data-related problems.',
      'Reproducing reported issues where possible.',
      'Reviewing recent changes and configuration.',
      'Verifying whether the reported problem has been resolved.',
    ],
    outro: [
      'When an issue requires code changes, we can identify the need for further engineering work and discuss the appropriate scope.',
    ],
  },
  {
    title: '3. SaaS Technical Support',
    intro: [
      'SaaS businesses need technical support that takes account of how their product works. A user may report an access problem, failed workflow or unexpected application response that needs more than a standard answer.',
      'SaaS technical support can involve:',
    ],
    items: [
      'Investigating application errors reported by users.',
      'Reviewing account, access and configuration issues.',
      'Examining problems with product functionality.',
      'Investigating failed workflows and integrations.',
      'Recording recurring technical problems.',
      'Identifying issues that require engineering attention.',
      'Providing technical findings to support the next action.',
    ],
    outro: [
      'The aim is to understand the reported problem in the context of the product, rather than treating every support request as an unrelated ticket.',
    ],
  },
  {
    title: '4. Website and Ecommerce Technical Support',
    intro: [
      'Technical problems affecting websites and ecommerce applications can interrupt customer journeys and business operations. Issues may involve application behaviour, website functionality or connected services.',
      'Depending on the agreed technical scope, support can include:',
    ],
    items: [
      'Investigating website errors and unexpected behaviour.',
      'Reviewing problems affecting application functionality.',
      'Investigating failed connections with third-party services.',
      'Checking relevant API and integration errors.',
      'Examining problems affecting online workflows.',
      'Identifying issues that may require development changes.',
    ],
    outro: [
      'For ecommerce systems, the investigation may involve a reported checkout or order-processing problem where the issue relates to the supported application or integration. Payment provider and third-party platform issues may also require coordination with the relevant provider.',
    ],
  },
  {
    title: '5. API and Third-Party Integration Support',
    intro: [
      'Applications often depend on APIs and external services to exchange information. When an integration fails, the issue may come from authentication, configuration, request data or the connected service.',
      'Technical integration support can include:',
    ],
    items: [
      'Reviewing API requests and responses.',
      'Investigating failed data exchanges.',
      'Checking authentication and configuration issues.',
      'Examining unexpected integration behaviour.',
      'Identifying problems between connected applications.',
      'Reviewing available error information.',
      'Recommending the appropriate technical correction.',
    ],
    outro: [
      'We focus on identifying where the failure occurs so the next step is based on technical evidence.',
    ],
  },
  {
    title: '6. Technical Issue Triage and Engineering Escalation',
    intro: [
      'These are common industry support classifications, and the level of assistance included depends on the agreed engagement.',
      'Not every technical problem needs the same level of investigation. Some issues can be addressed through initial troubleshooting, while others need deeper technical analysis or software changes.',
      'Support levels are commonly described as:',
    ],
    items: [
      'Level 1 (L1): Initial request handling, basic checks, issue recording and known guidance.',
      'Level 2 (L2): More detailed technical investigation, troubleshooting and issue reproduction.',
      'Level 3 (L3): Complex engineering problems that may require code-level investigation or changes.',
    ],
    outro: [
      'The appropriate level depends on the issue and the agreed support responsibilities.',
      'A useful escalation should include the problem description, affected functionality, reproduction steps, relevant technical evidence and investigation findings. This helps the next team understand the issue without starting again.',
      {
        before:
          'Technical support is different from software maintenance: technical support investigates reported problems and troubleshoots errors, while software maintenance applies planned updates, fixes and improvements. For ',
        label: 'ongoing maintenance requirements',
        after: `, see ${MAINTENANCE_SUPPORT}.`,
        href: MAINTENANCE_SUPPORT,
      },
    ],
  },
];

const reasons = [
  {
    title: 'Software Development Understanding',
    text: 'Technical support benefits from understanding how software is built. Our software development background helps us consider application behaviour, integrations, databases and possible code-level causes during an investigation.',
  },
  {
    title: 'Focus on the Cause, Not Just the Symptom',
    text: 'A temporary workaround may help restore a process, but it does not always prevent the same issue from returning. We focus on understanding the available technical evidence and identifying the likely cause before recommending the next action.',
  },
  {
    title: 'Clear Technical Communication',
    text: 'You should understand what has been reported, what has been investigated and what needs to happen next. We aim to explain technical findings in clear language and identify when another provider or engineering team needs to be involved.',
  },
  {
    title: 'Support That Fits Your Requirements',
    text: 'A small business may need help with a limited number of application issues. A growing SaaS company may need a more structured support arrangement. We discuss the application, workload and responsibilities before agreeing on the scope.',
  },
  {
    title: 'A Clear Route to Further Engineering',
    text: 'Some problems need more than troubleshooting. Where an issue requires software changes, we can discuss the additional engineering work and how it relates to the original support request.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Initial Discussion',
    text: [
      'We discuss your application, the problems you are experiencing and the type of technical assistance you need. This helps establish whether the requirement fits our services.',
    ],
  },
  {
    title: '2. Paid Discovery and Technical Assessment',
    text: [
      'We review the available technical information, application context and support requirements. This may include relevant documentation, system access requirements, integrations and reported issues.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '3. Technical Onboarding',
    text: [
      'We establish the information needed to understand the application. This can include existing documentation, architecture details, issue history, relevant environments and agreed access permissions.',
    ],
  },
  {
    title: '4. Issue Review and Prioritisation',
    text: [
      'Reported problems are reviewed according to their nature, affected functionality and business impact. The available information helps determine which issues need investigation first.',
    ],
  },
  {
    title: '5. Investigation and Troubleshooting',
    text: [
      'We examine the reported behaviour, reproduce the problem where possible and review relevant technical evidence. This helps identify the likely cause and appropriate resolution or escalation route.',
    ],
  },
  {
    title: '6. Resolution or Engineering Escalation',
    text: [
      'Where an issue falls within the agreed support scope, the appropriate troubleshooting or resolution work is carried out. Problems requiring code changes, wider maintenance or additional development are assessed separately.',
    ],
  },
  {
    title: '7. Verification and Ongoing Support',
    text: [
      'The reported issue is checked against the expected behaviour where verification is possible. Findings and relevant information can be documented to support future investigation and agreed ongoing technical assistance.',
    ],
  },
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

function H2({ children }) {
  return (
    <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
  );
}

function P({ children }) {
  return <p className="mt-5 font-body text-lg leading-8 text-slate-600 wrap-anywhere">{children}</p>;
}

function Blocks({ blocks }) {
  return blocks.map((block) => (
    <p
      key={typeof block === 'string' ? block : block.href}
      className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600 wrap-anywhere"
    >
      {typeof block === 'string' ? (
        block
      ) : (
        <>
          {block.before}
          <Link href={block.href} className={linkClass}>
            {block.label}
          </Link>
          {block.after}
        </>
      )}
    </p>
  ));
}

// Email and phone lines, used in the hero and the closing section (dark backgrounds).
function ContactLines() {
  return (
    <div className="mt-4 space-y-2 font-body text-lg leading-8 text-white wrap-anywhere">
      <p>
        Email:{' '}
        <a href={`mailto:${EMAIL}`} className={darkLinkClass}>
          {EMAIL}
        </a>
      </p>
      <p>
        Phone:{' '}
        <a href={PHONE_HREF} className={`whitespace-nowrap ${darkLinkClass}`}>
          {PHONE}
        </a>
      </p>
    </div>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function TechnicalSupportPage() {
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
              Technical Support Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              When business software stops working as expected, even a small issue can disrupt important tasks. Failed
              integrations, application errors, login problems and unexpected system behaviour can affect employees,
              customers and daily operations.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides technical support services for UK businesses that need help investigating and
              resolving problems with existing software applications and connected systems.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach combines technical investigation, structured troubleshooting and clear escalation. We look
              beyond the reported symptom to understand what has gone wrong and identify the appropriate next step.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              With technical support outsourcing, your business can access external technical assistance without relying
              entirely on its internal team. Support requirements can be discussed around your application, existing
              systems and business needs.
            </p>
            <p className="mt-8 font-heading text-xl md:text-2xl font-semibold text-white">
              Need help with a software issue?
            </p>
            <p className="mt-3 font-body text-lg leading-8 text-white/90">
              Discuss your technical support requirements with Clickmasters.
            </p>
            <ContactLines />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Clickmasters</H2>
            <P>
              Clickmasters is a software development company providing technology services to businesses in the UK. Our
              experience in software projects gives us an understanding of how applications, databases, APIs and
              integrations work together.
            </P>
            <P>
              We use this technical knowledge to help businesses investigate problems affecting existing software and
              application workflows.
            </P>
            <P>Our company experience includes:</P>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => (
              <li key={s.label} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <span className="block font-heading text-3xl md:text-4xl font-bold text-primary">{s.value}</span>{' '}
                <span className="mt-1 block font-body text-base text-slate-600">{s.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 max-w-5xl">
            <P>
              We understand that technical issues do not always have a simple cause. A problem that appears on the
              screen may involve application logic, database behaviour, configuration or a third-party integration.
            </P>
            <P>
              Our{' '}
              <Link href={SOFTWARE_DEVELOPMENT} className={linkClass}>
                wider software services
              </Link>{' '}
              are available at {SOFTWARE_DEVELOPMENT}.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Technical Support Services</H2>
            <P>
              We provide technical support focused on software applications, digital products and connected systems. The
              exact scope depends on your application, technical requirements and agreed support arrangements.
            </P>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Blocks blocks={s.intro} />
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Blocks blocks={s.outro} />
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Technical Support Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <div className="max-w-4xl">
                  <Blocks blocks={step.text} />
                </div>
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
            {faqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">
                    {`${i + 1}. ${f.question}`}
                  </h3>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 md:pb-6">
                  <Blocks blocks={[f.answer]} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing contact section */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <div className="max-w-5xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
              Discuss Your Technical Support Requirements
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/90">
              If your business needs help investigating software problems, supporting existing applications or
              outsourcing technical support activities, contact Clickmasters.
            </p>
            <ContactLines />
            <p className="mt-6 font-body text-lg leading-8 text-white/90 wrap-anywhere">
              Explore our{' '}
              <Link href={PARENT} className={darkLinkClass}>
                wider support services
              </Link>
              : {PARENT}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
