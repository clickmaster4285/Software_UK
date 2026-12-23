// components/landing/sub-services/PenetrationTestingPage.jsx
// Dedicated content for /cybersecurity/penetration-testing
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, each destination linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const PENETRATION_TESTING_SLUG = 'penetration-testing';
export const PENETRATION_TESTING_META_TITLE = 'Penetration Testing Services UK | Clickmasters';
export const PENETRATION_TESTING_META_DESCRIPTION =
  'Clickmasters provides penetration testing services in the UK for web applications, APIs, networks, cloud infrastructure and mobile applications.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

// Text blocks are plain strings, or arrays mixing strings and { text, href } links.
const plainText = (block) =>
  Array.isArray(block) ? block.map((part) => (typeof part === 'string' ? part : part.text)).join('') : block;

function RichText({ block }) {
  if (!Array.isArray(block)) return block;
  return block.map((part) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Link key={part.href} href={part.href} className={linkClass}>
        {part.text}
      </Link>
    )
  );
}

// Visible FAQs (numbered as supplied, one block per answer paragraph). The
// FAQPage schema uses the same questions and answers without the list number.
const penetrationTestingFaqs = [
  {
    number: '1.',
    question: 'What are penetration testing services?',
    answer: [
      'Penetration testing services involve authorised security testing of selected applications, networks, infrastructure or other systems. The purpose is to identify weaknesses and validate whether selected issues can be exploited within the agreed scope. The findings help organisations understand security risks and plan improvements.',
    ],
  },
  {
    number: '2.',
    question: 'What is the difference between vulnerability scanning and penetration testing?',
    answer: [
      'Vulnerability scanning uses tools to identify potential security weaknesses. It can help find known issues across systems and applications.',
      'Penetration testing goes further by validating whether selected weaknesses can be exploited within the authorised scope. It can also examine access controls, business logic and the impact of a successful attack. Scanning and penetration testing can support each other, but they are not the same activity.',
    ],
  },
  {
    number: '3.',
    question: 'How much do penetration testing services cost in the UK?',
    answer: [
      'The cost depends on the size and complexity of the assessment. Factors can include the number of applications, APIs, IP addresses, user roles, environments and testing requirements. The level of access and reporting scope can also affect the work involved.',
      'Discovery is paid. If you proceed with the project, the discovery fee is adjusted against the project cost. A price should be agreed after the requirements and scope have been reviewed.',
    ],
  },
  {
    number: '4.',
    question: 'How long does a penetration test take?',
    answer: [
      'The time required depends on the systems being tested, their complexity, the number of user roles and the agreed scope. A focused application assessment may involve a different level of work from a test covering multiple applications, APIs or network environments.',
      'The expected schedule should be discussed and agreed once the scope is understood.',
    ],
  },
  {
    number: '5.',
    question: 'How often should a business carry out penetration testing?',
    answer: [
      "Testing frequency depends on the organisation's risk, technology and security requirements. Businesses may arrange testing as part of a regular security programme and after significant changes to applications, infrastructure or access controls.",
      'A new assessment may also be appropriate after major system updates, migrations or changes that affect the attack surface. The right schedule should reflect the systems and risks involved.',
    ],
  },
  {
    number: '6.',
    question: 'Does penetration testing fix the vulnerabilities it finds?',
    answer: [
      'Penetration testing identifies and validates security weaknesses. It does not automatically fix them.',
      'The report should explain the findings and provide recommendations to help your team plan remediation. Fixing the issues is a separate activity unless remediation support has been included in the agreed project scope. Retesting can also be agreed to check whether selected issues have been addressed.',
    ],
  },
  {
    number: '7.',
    question: 'Can penetration testing help with ISO 27001 or PCI DSS requirements?',
    answer: [
      "Penetration testing can support an organisation's security assurance activities and may form part of its work towards relevant ISO 27001 or PCI DSS requirements.",
      'However, a penetration test does not provide ISO 27001 certification or guarantee PCI DSS compliance. Requirements depend on the organisation, its systems and the applicable standard or payment card environment. Businesses should confirm the relevant requirements with their compliance adviser or assessor.',
      [
        'Organisations reviewing wider compliance needs can also explore our ',
        {
          text: 'cyber security compliance services',
          href: `${SITE}/cybersecurity/cybersecurity-compliance-services`,
        },
        '.',
      ],
    ],
  },
  {
    number: '8.',
    question: 'Does a penetration test guarantee that our systems are secure?',
    answer: [
      'No. A penetration test provides a time-bound assessment of selected systems within an agreed scope. It cannot identify every possible weakness or guarantee that a system is completely secure.',
      'New vulnerabilities, configuration changes and changes to business processes can introduce new risks. Penetration testing should therefore form part of a wider security programme that includes ongoing monitoring, patching, access control and regular security reviews.',
    ],
  },
];

export const penetrationTestingFaqSchemaItems = penetrationTestingFaqs.map(({ question, answer }) => ({
  question,
  answer: answer.map(plainText).join(' '),
}));

// Each service: intro paragraphs, then optional bullets and closing paragraphs.
const services = [
  {
    title: 'Web Application Penetration Testing',
    intro: [
      'Web application penetration testing examines websites and web-based systems for security weaknesses. Testing can cover the areas where users, administrators and applications interact.',
      'Depending on the agreed scope, checks may include:',
    ],
    items: [
      'Authentication and login weaknesses.',
      'Access control and privilege issues.',
      'Session management problems.',
      'Input validation and injection risks.',
      'Cross-site scripting and other common web vulnerabilities.',
      'Sensitive data exposure.',
      'Security weaknesses in application workflows.',
      'Business logic flaws that could allow unauthorised actions.',
    ],
    outro: [
      'The assessment helps show how weaknesses could affect user accounts, business data and application functions.',
    ],
  },
  {
    title: 'API Penetration Testing',
    intro: [
      'APIs connect applications, services and data. Weak API security can expose information or allow users to perform actions beyond their permissions.',
      'API penetration testing can examine:',
    ],
    items: [
      'Broken object-level authorisation.',
      'Broken authentication.',
      'Weak access controls.',
      'Excessive data exposure.',
      'Input validation and injection risks.',
      'Rate-limiting and resource-use weaknesses.',
      'Unprotected or poorly secured endpoints.',
      'Errors in business logic and workflow permissions.',
    ],
    outro: ['Testing focuses on whether API users can access or change resources they should not be able to reach.'],
  },
  {
    title: 'Network Penetration Testing',
    intro: [
      'Network penetration testing examines selected network systems and services for weaknesses that could allow unauthorised access or movement between systems.',
      'Depending on the scope, testing may cover:',
    ],
    items: [
      'Network configuration weaknesses.',
      'Exposed services and unnecessary open ports.',
      'Weak authentication controls.',
      'Insecure protocols and services.',
      'Network access restrictions.',
      'Segmentation weaknesses.',
      'Risks that could support unauthorised access to other systems.',
    ],
    outro: ['The findings help your team understand where network controls may need improvement.'],
  },
  {
    title: 'External Penetration Testing',
    intro: [
      'External penetration testing looks at systems that can be reached from outside your organisation. These may include public-facing servers, remote access services, gateways and internet-facing applications.',
      'Testing can identify exposed services, configuration weaknesses and other issues that may provide an entry point for an attacker.',
      'The assessment is limited to the external assets included in the authorised scope.',
    ],
  },
  {
    title: 'Internal Penetration Testing',
    intro: [
      "Internal penetration testing examines security from within an organisation's network or internal environment. It can help identify what an attacker might access after gaining an initial foothold.",
      'Testing may cover:',
    ],
    items: [
      'Internal network access controls.',
      'User and administrator permissions.',
      'Weak configurations and exposed services.',
      'Network segmentation.',
      'Privilege escalation opportunities.',
      'Access to sensitive systems and data.',
      'Risks involving shared accounts or credentials.',
    ],
    outro: [
      'Where authorised, internal testing can use an assumed-compromised-user perspective. This means the assessment considers what someone with an agreed level of internal access could reach or do.',
    ],
  },
  {
    title: 'Cloud Penetration Testing',
    intro: [
      'Cloud penetration testing examines selected cloud environments and services for security weaknesses. The assessment considers how cloud resources are configured, accessed and connected.',
      'Depending on the agreed scope, testing may include:',
    ],
    items: [
      'Identity and access management weaknesses.',
      'Excessive permissions.',
      'Insecure storage access.',
      'Network and service exposure.',
      'Cloud configuration issues.',
      'Weak access controls between resources.',
      'Risks involving application-to-cloud connections.',
    ],
    outro: [
      'Cloud testing must respect the shared responsibility model and the rules of the relevant cloud provider. The agreed scope should identify which systems and activities are authorised for testing.',
    ],
  },
  {
    title: 'Mobile Application Penetration Testing',
    intro: [
      'Mobile application penetration testing examines the security of selected Android and iOS applications. It considers how the app stores, processes and transfers information.',
      'Testing may cover:',
    ],
    items: [
      'Authentication and session handling.',
      'Local data storage.',
      'Sensitive information exposure.',
      'API communication.',
      'Insecure data transmission.',
      'Application permissions.',
      'Weaknesses in application logic.',
      'Platform-specific security issues.',
    ],
    outro: [
      'The assessment can help identify risks to user accounts, personal information and connected services.',
    ],
  },
  {
    title: 'Vulnerability Assessment and Penetration Testing (VAPT)',
    intro: [
      'Vulnerability assessment and penetration testing are related, but they do different jobs.',
      'A vulnerability assessment identifies potential weaknesses in systems, applications or infrastructure. It helps create a view of the issues that may need attention.',
      'Penetration testing validates whether selected weaknesses can be exploited within the authorised scope. It examines the practical security impact rather than treating every detected issue as equally exploitable.',
      'VAPT combines both activities. It brings vulnerability identification together with controlled testing to help organisations understand which weaknesses present practical risks.',
      [
        'Businesses that need a broader review of their security controls can also consider our ',
        { text: 'cyber security audit services', href: `${SITE}/cybersecurity/security-audits` },
        '.',
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Software and Application Understanding',
    text: 'Security testing needs to consider how a system works. Our software and application experience helps us assess technical weaknesses in the context of application behaviour, user permissions and business workflows.',
  },
  {
    title: 'Business-Focused Findings',
    text: 'A vulnerability report should help your team make decisions. Findings need to explain the issue, its possible impact and the areas that require attention. We aim to present technical information in clear language for both technical and business readers.',
  },
  {
    title: 'Testing Based on an Agreed Scope',
    text: 'Every assessment needs clear boundaries. The systems, environments, access levels and permitted testing activities should be agreed before work begins. This helps keep testing focused and reduces the risk of unintended disruption.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
  {
    title: 'Wider Cybersecurity Support',
    text: [
      'Penetration testing can be one part of a wider security approach. Organisations that need ongoing security support can learn more about our ',
      { text: 'managed cybersecurity services', href: `${SITE}/cybersecurity/managed-cybersecurity-services` },
      '.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Paid Discovery',
    intro: [
      'We begin by understanding your systems, business objectives and reasons for requesting a penetration test. We discuss the applications, infrastructure, environments and risks you want the assessment to cover.',
      'Discovery is paid. If you proceed with the project, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Scope and Authorisation',
    intro: [
      'We define the systems and assets included in the assessment. This stage establishes the agreed boundaries and confirms that the required authorisation is in place.',
      'The scope may cover:',
    ],
    items: [
      'Applications, APIs and infrastructure.',
      'Domains, IP addresses and environments.',
      'User roles and access levels.',
      'Testing methods and permitted activities.',
      'Systems or activities that must remain excluded.',
      'Relevant operational and safety requirements.',
    ],
    outro: ['Testing should not begin until the scope and authorisation are clear.'],
  },
  {
    title: '3. Assessment Planning',
    intro: [
      'We use the agreed scope to plan the assessment. This includes identifying relevant application functions, system components, access requirements and testing priorities.',
      'We also consider any operational restrictions that may affect the work. This helps keep the assessment focused on the systems and risks that matter.',
    ],
  },
  {
    title: '4. Security Testing',
    intro: [
      'We carry out the agreed security checks against the authorised targets. Depending on the service, this may involve examining application behaviour, access controls, network services, configurations and selected vulnerabilities.',
      'Testing remains within the agreed boundaries. Any change to the scope should be discussed and authorised before it is carried out.',
    ],
  },
  {
    title: '5. Findings and Reporting',
    intro: [
      'We document the identified weaknesses and explain their potential impact. The report should give your team enough information to understand the findings and decide what needs to be addressed.',
      'Depending on the agreed reporting scope, findings may include:',
    ],
    items: [
      'A description of each identified issue.',
      'The affected system or component.',
      'The potential security impact.',
      'Supporting technical evidence.',
      'Risk or severity information.',
      'Recommended remediation steps.',
    ],
  },
  {
    title: '6. Review and Next Steps',
    intro: [
      'We discuss the findings and help clarify the issues identified during the assessment. Your team can use the report to plan remediation and prioritise security improvements.',
      'Any additional testing, remediation support or retesting should be agreed as part of the project scope.',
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

function Paragraphs({ blocks = [] }) {
  return blocks.map((block) => (
    <p key={plainText(block)} className={cardText}>
      <RichText block={block} />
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

export default function PenetrationTestingPage() {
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
              Penetration Testing Services in the UK
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Security weaknesses can put your applications, systems and business data at risk. Penetration testing
              helps you understand where those weaknesses exist and whether they can be exploited.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters provides penetration testing services for UK businesses. We assess web applications, APIs,
              networks, cloud infrastructure and mobile applications within an agreed scope. Our aim is to help you
              identify security risks, understand their business impact and plan the right fixes.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our work is informed by more than 10 years of company experience, 200+ projects delivered, 50+ clients
              served and experience across 12+ industries.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              To discuss your requirements,{' '}
              <Link href={`${SITE}/contact`} className={heroLinkClass}>
                contact us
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
              Clickmasters works with businesses to plan, build and improve digital products and software systems. We
              understand how applications, APIs, infrastructure and business processes work together.
            </P>
            <P>
              This wider software knowledge helps us consider security in the context of how a system is designed and
              used. A technical weakness matters not only because it exists, but also because of what an attacker could
              access or change by exploiting it.
            </P>
            <P>
              Our approach focuses on the agreed scope, the systems being tested and the risks that matter to your
              business. We aim to explain findings in clear language so technical teams and business stakeholders can
              understand what needs attention.
            </P>
            <P>
              Penetration testing can form part of a wider security programme. Businesses looking at their broader
              security needs can also explore our{' '}
              <Link href={`${SITE}/cybersecurity`} className={linkClass}>
                cybersecurity services
              </Link>
              .
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Penetration Testing Services</H2>
          <P className="max-w-5xl">
            We assess selected systems and applications to identify weaknesses that could affect their confidentiality,
            integrity or availability. The type of testing depends on your technology, business requirements and
            authorised scope.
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">
                  <RichText block={r.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Penetration Testing Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <div className="max-w-4xl">
                  <Copy intro={step.intro} items={step.items} outro={step.outro} />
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
            {penetrationTestingFaqs.map((f, i) => (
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
                  <Paragraphs blocks={f.answer} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action (contact is already linked once in the hero) */}
      <section className="py-16 md:py-24" style={heroGradient}>
        <div className={WIDE}>
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
              Discuss Your Penetration Testing Requirements
            </h2>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Ready to understand the security weaknesses in your systems? Contact Clickmasters to discuss your
              penetration testing requirements and arrange a paid discovery engagement.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
