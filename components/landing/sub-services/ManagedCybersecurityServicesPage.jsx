// components/landing/sub-services/ManagedCybersecurityServicesPage.jsx
// Dedicated content for /cybersecurity/managed-cybersecurity-services
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each destination linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const MANAGED_CYBERSECURITY_SLUG = 'managed-cybersecurity-services';
export const MANAGED_CYBERSECURITY_META_TITLE = 'Managed Cybersecurity Services UK | Clickmasters';
export const MANAGED_CYBERSECURITY_META_DESCRIPTION =
  'Clickmasters provides managed cybersecurity services for UK businesses, including endpoint protection, cloud security, Microsoft 365 security, vulnerability and patch management.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Rich text: a plain string, or an array of strings and { text, href } link segments.
function Rich({ parts }) {
  if (typeof parts === 'string') return parts;
  return parts.map((part, i) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Link key={i} href={part.href} className={linkClass}>
        {part.text}
      </Link>
    )
  );
}

// Visible FAQs (numbered as supplied). The FAQPage schema uses the same
// questions and answers without the list number.
const managedCybersecurityFaqs = [
  {
    number: '1.',
    question: 'What are managed cybersecurity services?',
    answer:
      'Managed cybersecurity services provide ongoing support to help businesses manage and improve the security of their technology. Depending on the service, this may include endpoint, cloud, Microsoft 365 and identity security, vulnerability and patch management, and security reporting.',
  },
  {
    number: '2.',
    question: 'Why does a business need managed cybersecurity services?',
    answer:
      'Businesses rely on connected systems, cloud platforms and online applications. Regular security management helps them maintain protection, address known weaknesses and keep security requirements up to date.',
  },
  {
    number: '3.',
    question: 'What is included in managed cybersecurity services?',
    answer:
      'The service can include ongoing cybersecurity management, endpoint security, cloud security, Microsoft 365 security, identity and access management, vulnerability and patch management support, and general security monitoring and reporting. The final scope depends on your business requirements.',
  },
  {
    number: '4.',
    question: 'Are managed cybersecurity services suitable for small businesses?',
    answer:
      'Yes. Small businesses can benefit from ongoing support when they do not have the resources to manage every security task internally. The service can be shaped around their systems, users and security requirements.',
  },
  {
    number: '5.',
    question: 'Can managed cybersecurity services work with our existing IT provider?',
    answer:
      'Yes. The service can be discussed alongside your existing IT arrangements. Responsibilities, access permissions and communication should be clearly defined so security work fits with your current IT support.',
  },
  {
    number: '6.',
    question: 'Do managed cybersecurity services include Microsoft 365 and cloud security?',
    answer:
      'They can include support for Microsoft 365 and cloud security, depending on the service scope. This may cover security settings, user permissions, access arrangements and configuration requirements.',
  },
  {
    number: '7.',
    question: 'How much do managed cybersecurity services cost in the UK?',
    answer:
      'The cost depends on factors such as the number of users and devices, systems covered, level of ongoing support and reporting requirements. Discovery is paid. If you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    number: '8.',
    question: 'How do we get started with managed cybersecurity services?',
    answer:
      'Contact Clickmasters to discuss your business, existing systems and security requirements. We can arrange a paid discovery engagement to understand the scope and recommend suitable next steps. If you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
];

export const managedCybersecurityFaqSchemaItems = managedCybersecurityFaqs.map(({ question, answer }) => ({
  question,
  answer,
}));

// Each service: intro paragraphs, a lead-in line, bullets and an optional closing paragraph.
const services = [
  {
    title: 'Ongoing Cybersecurity Management',
    intro: [
      'Security needs change as businesses add users, applications, devices and services. We help manage ongoing security activities so important areas receive regular attention.',
      'This can include:',
    ],
    items: [
      'Managing day-to-day security requirements.',
      'Keeping security practices aligned with business changes.',
      'Coordinating agreed security improvements.',
      'Supporting the management of security risks.',
      'Helping maintain consistent security practices across business systems.',
    ],
    outro: 'This gives your organisation a more structured approach to managing cybersecurity over time.',
  },
  {
    title: 'Endpoint Security Management',
    intro: [
      'Laptops, desktops and servers can expose businesses to security risks if they are not properly protected and maintained. Endpoint security helps organisations protect these devices and reduce avoidable weaknesses.',
      'Our support can cover:',
    ],
    items: [
      'Managing endpoint protection arrangements.',
      'Maintaining security settings on supported devices.',
      'Tracking devices that need security updates.',
      'Supporting improvements to device protection.',
      'Helping maintain endpoint security as your business grows.',
    ],
    outro: 'The work depends on the devices, systems and security tools included in the service.',
  },
  {
    title: 'Cloud Security Management',
    intro: [
      'Cloud platforms support business applications, data storage and daily operations. Poor access settings, outdated configurations and unnecessary permissions can increase security risks.',
      'We help businesses manage cloud security requirements, including:',
    ],
    items: [
      'Checking cloud security configurations.',
      'Improving settings that may expose systems or data.',
      'Managing user access and permissions.',
      'Supporting secure configuration practices.',
      'Keeping cloud security requirements aligned with changes to your environment.',
    ],
    outro: 'The support provided depends on your cloud platform and the services your business uses.',
  },
  {
    title: 'Microsoft 365 Security Management',
    intro: [
      'Microsoft 365 is often central to business communication, document sharing and collaboration. Its security settings need attention as users, devices and access requirements change.',
      'Our support can include:',
    ],
    items: [
      'Managing Microsoft 365 security settings.',
      'Maintaining user access and permissions.',
      'Supporting multi-factor authentication arrangements.',
      'Addressing account settings that need improvement.',
      'Helping protect business accounts and information.',
    ],
    outro: 'We consider your existing Microsoft 365 setup and business requirements before defining the work.',
  },
  {
    title: 'Identity and Access Security',
    intro: [
      'User accounts are a key part of business security. Unnecessary permissions, inactive accounts and weak access arrangements can create risks for company systems and information.',
      'We help businesses manage identity and access requirements through activities such as:',
    ],
    items: [
      'Managing user accounts and access permissions.',
      'Removing or updating unnecessary access where authorised.',
      'Supporting least-privilege access practices.',
      'Maintaining multi-factor authentication arrangements.',
      'Aligning user access with staff roles and responsibilities.',
    ],
    outro: 'This helps keep access appropriate as people join, leave or change roles.',
  },
  {
    title: 'Vulnerability and Patch Management Support',
    intro: [
      'Software weaknesses and missing security updates can leave systems exposed. Vulnerability and patch management focus on keeping software up to date and reducing known security weaknesses.',
      'Our ongoing support can include:',
    ],
    items: [
      'Tracking known software vulnerabilities.',
      'Prioritising issues according to their potential risk.',
      'Managing security update requirements.',
      'Coordinating patches for covered systems.',
      'Keeping records of outstanding updates and improvements.',
      'Helping maintain a more consistent patching process.',
    ],
    outro: [
      'Where further technical assessment is needed, we can discuss ',
      { text: 'security audits', href: `${SITE}/cybersecurity/security-audits` },
      ' and ',
      { text: 'penetration testing', href: `${SITE}/cybersecurity/penetration-testing` },
      ' as separate services.',
    ],
  },
  {
    title: 'Security Monitoring and Reporting',
    intro: [
      'Security monitoring and reporting help businesses maintain visibility into their technology environment. They provide information about security activity, outstanding concerns and areas that may need attention.',
      'Our support can include:',
    ],
    items: [
      'Reviewing available security information.',
      'Tracking reported security concerns.',
      'Preparing updates on relevant findings.',
      'Summarising ongoing security activities.',
      'Sharing recommendations for further improvements.',
    ],
    outro:
      'Reporting arrangements are discussed as part of the service. This helps your team understand the current position and make informed decisions about security priorities.',
  },
];

const reasons = [
  {
    title: 'Experience Across Business Technology',
    text: 'Our experience across software and technology projects helps us understand how business systems work together. This supports a practical approach to managing security requirements across different technology environments.',
  },
  {
    title: 'Support Based on Your Requirements',
    text: 'Every business has a different technology environment. We consider your existing systems, business priorities and security needs before defining the work. This keeps the service relevant to your organisation.',
  },
  {
    title: 'Clear Communication',
    text: 'Security concerns can be difficult to understand without technical knowledge. We explain findings and recommendations in clear language so your team can understand the issues and decide what needs to happen next.',
  },
  {
    title: 'Attention to Ongoing Security Needs',
    text: 'Security is not a one-time task. New users, software changes, cloud services and business growth can affect your security requirements. We help manage ongoing security activities as your environment changes.',
  },
  {
    title: 'A Practical Approach to Improvement',
    text: [
      'We focus on relevant security concerns and practical ways to address them. Recommendations take account of your systems, business operations and available resources. Where relevant, our ',
      {
        text: 'cyber security compliance services',
        href: `${SITE}/cybersecurity/cybersecurity-compliance-services`,
      },
      ' can also support your wider security and compliance requirements.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Understand Your Business and Systems',
    text: [
      'We begin by discussing your organisation, technology environment and current security arrangements. This helps us understand the systems you use and where support may be needed.',
      'Discovery is paid. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Establish Your Security Priorities',
    text: [
      'We discuss your main security concerns, existing arrangements and business requirements. This helps determine which areas need attention first.',
    ],
  },
  {
    title: '3. Define the Service',
    text: [
      'We set out the activities, systems, responsibilities and reporting arrangements included in the service. You will understand what is covered and what falls outside its scope.',
    ],
  },
  {
    title: '4. Begin Ongoing Security Support',
    text: [
      'Once the arrangements are in place, we begin the relevant management activities. These may include endpoint, cloud, Microsoft 365, identity, vulnerability and patch management support.',
    ],
  },
  {
    title: '5. Monitor and Report on Security Activities',
    text: [
      'We review the available security information and provide updates on relevant concerns and ongoing work. Reporting follows the arrangements established for your service.',
    ],
  },
  {
    title: '6. Discuss Improvements and Next Steps',
    text: [
      'As your systems and business requirements change, we discuss suitable security improvements and outstanding priorities. This helps keep ongoing support aligned with your organisation.',
    ],
  },
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

function H2({ children }) {
  return (
    <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
  );
}

function P({ children, className = '' }) {
  return <p className={`mt-5 font-body text-lg leading-8 text-slate-600 ${className}`}>{children}</p>;
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function ManagedCybersecurityServicesPage() {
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
              Managed Cybersecurity Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Cybersecurity needs regular attention. As businesses rely on cloud platforms, Microsoft 365, connected
              devices and online systems, security risks can develop as their technology changes.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides Managed Cybersecurity Services to help UK businesses manage their security needs
              over time. We help organisations manage areas such as endpoint protection, cloud security, Microsoft
              365, identity security, vulnerabilities and software updates.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach focuses on understanding your systems, addressing security concerns and providing ongoing
              support based on your business requirements. Whether you need help managing existing security measures
              or improving how your systems are protected, we can discuss a suitable approach.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Explore our{' '}
              <Link href={`${SITE}/cybersecurity`} className={heroLinkClass}>
                cybersecurity services
              </Link>{' '}
              or{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                contact us
              </Link>{' '}
              to discuss your requirements.
            </p>
            <div className="mt-5 font-body text-lg leading-8 text-white/90 break-words">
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
              Clickmasters is a software development and technology services company with over 10 years of experience.
              We have delivered more than 200 projects, served over 50 clients and worked across 12+ industries.
            </P>
            <P>
              Our work involves understanding business systems, technical requirements and the challenges organisations
              face as their technology grows. This experience helps us consider cybersecurity as part of the wider
              technology environment, rather than treating it as a separate task.
            </P>
            <P>
              We work with businesses to understand their current setup, discuss security priorities and provide
              support that reflects their systems and operational needs.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Managed Cybersecurity Services</H2>
          <P className="max-w-5xl">
            Our managed cybersecurity services help businesses maintain and improve security across their technology
            environment. We tailor the service to the systems, priorities and support requirements of each
            organisation.
          </P>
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
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className={cardText}>
                  <Rich parts={s.outro} />
                </p>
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">
                  <Rich parts={r.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Managed Cybersecurity Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                {step.text.map((text) => (
                  <p key={text} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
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
            {managedCybersecurityFaqs.map((f, i) => (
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
                  <p className={cardText}>{f.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
