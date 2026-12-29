// components/landing/sub-services/MaintenanceSupportPage.jsx
// Dedicated content for /support-and-outsourcing/maintenance-support
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Numbering restarts at 1 in each section: services 1-8, process 1-7, FAQs 1-8.
// Links: only the three URLs from the brief, each linked once on its anchor text.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const MAINTENANCE_SUPPORT_SLUG = 'maintenance-support';
export const MAINTENANCE_SUPPORT_META_TITLE = 'Software Maintenance and Support Services UK | Clickmasters';
export const MAINTENANCE_SUPPORT_META_DESCRIPTION =
  'Clickmasters provides software maintenance and support services for UK businesses, including bug fixes, application updates, security improvements and ongoing software care.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
const PARENT = `${SITE}/support-and-outsourcing`;
const SOFTWARE_DEVELOPMENT = `${SITE}/software-development`;
const TECHNICAL_SUPPORT = `${PARENT}/technical-support`;

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass = 'text-white underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs. Each answer is a list of paragraphs; a paragraph is plain text or
// text with one link ({ before, label, after, href }). The FAQPage schema is built
// from the same data, without the list number.
const faqs = [
  {
    question: 'What are software maintenance and support services?',
    answer: [
      'Software maintenance and support services help businesses keep existing applications working after launch. They can include bug fixing, security updates, dependency maintenance, performance improvements, integration fixes and ongoing application changes.',
    ],
  },
  {
    question: 'What is included in software maintenance and support?',
    answer: [
      'The scope can include corrective, adaptive, perfective and preventive maintenance. It may also cover application troubleshooting, updates, testing and agreed improvements. The exact work depends on the software and the support arrangement.',
    ],
  },
  {
    question: 'Can you maintain software developed by another company?',
    answer: [
      'Yes, we can assess applications developed by other suppliers. We first need to understand the codebase, technologies, dependencies, documentation and available access. We can then discuss the work that is technically suitable.',
    ],
  },
  {
    question: 'What are the four types of software maintenance?',
    answer: [
      'The four recognised types are corrective, adaptive, perfective and preventive maintenance. Corrective maintenance fixes faults, adaptive maintenance handles changes in the software environment, perfective maintenance improves existing functionality, and preventive maintenance reduces future maintenance risks.',
    ],
  },
  {
    question: 'How much do software maintenance and support services cost in the UK?',
    answer: [
      "Costs depend on the application's size, technical condition, complexity, integrations and required support. The amount of ongoing work, testing needs and upgrade requirements also affect the cost. Clickmasters discusses the requirements before agreeing on the scope and cost.",
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    question: 'What is the difference between software maintenance and technical support?',
    answer: [
      {
        before:
          'Software maintenance involves planned work such as updates, bug fixes, compatibility changes and improvements. ',
        label: 'Technical support',
        after: ` focuses on helping investigate and resolve problems or user issues. Both can be included in an agreed service arrangement, depending on the requirements. You can learn more about this service at ${TECHNICAL_SUPPORT}.`,
        href: TECHNICAL_SUPPORT,
      },
    ],
  },
  {
    question: 'How do you keep existing software secure and up to date?',
    answer: [
      "The work can include reviewing dependencies, assessing relevant vulnerabilities, applying suitable updates and testing affected features. The maintenance approach depends on the application's technologies, security requirements and agreed responsibilities.",
    ],
  },
  {
    question: 'Can you maintain legacy software that uses outdated technologies?',
    answer: [
      'We can assess legacy applications to understand their architecture, dependencies, condition and available documentation. Depending on the findings, we can discuss ongoing maintenance, upgrades or a phased modernisation approach.',
    ],
  },
];

const blockText = (block) => (typeof block === 'string' ? block : `${block.before}${block.label}${block.after}`);

export const maintenanceSupportFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.map(blockText).join(' '),
}));

const stats = [
  { value: '200+', label: 'Projects' },
  { value: '50+', label: 'Clients' },
  { value: '10+', label: 'Years' },
  { value: '12+', label: 'Industries' },
  { value: '99.9%', label: 'Uptime' },
];

const services = [
  {
    title: '1. Corrective Software Maintenance and Bug Fixing',
    intro: [
      'Software faults can affect important features, user workflows and business operations. We investigate reported issues, identify their causes and make suitable corrections.',
      'Our corrective maintenance can include:',
    ],
    items: [
      'Investigating application errors and unexpected behaviour.',
      'Reproducing reported bugs to understand when they occur.',
      'Reviewing relevant code and application logic.',
      'Fixing defects in existing features.',
      'Testing changes to check that affected functions work correctly.',
      'Checking related features for unwanted side effects.',
    ],
    outro: ['The aim is to address the cause of an issue rather than repeatedly apply temporary fixes.'],
  },
  {
    title: '2. Preventive Software Maintenance',
    intro: [
      'Preventive maintenance helps reduce the risk of future software problems. It focuses on areas that may become harder to maintain or more likely to fail if left unchecked.',
      'This work can include:',
    ],
    items: [
      'Reviewing code quality and application structure.',
      'Identifying outdated or difficult-to-maintain components.',
      'Refactoring parts of the code where appropriate.',
      'Reviewing technical debt and maintenance risks.',
      'Improving error handling and application logging.',
      'Identifying areas that need better technical documentation.',
    ],
    outro: ['These improvements can make future updates easier to plan, test and deliver.'],
  },
  {
    title: '3. Software Updates and Dependency Maintenance',
    intro: [
      'Software updates and dependency maintenance are forms of adaptive maintenance. They help applications adapt to changes in frameworks, operating environments and third-party services. Applications rely on frameworks, libraries, runtimes and third-party components. Changes to these dependencies can affect compatibility, security and application behaviour.',
      'Our maintenance work can include:',
    ],
    items: [
      'Reviewing outdated software dependencies.',
      'Updating supported libraries and frameworks.',
      'Checking compatibility before applying changes.',
      'Addressing breaking changes in updated components.',
      'Testing affected application features.',
      'Planning larger upgrades where a direct update is not suitable.',
    ],
    outro: ['Updates are assessed against the existing application to reduce the risk of disrupting working features.'],
  },
  {
    title: '4. Security Updates and Vulnerability Remediation',
    intro: [
      'Outdated components and software weaknesses can expose applications to security risks. Regular reviews and suitable updates help businesses address issues before they become larger problems.',
      'Depending on the agreed scope, security maintenance can include:',
    ],
    items: [
      'Reviewing relevant software vulnerabilities.',
      'Updating affected dependencies and components.',
      'Fixing identified application-level weaknesses.',
      'Reviewing authentication and access-control logic.',
      'Checking security-related changes before release.',
      'Recording identified issues and recommended actions.',
    ],
    outro: [
      'Security maintenance helps reduce risk, but it cannot guarantee that an application will never experience a security incident.',
    ],
  },
  {
    title: '5. Application Performance and Database Optimisation',
    intro: [
      'Slow applications can make everyday tasks harder for users and affect business operations. Performance problems may come from inefficient code, database queries, resource use or application processes.',
      'We can investigate and improve areas such as:',
    ],
    items: [
      'Slow application features and user workflows.',
      'Inefficient database queries.',
      'Data retrieval and processing operations.',
      'Backend application performance.',
      'Unnecessary processing and resource use.',
      'Performance issues introduced by software changes.',
    ],
    outro: [
      "Improvements are based on the application's actual behaviour and the performance issues identified during assessment.",
    ],
  },
  {
    title: '6. API and Third-Party Integration Maintenance',
    intro: [
      'Applications often depend on external APIs, payment services, business platforms and other connected systems. Changes to these services can interrupt data exchange or affect important features.',
      'Our software maintenance support can cover:',
    ],
    items: [
      'Investigating failed API requests and responses.',
      'Updating integrations when third-party APIs change.',
      'Reviewing authentication and data exchange issues.',
      'Fixing errors in connected application workflows.',
      'Testing integration changes.',
      'Checking that connected features continue to work after updates.',
    ],
    outro: ['This helps maintain the connections your application needs to support everyday business processes.'],
  },
  {
    title: '7. Legacy Software and Existing Codebase Support',
    intro: [
      'Older applications may still support important business operations, even when their original developers are no longer available. Taking over these systems requires an understanding of how they work before making changes.',
      'We can help with:',
    ],
    items: [
      'Reviewing an existing codebase and its architecture.',
      'Understanding application features and dependencies.',
      'Assessing available technical documentation.',
      'Identifying known defects and maintenance risks.',
      'Reviewing integrations and database dependencies.',
      'Planning fixes, upgrades and improvements.',
    ],
    outro: [
      'Where the software needs larger changes, we can discuss whether continued maintenance, phased modernisation or redevelopment is the more suitable option.',
    ],
  },
  {
    title: '8. Ongoing Application Maintenance and Improvements',
    intro: [
      'Business requirements change over time. Applications may need new features, workflow changes or adjustments to support users and operations.',
      'Ongoing software support and maintenance can be agreed upon as ongoing monthly maintenance or as agreed maintenance tasks, depending on the application and your requirements. It can include:',
    ],
    items: [
      'Making agreed changes to existing features.',
      'Improving application workflows.',
      'Updating functionality as requirements change.',
      'Fixing issues identified during normal use.',
      'Testing changes before release.',
      'Reviewing future maintenance requirements.',
    ],
    outro: [
      'The work is planned around agreed priorities, so customers understand what is included and which changes need separate project planning.',
    ],
  },
];

const reasons = [
  {
    title: 'Experience Across Different Software Projects',
    text: 'Clickmasters brings experience from 200+ projects, working with 50+ clients across 12+ industries. This background helps us understand that different applications have different technical requirements, users and business priorities.',
  },
  {
    title: 'Support for Existing Software',
    text: 'You do not have to assume that the original development company must carry out every future change. We can assess software developed by another supplier and discuss whether we have the technical capabilities and access needed to maintain it.',
  },
  {
    title: 'Clear Scope and Priorities',
    text: 'Maintenance work should have clear boundaries. We discuss the application, required work, priorities and responsibilities before agreeing on the engagement. This helps distinguish routine maintenance from larger development changes.',
  },
  {
    title: 'Testing Before Release',
    text: 'A fix or update should not create new problems elsewhere. We consider the affected features and carry out relevant testing before changes are released. The testing approach depends on the application and the work involved.',
  },
  {
    title: 'Practical Technical Communication',
    text: 'You should understand what needs attention and why. We explain identified issues, proposed changes and relevant technical risks in clear language, helping you make informed decisions about your software.',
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
      'We discuss your application, current problems and ongoing requirements. You can explain what the software does, which issues need attention and what you expect from a maintenance arrangement.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Existing Application Assessment',
    text: [
      "We review the available codebase, architecture, dependencies, integrations and technical documentation. This helps us understand the application's condition and identify areas that need further investigation.",
    ],
  },
  {
    title: '3. Technical Onboarding',
    text: [
      'Once the scope is agreed, we arrange the access and information needed to work with the application. This may include source code, development environments, deployment information and relevant technical records.',
    ],
  },
  {
    title: '4. Maintenance Planning',
    text: [
      'We organise the identified work according to its importance, complexity and business impact. The plan sets out the agreed tasks, priorities and responsibilities.',
    ],
  },
  {
    title: '5. Development and Maintenance Work',
    text: [
      'We investigate reported faults, apply approved updates, address technical issues and make agreed improvements. Larger changes can be reviewed separately if they fall outside the maintenance scope.',
    ],
  },
  {
    title: '6. Testing and Release',
    text: [
      'We test relevant changes before release. Depending on the work, this may include functional, integration and regression testing. Release arrangements and approvals are agreed for the application.',
    ],
  },
  {
    title: '7. Ongoing Review',
    text: [
      'We review completed work and discuss new issues or maintenance needs. This helps keep the work aligned with changing software requirements and business priorities.',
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
      key={blockText(block)}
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

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function MaintenanceSupportPage() {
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
              Software Maintenance and Support Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Software needs attention long after its launch. Bugs can appear, dependencies become outdated,
              integrations change and business needs grow. Without regular maintenance, small issues can become harder
              and more expensive to fix.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides software maintenance and support services for UK businesses that need to keep
              existing applications reliable, secure and useful. We help businesses fix software issues, maintain
              existing codebases, update applications and make improvements as requirements change.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether your software was built by Clickmasters or another development team, we can discuss its condition
              and the support it needs.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white wrap-anywhere">
              Need help maintaining an existing application? Contact our team at{' '}
              <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                {EMAIL}
              </a>{' '}
              or call{' '}
              <a href={PHONE_HREF} className={`whitespace-nowrap ${heroLinkClass}`}>
                {PHONE}
              </a>{' '}
              to discuss your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Existing applications */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Software Maintenance and Support for Existing Applications</H2>
            <P>
              Clickmasters helps businesses look after the software they depend on. Our work can cover corrective
              fixes, preventive maintenance, software updates, security improvements, performance changes and ongoing
              application development.
            </P>
            <P>
              Software maintenance is not limited to fixing problems after they occur. It also involves reviewing the
              application, identifying potential risks and making planned changes to keep it working as expected.
            </P>
            <P>Our experience includes:</P>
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
              We work with businesses that need continued support for custom applications, web platforms, business
              systems and software products. The work starts with understanding the existing application, its technical
              condition and the outcomes you need.
            </P>
            <P>
              Our{' '}
              <Link href={PARENT} className={linkClass}>
                software maintenance and support solutions
              </Link>{' '}
              form part of the wider services available through {PARENT}. If you need{' '}
              <Link href={SOFTWARE_DEVELOPMENT} className={linkClass}>
                wider development services
              </Link>{' '}
              alongside ongoing maintenance, visit {SOFTWARE_DEVELOPMENT}.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Software Maintenance and Support Services</H2>
            <P>
              Our software support and maintenance services cover the work needed to maintain, fix and improve existing
              applications. The exact scope depends on your software, its technical condition and your business
              requirements.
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
          <div className="max-w-5xl">
            <H2>Our Software Maintenance and Support Process</H2>
            <P>
              Our process begins with understanding the application. We then agree on the work and plan how changes will
              be handled.
            </P>
          </div>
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
                  <Blocks blocks={f.answer} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing paragraph */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <p className="mx-auto max-w-5xl font-body text-lg leading-8 text-white/90">
            For businesses looking to outsource software maintenance and support services, Clickmasters can first assess
            the existing application and discuss a suitable maintenance arrangement. We provide software maintenance and
            support in the UK for businesses with different application needs. A software maintenance and support plan
            can be shaped around the application&apos;s condition, required tasks and ongoing priorities, rather than
            assuming every business needs the same arrangement. As a software maintenance and support company, we aim to
            make the scope and responsibilities clear before work begins.
          </p>
        </div>
      </section>
    </main>
  );
}
