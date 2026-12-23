// components/landing/sub-services/SecurityAuditsPage.jsx
// Dedicated content for /cybersecurity/security-audits
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each destination linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const SECURITY_AUDITS_SLUG = 'security-audits';
export const SECURITY_AUDITS_META_TITLE = 'Cyber Security Audit Services UK | Clickmasters';
export const SECURITY_AUDITS_META_DESCRIPTION =
  'Clickmasters provides cyber security audit services for UK businesses, reviewing applications, cloud infrastructure, source code, access controls and security configurations.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied, one string per answer paragraph). The
// FAQPage schema uses the same questions and answers without the list number.
const securityAuditsFaqs = [
  {
    number: '1.',
    question: 'What is a cyber security audit?',
    answer: [
      "A cyber security audit is a structured review of an organisation's systems, configurations and security controls. It helps identify weaknesses, understand risks and determine where improvements may be needed. The scope can include applications, cloud infrastructure, source code, access management and security policies.",
    ],
  },
  {
    number: '2.',
    question: 'How much does a cyber security audit cost in the UK?',
    answer: [
      'The cost depends on the systems being reviewed, the number of audit areas, technical complexity and the level of detail required. A focused application review may require a different level of work from a broader assessment covering applications, cloud infrastructure and access controls.',
      'Discovery is paid. If you proceed with the project, the discovery fee is adjusted against the project cost. The scope can then be used to define the work involved.',
    ],
  },
  {
    number: '3.',
    question: 'How long does a cyber security audit take?',
    answer: [
      'The duration depends on the size and complexity of the environment, the number of systems included and how quickly the required information is available. A focused review may take less time than a broader assessment. The expected schedule can be discussed once the scope is understood.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between a cyber security audit and penetration testing?',
    answer: [
      'A cyber security audit reviews selected systems, configurations, policies and controls to understand security risks and identify gaps. Penetration testing involves authorised testing to find and validate exploitable weaknesses in a defined target.',
      'The two services have different objectives and can support each other. The right choice depends on what your business needs to assess.',
    ],
  },
  {
    number: '5.',
    question: 'Can a cyber security audit help with ISO 27001 and Cyber Essentials?',
    answer: [
      'Yes. A scoped gap assessment can review relevant controls and identify areas that may need improvement against ISO/IEC 27001 or Cyber Essentials requirements. It can help your organisation prepare documentation and plan corrective actions.',
      'A gap assessment is not an independent certification audit, and Clickmasters does not issue ISO 27001 or Cyber Essentials certification.',
    ],
  },
  {
    number: '6.',
    question: 'What should we prepare before a cyber security audit?',
    answer: [
      'Preparation depends on the agreed scope. Useful information may include system architecture, application details, cloud configurations, access policies, security documentation and relevant technical contacts. Having this information available can help the review progress more smoothly.',
    ],
  },
  {
    number: '7.',
    question: 'How often should a business carry out a cyber security audit?',
    answer: [
      'The right frequency depends on your systems, risk level, business changes and regulatory or contractual requirements. Businesses may also need a review after major technology changes, new integrations or changes to important security controls. An audit should reflect the risks and needs of the organisation.',
    ],
  },
  {
    number: '8.',
    question: 'Does a cyber security audit guarantee that our business will not experience a breach?',
    answer: [
      'No. An audit provides a review of the agreed systems and controls at a particular point in time. It cannot identify every possible weakness or prevent every future attack. New vulnerabilities, changes to systems and emerging threats can create risks after the review. Regular security improvements and ongoing risk management remain important.',
    ],
  },
];

export const securityAuditsFaqSchemaItems = securityAuditsFaqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

// Each service: intro paragraphs ending in a lead-in line, bullets and a closing paragraph.
const services = [
  {
    title: 'Application Security Audit',
    intro: [
      'We review web applications, mobile applications and APIs to identify weaknesses in application design, configuration and access controls.',
      'The review can cover:',
    ],
    items: [
      'Authentication and authorisation.',
      'User roles and permissions.',
      'Session management and account security.',
      'Input validation and error handling.',
      'Application configuration.',
      'API access and connectivity.',
      'Administrative functions and sensitive data access.',
      'Relevant risks identified through OWASP guidance.',
    ],
    outro:
      'The aim is to identify weaknesses that could expose systems or data and explain how they can be addressed.',
  },
  {
    title: 'Cloud Infrastructure Security Audit',
    intro: [
      'Cloud environments can become exposed through weak permissions, unsafe configurations and poor access controls. We review relevant cloud settings and security practices to identify potential risks.',
      'The review can cover:',
    ],
    items: [
      'Identity and access management.',
      'Privileged accounts and multi-factor authentication.',
      'User and service permissions.',
      'Network rules and security groups.',
      'Cloud storage permissions.',
      'Encryption settings.',
      'Logging and monitoring configurations.',
      'Relevant infrastructure security settings.',
    ],
    outro: 'The findings help your team understand where cloud security controls may need improvement.',
  },
  {
    title: 'Source Code Security Review',
    intro: [
      'A source code security review examines code for weaknesses that could affect application security. It can help identify problems before they lead to data exposure or unauthorised access.',
      'Depending on the agreed scope, the review can cover:',
    ],
    items: [
      'Authentication and authorisation logic.',
      'Input validation and data handling.',
      'Potential injection weaknesses.',
      'Hardcoded credentials and exposed secrets.',
      'Third-party libraries and dependencies.',
      'Error handling and application configuration.',
      'Relevant findings from automated code analysis.',
      'Manual review of selected code areas, where included in scope.',
    ],
    outro: 'We explain identified issues and provide recommendations to help your development team address them.',
  },
  {
    title: 'Identity, Access and Secrets Audit',
    intro: [
      'Weak access controls can allow people or systems to reach information they do not need. We review how accounts, permissions and credentials are managed.',
      'The review can cover:',
    ],
    items: [
      'User accounts and access permissions.',
      'Privileged access.',
      'Multi-factor authentication.',
      'Role-based access control.',
      'Account creation and removal processes.',
      'Service accounts.',
      'API keys, tokens and stored secrets.',
      'Access to important systems and data.',
    ],
    outro: 'This helps identify unnecessary access and weaknesses in identity and credential management.',
  },
  {
    title: 'Security Headers and TLS Configuration Review',
    intro: [
      'Secure communication and browser security settings help protect users and applications. We review relevant website and application configurations to identify potential weaknesses.',
      'The review can cover:',
    ],
    items: [
      'HTTPS configuration.',
      'TLS settings and certificate status.',
      'HTTP security headers.',
      'Content Security Policy.',
      'Secure cookie settings.',
      'Browser-facing security configurations.',
    ],
    outro: 'Recommendations are based on the systems and configurations included in the agreed scope.',
  },
  {
    title: 'Security Compliance Readiness and Gap Assessment',
    intro: [
      'Businesses may need to review their security controls against recognised frameworks, customer requirements or internal policies. A gap assessment can help identify areas that need attention.',
      'Depending on your requirements, the review may consider:',
    ],
    items: [
      'Information security policies and procedures.',
      'Access management controls.',
      'Data protection practices.',
      'Security evidence and documentation.',
      'Risk management processes.',
      'Relevant controls within ISO/IEC 27001.',
      'Relevant Cyber Essentials requirements.',
      'UK GDPR-related security practices.',
    ],
    outro:
      'This service helps you understand gaps and prepare an improvement plan. A gap assessment is not an independent certification audit, and Clickmasters does not issue ISO 27001 or Cyber Essentials certification.',
  },
];

const reasons = [
  {
    title: 'Software Engineering Experience',
    text: 'Our experience across applications, APIs, databases and cloud systems helps us understand how software environments work. We consider how security issues may affect systems, users and business operations.',
  },
  {
    title: 'Clear Findings and Recommendations',
    text: 'An audit should explain more than the technical issue. We describe identified weaknesses, their potential impact and the actions that may help reduce the risk.',
  },
  {
    title: 'Scope Based on Your Requirements',
    text: 'You can select a specific audit area or combine several areas into a broader review. The scope is agreed around your systems, priorities and objectives.',
  },
  {
    title: 'Practical Remediation Guidance',
    text: 'We provide recommendations that your technical team can use to plan improvements. Where further development work is required, the next steps can be discussed separately.',
  },
  {
    title: 'Clear Communication',
    text: 'We explain findings in straightforward language. Technical details are presented in a way that helps business owners and technical teams understand the issues and decide what to address.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Initial Discussion and Scope',
    text: [
      'We discuss your systems, business requirements and security concerns. We agree which areas will be reviewed, the objectives of the audit and any limitations.',
      'Discovery is paid. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Evidence Collection',
    text: [
      'We gather the information needed for the agreed review. Depending on the scope, this may include system documentation, architecture details, configurations, access information and relevant security policies.',
    ],
  },
  {
    title: '3. Security Review',
    text: [
      'We examine the agreed systems and controls. This may include application security, cloud configuration, source code, identity management or other selected areas.',
    ],
  },
  {
    title: '4. Risk Analysis and Prioritisation',
    text: [
      'We assess the findings and consider their potential impact on your systems and business. Issues are organised to help your team understand which areas need attention first.',
    ],
  },
  {
    title: '5. Reporting and Recommendations',
    text: [
      'You receive a report covering the agreed scope, findings, relevant evidence and recommended actions. Where appropriate, the report can include priorities to help organise remediation work.',
    ],
  },
  {
    title: '6. Review and Next Steps',
    text: [
      'We discuss the findings and answer questions about the report. Any additional remediation, development or follow-up review can be agreed separately.',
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

export default function SecurityAuditsPage() {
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
              Cyber Security Audit Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Cyber security risks can affect your applications, cloud infrastructure, data and business operations. A
              security audit helps you understand where weaknesses may exist and what needs attention.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides cyber security audit services for UK businesses. We review applications, cloud
              environments, source code, access controls and security configurations to identify risks and recommend
              practical improvements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              You can choose one audit area or combine several areas into a broader security assessment. The scope
              depends on your systems, risks and business needs.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your requirements with our team.{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                Contact us
              </Link>
              .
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
              Clickmasters helps businesses build, improve and maintain software systems. Our experience includes
              applications, APIs, databases, cloud infrastructure and business platforms.
            </P>
            <P>
              We bring over 10 years of experience, with 200+ projects delivered, 50+ clients served and experience
              across 12+ industries.
            </P>
            <P>
              Our software engineering background helps us review how systems are designed, developed and connected. We
              consider security risks in the context of how your technology works and supports your business.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Cyber Security Audit Services</H2>
          <P className="max-w-5xl">
            Our cyber security audit services cover key areas of your technology environment. You can request a focused
            review of one area or combine several areas into a wider assessment.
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
                <p className={cardText}>{s.outro}</p>
              </article>
            ))}
          </div>
          <P className="max-w-5xl">
            For a wider view of our services, explore our{' '}
            <Link href={`${SITE}/cybersecurity`} className={linkClass}>
              cybersecurity services
            </Link>{' '}
            and{' '}
            <Link href={`${SITE}/cybersecurity/cybersecurity-compliance-services`} className={linkClass}>
              cyber security compliance services
            </Link>
            .
          </P>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters</H2>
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
          <H2>Our Cyber Security Audit Process</H2>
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
          <P className="max-w-5xl">
            If you need ongoing support after an audit, explore our{' '}
            <Link href={`${SITE}/cybersecurity/managed-cybersecurity-services`} className={linkClass}>
              managed cybersecurity services
            </Link>
            . For a focused technical test of selected systems, see our{' '}
            <Link href={`${SITE}/cybersecurity/penetration-testing`} className={linkClass}>
              penetration testing service
            </Link>
            .
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {securityAuditsFaqs.map((f, i) => (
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
                  {f.answer.map((text) => (
                    <p key={text} className={cardText}>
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
