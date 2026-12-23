// components/landing/sub-services/CybersecurityCompliancePage.jsx
// Dedicated content for /cybersecurity/cybersecurity-compliance-services
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each destination linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const CYBERSECURITY_COMPLIANCE_SLUG = 'cybersecurity-compliance-services';
export const CYBERSECURITY_COMPLIANCE_META_TITLE = 'Cyber Security Compliance Services UK | Clickmasters';
export const CYBERSECURITY_COMPLIANCE_META_DESCRIPTION =
  'Cyber security compliance services for UK businesses. Identify compliance gaps, assess security risks and prepare for relevant standards and audits.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Visible FAQs (numbered as supplied). Answers are paragraphs, with optional
// bullets and closing paragraphs. The FAQPage schema uses the same questions
// and answers without the list number.
const complianceFaqs = [
  {
    number: '1.',
    question: 'What are cyber security compliance services?',
    intro: [
      'Cyber security compliance services help organisations understand and address the security requirements that apply to their business.',
      'They may include gap assessments, risk reviews, policy and documentation support, security control reviews and preparation for relevant standards or audits.',
      'The purpose is to help an organisation understand its current position and identify practical improvements.',
    ],
  },
  {
    number: '2.',
    question: 'Which cyber security compliance standards apply to UK businesses?',
    intro: [
      'It depends on the organisation, its industry, the information it handles and its customer or supplier requirements.',
      'Common examples include:',
    ],
    items: [
      'ISO/IEC 27001:2022 for information security management.',
      'Cyber Essentials for protection against common online threats.',
      'UK GDPR and the Data Protection Act 2018 for personal data security.',
      'PCI DSS for organisations within the payment card data environment.',
      'NIS Regulations and the Cyber Assessment Framework for organisations within their scope.',
      'SOC 2 where relevant to customer or international business requirements.',
    ],
    outro: [
      'Not every framework applies to every business. You should establish which legal, regulatory and contractual requirements are relevant before choosing a compliance approach.',
    ],
  },
  {
    number: '3.',
    question: 'What is the difference between ISO/IEC 27001:2022 and Cyber Essentials?',
    intro: [
      'ISO/IEC 27001:2022 sets requirements for an Information Security Management System. It provides a structured approach to managing information security risks and improving security controls.',
      'Cyber Essentials focuses on five technical control areas designed to protect organisations against common online threats.',
      "Cyber Essentials Plus adds an independent technical assessment. ISO/IEC 27001 certification involves an independent certification audit of the organisation's ISMS.",
      'The two schemes have different purposes. The right choice depends on your business risks, customer requirements and compliance objectives.',
    ],
  },
  {
    number: '4.',
    question: 'Is cyber security compliance mandatory for UK businesses?',
    intro: [
      'There is no single cyber security certification that every UK business must obtain.',
      'However, organisations may have legal, regulatory or contractual security obligations. For example, UK GDPR requires appropriate technical and organisational measures to protect personal data.',
      'Some organisations may also fall within specific sector regulations or need to meet security requirements set by customers, suppliers or public sector contracts.',
      "The requirements should be assessed against the organisation's activities and circumstances. This is not a substitute for legal advice.",
    ],
  },
  {
    number: '5.',
    question: 'What happens during a cyber security compliance gap assessment?',
    intro: [
      'A gap assessment compares your current security arrangements with the requirements of a relevant standard, framework or agreed compliance objective.',
      'The review may cover policies, security controls, access management, risk records, supplier arrangements and supporting evidence.',
      'The findings identify areas that appear to meet the reviewed requirements, gaps that need attention and actions your organisation may consider.',
      'The exact assessment scope and outputs should be agreed before the work begins.',
    ],
  },
  {
    number: '6.',
    question: 'Can Clickmasters help prepare for ISO 27001 certification?',
    intro: [
      'Clickmasters can support agreed ISO/IEC 27001:2022 readiness and ISMS activities. This may include reviewing current arrangements, identifying gaps, assessing risk documentation and supporting relevant policies and evidence.',
      'Clickmasters does not issue ISO 27001 certification and cannot guarantee that an organisation will achieve it. Certification is decided by an independent certification body following its assessment.',
    ],
  },
  {
    number: '7.',
    question: 'How much do cyber security compliance services cost?',
    intro: [
      'The cost depends on the size and complexity of your organisation, the systems in scope, the framework involved and the amount of assessment or implementation support required.',
      'A focused gap assessment may have a different scope from a wider ISO/IEC 27001 readiness project. Supplier reviews, technical assessments and documentation work can also affect the overall scope.',
      'Clickmasters begins with paid discovery to understand your requirements and define the work. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '8.',
    question: 'How can a business maintain cyber security compliance?',
    intro: [
      'Maintaining compliance involves keeping security controls, policies, responsibilities and evidence up to date.',
      'Businesses should review security risks, manage user access, apply relevant updates, maintain accurate records and address identified gaps. They should also review supplier risks and update their processes when systems, business activities or requirements change.',
      "The review frequency and activities depend on the organisation's risks and applicable requirements. Compliance should be part of normal business and technology processes, not only an activity before an audit.",
    ],
  },
];

export const cybersecurityComplianceFaqSchemaItems = complianceFaqs.map(
  ({ question, intro, items = [], outro = [] }) => ({
    question,
    answer: [...intro, ...items, ...outro].join(' '),
  })
);

// Each service: intro paragraphs, bullets, then optional closing paragraphs.
const services = [
  {
    title: 'Cyber Security Compliance Gap Assessment',
    intro: [
      'A gap assessment helps you understand the difference between your current security arrangements and the requirements you need to meet.',
      'We review relevant policies, processes, technical controls and available evidence. This helps identify missing controls, unclear responsibilities and areas that may need improvement.',
      'The assessment can cover:',
    ],
    items: [
      'Current security policies and procedures.',
      'Access controls and user permissions.',
      'Information and asset management.',
      'Security risk assessment and treatment.',
      'Vulnerability and update management.',
      'Incident response arrangements.',
      'Supplier and third-party security requirements.',
      'Existing compliance evidence and records.',
    ],
    outro: ['You receive a clearer view of the gaps identified and the actions that may help address them.'],
  },
  {
    title: 'ISO/IEC 27001:2022 Readiness and ISMS Support',
    intro: [
      'ISO/IEC 27001:2022 provides requirements for establishing, implementing, maintaining and continually improving an Information Security Management System (ISMS).',
      'Businesses may use the standard to structure their information security management and demonstrate their approach to protecting information.',
      'Our support can include:',
    ],
    items: [
      'Reviewing your current information security arrangements.',
      'Assessing readiness against relevant ISO/IEC 27001:2022 requirements.',
      'Reviewing information security risks and risk treatment plans.',
      'Supporting the development of relevant policies and procedures.',
      'Reviewing control ownership and supporting evidence.',
      'Helping identify documentation and implementation gaps.',
      'Supporting preparation for internal reviews and certification audits.',
    ],
    outro: [
      'The scope may include relevant ISMS requirements in clauses 4–10 and applicable Annex A controls. The Statement of Applicability, risk assessment and risk treatment plan may also form part of the review.',
      'Clickmasters does not issue ISO 27001 certification. Certification decisions are made by an independent certification body. Our support does not guarantee that an organisation will achieve certification.',
    ],
  },
  {
    title: 'Cyber Essentials and Cyber Essentials Plus Readiness',
    intro: [
      'Cyber Essentials is a UK government-backed scheme designed to help organisations protect themselves against common online threats. It focuses on five technical control areas:',
    ],
    items: [
      'Firewalls.',
      'Secure configuration.',
      'Security update management.',
      'User access control.',
      'Malware protection.',
    ],
    outro: [
      "Cyber Essentials Plus includes an independent technical assessment of an organisation's security controls.",
      'We can help review relevant technical arrangements, identify potential gaps and understand what may need attention before an organisation applies for certification.',
      'The support may cover device security, access permissions, secure settings, software updates and malware protection.',
      'Clickmasters does not issue Cyber Essentials or Cyber Essentials Plus certification. Certification must be obtained through the appropriate authorised certification route. We do not guarantee certification.',
    ],
  },
  {
    title: 'UK GDPR Security Compliance Support',
    intro: [
      'The UK GDPR and Data Protection Act 2018 include requirements relating to the security of personal data.',
      "Organisations must use appropriate technical and organisational measures to protect personal data. The measures needed depend on the nature of the information, the risks involved and the organisation's circumstances.",
      'Our technical security review may consider:',
    ],
    items: [
      'How personal data is collected, stored and processed.',
      'Access permissions and authentication controls.',
      'Data protection within applications and databases.',
      'Secure configuration and system updates.',
      'Data backup and recovery arrangements.',
      'Security incident procedures.',
      'Relevant supplier and third-party access.',
      'Existing technical and organisational security measures.',
    ],
    outro: [
      "This work focuses on the security aspects of data protection. It does not replace legal advice or a full legal assessment of an organisation's UK GDPR obligations.",
    ],
  },
  {
    title: 'Information Security Policies and Documentation',
    intro: [
      'Clear policies help employees understand their security responsibilities and provide evidence of how an organisation manages information security.',
      'We can review existing documentation and help identify areas that may need to be created, updated or clarified.',
      'Depending on the agreed scope, this may include:',
    ],
    items: [
      'Information security policies.',
      'Access control policies.',
      'Acceptable use policies.',
      'Asset management procedures.',
      'Incident response procedures.',
      'Backup and recovery documentation.',
      'Supplier security requirements.',
      'Risk assessment records.',
      'Control ownership and evidence records.',
    ],
    outro: [
      'Documents should reflect how your organisation actually works. Policies that are not followed or supported by suitable controls may not provide meaningful evidence of security practices.',
    ],
  },
  {
    title: 'Cyber Security Risk and Compliance Assessment',
    intro: [
      'Compliance requirements should be considered alongside the security risks an organisation faces.',
      'A risk and compliance assessment helps connect business risks with the controls and processes used to manage them.',
      'We can review relevant areas such as:',
    ],
    items: [
      'Information assets and their ownership.',
      'Potential threats and vulnerabilities.',
      'Access to systems and sensitive information.',
      'Security risks linked to applications and infrastructure.',
      'Existing controls and their effectiveness.',
      'Risk treatment actions and responsibilities.',
      'Supplier and third-party risks.',
      'Evidence used to support compliance activities.',
    ],
    outro: ['The findings can help your team prioritise improvements based on the risks and requirements identified.'],
  },
  {
    title: 'Supplier and Third-Party Compliance',
    intro: [
      "Suppliers, contractors and technology partners may access business systems or process information on your behalf. Their security arrangements can therefore affect your organisation's risk and compliance position.",
      'We can help review relevant supplier security requirements and identify areas that may need further attention.',
      'This may include:',
    ],
    items: [
      'Reviewing supplier security questionnaires and available evidence.',
      'Identifying access to systems and business information.',
      'Reviewing relevant contractual security requirements.',
      'Considering third-party risks within your risk assessment.',
      'Identifying gaps in supplier responsibilities and documentation.',
      'Supporting a more consistent approach to supplier security reviews.',
    ],
    outro: [
      'The assessment should reflect the level of access, type of information and risks associated with each supplier.',
    ],
  },
  {
    title: 'PCI DSS and Other Framework Requirements',
    intro: [
      'Some businesses need to consider additional security frameworks because of their industry, payment activities, customer contracts or supply chain requirements.',
      'For example, PCI DSS applies to organisations that store, process or transmit payment card data, subject to the relevant scope and requirements.',
      'Other frameworks may include the NIS Regulations, the Cyber Assessment Framework (CAF), SOC 2 or the NHS Data Security and Protection Toolkit. These do not apply to every UK business. Their relevance depends on the organisation and its activities.',
      'We can help review the technical and security requirements relevant to your agreed scope, identify potential gaps and clarify areas that may need specialist or independent assessment.',
    ],
  },
];

const reasons = [
  {
    title: 'Technology-Aware Approach',
    text: [
      'Compliance requirements often affect software, applications, cloud environments, databases and business systems.',
      'Our software development experience helps us consider how technology decisions relate to information security. We look beyond documentation to understand the systems and processes that support your organisation.',
    ],
  },
  {
    title: 'Clear Findings and Practical Priorities',
    text: [
      'A compliance review should help you understand what needs attention.',
      'We aim to explain identified gaps in clear language and distinguish between existing controls, missing evidence and areas that may require technical or process improvements.',
      'This gives your team a more useful basis for planning the next steps.',
    ],
  },
  {
    title: 'Focus on Your Requirements',
    text: [
      'Not every organisation needs the same standards or controls.',
      'We consider your business activities, information assets, customer requirements and relevant regulatory or contractual obligations. This helps keep the agreed work focused on your actual requirements rather than applying an unsuitable checklist.',
    ],
  },
  {
    title: 'Clear Scope and Responsibilities',
    text: [
      'Compliance work can involve management, IT, security, legal, procurement and external auditors.',
      'We clarify the agreed scope, expected outputs and responsibilities so that everyone understands what the work covers and which activities remain outside it.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Paid Discovery',
    text: [
      'We begin by understanding your business, technology environment and compliance objectives.',
      'Discovery is a paid activity. We use it to understand the requirements, identify the relevant systems and establish the initial scope. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Scope and Framework Review',
    text: [
      'We identify the standards, regulations or contractual requirements relevant to the agreed work.',
      'This may involve ISO/IEC 27001:2022, Cyber Essentials, UK GDPR security requirements, PCI DSS or other applicable frameworks.',
      'We also clarify which areas are included and identify any requirements that need a separate specialist or independent assessment.',
    ],
  },
  {
    title: '3. Current-State Assessment',
    text: [
      'We review the relevant security controls, policies, processes and available evidence.',
      'Depending on the scope, this may include access management, system configuration, information assets, risk records, supplier arrangements and incident response procedures.',
    ],
  },
  {
    title: '4. Findings and Action Plan',
    text: [
      'We document the gaps and areas that need attention.',
      'The findings help distinguish between missing controls, incomplete documentation, unclear responsibilities and other improvement needs. We then identify practical actions for your team to consider.',
    ],
  },
  {
    title: '5. Agreed Documentation and Improvements',
    text: [
      'Where included in the agreed scope, we help review or develop relevant policies, procedures, technical requirements and supporting documentation.',
      'Any implementation work is based on the agreed responsibilities and project scope.',
    ],
  },
  {
    title: '6. Review and Next Steps',
    text: [
      'We review the agreed outputs and explain the remaining actions.',
      'Where an independent audit, certification assessment, legal opinion or specialist review is required, we clarify the relevant boundary and next step. Certification decisions remain with the appropriate independent certification body.',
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

function P({ children, className = '' }) {
  return <p className={`mt-5 font-body text-lg leading-8 text-slate-600 ${className}`}>{children}</p>;
}

function Paragraphs({ blocks = [] }) {
  return blocks.map((text) => (
    <p key={text} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
      {text}
    </p>
  ));
}

// Paragraphs, optional bullets, optional closing paragraphs.
function Copy({ intro, items, outro }) {
  return (
    <>
      <Paragraphs blocks={intro} />
      {items && (
        <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <Paragraphs blocks={outro} />
    </>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function CybersecurityCompliancePage() {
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
              Cyber Security Compliance Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Cyber security compliance can be difficult to manage when policies, security controls, responsibilities
              and audit evidence are spread across different teams and systems.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters helps UK businesses understand their cyber security compliance requirements, identify gaps
              and plan practical improvements. We focus on the security measures, processes and technical controls that
              support relevant standards and regulatory requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need to review your current security arrangements, prepare for an audit or understand what a
              framework requires, we can help you assess your position and define the next steps.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our work considers how your software, applications, infrastructure, data and business processes affect
              information security. This helps connect compliance requirements with the technology your organisation
              uses.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              To discuss your requirements,{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                contact Clickmasters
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
              Clickmasters is a software development company with experience delivering technology projects for
              businesses across different industries.
            </P>
            <P>
              We have more than 10 years of experience, delivered 200+ projects, served 50+ clients and worked across
              12+ industries.
            </P>
            <P>
              Our work covers software development, web and mobile applications, AI solutions and other technology
              services. This experience helps us understand how security requirements relate to the systems businesses
              use every day.
            </P>
            <P>
              Cyber security compliance is not only about writing policies or preparing documents. It also involves
              understanding how information is collected, stored, accessed, processed and protected.
            </P>
            <P>
              We take a practical approach. We look at your requirements, review the relevant security arrangements and
              help identify areas that need attention. The scope of work is agreed around your organisation, technology
              and compliance objectives.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Cyber Security Compliance Services</H2>
          <P className="max-w-5xl">
            Our cyber security compliance services help businesses review security requirements, assess existing
            controls and prepare for relevant standards and audits.
          </P>
          <P className="max-w-5xl">
            The exact scope depends on your industry, the information you handle, your customer and supplier
            requirements, and the frameworks that apply to your organisation.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Copy intro={s.intro} items={s.items} outro={s.outro} />
              </article>
            ))}
          </div>
          <div className="mt-12 max-w-5xl">
            <P>
              For wider security requirements, explore our{' '}
              <Link href={`${SITE}/cybersecurity`} className={linkClass}>
                cybersecurity services
              </Link>
              .
            </P>
            <P>
              If you need a separate review of your security controls, see our{' '}
              <Link href={`${SITE}/cybersecurity/security-audits`} className={linkClass}>
                cyber security audit services
              </Link>
              .
            </P>
            <P>
              For organisations looking for ongoing security support, our{' '}
              <Link href={`${SITE}/cybersecurity/managed-cybersecurity-services`} className={linkClass}>
                managed cybersecurity services
              </Link>{' '}
              are described here.
            </P>
            <P>
              Where technical testing is required, you can also review our{' '}
              <Link href={`${SITE}/cybersecurity/penetration-testing`} className={linkClass}>
                penetration testing services
              </Link>
              .
            </P>
          </div>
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
                {r.text.map((text) => (
                  <p key={text} className="mt-3 font-body text-base leading-7 text-slate-600">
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
          <H2>Our Cyber Security Compliance Process</H2>
          <P className="max-w-5xl">
            Our process provides a structured way to understand your requirements, review your current position and
            identify practical actions.
          </P>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <div className="max-w-4xl">
                  <Paragraphs blocks={step.text} />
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
            {complianceFaqs.map((f, i) => (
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
                  <Copy intro={f.intro} items={f.items} outro={f.outro} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
