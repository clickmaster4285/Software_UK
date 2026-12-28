// components/landing/main-service/CybersecurityPage.jsx
// Dedicated content for /cybersecurity (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const CYBERSECURITY_META_TITLE = 'Cybersecurity Services UK | ClickMasters';
export const CYBERSECURITY_META_DESCRIPTION =
  'Cybersecurity services in the UK for businesses that need stronger network, endpoint, email and data protection. Discuss your requirements with ClickMasters.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const cybersecuritySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity',
      name: 'Cybersecurity Services UK | ClickMasters',
      description:
        'Cybersecurity services in the UK for businesses that need stronger network, endpoint, email and data protection. Discuss your requirements with ClickMasters.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity#service',
      name: 'Cybersecurity Services',
      serviceType: 'Cybersecurity Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity',
      description:
        'Cybersecurity services in the UK for businesses that need stronger network, endpoint, email and data protection. Discuss your requirements with ClickMasters.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Cybersecurity Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Next-Generation Firewall Services' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Unified Threat Management (UTM)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Network Security and Segmentation' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Endpoint Protection' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Endpoint Detection and Response (EDR/XDR)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Email Security and Anti-Phishing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Data Loss Prevention (DLP)' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Industrial IoT Networking and Industrial Network Security' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Managed Detection and Response (MDR)' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Cybersecurity Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cybersecurity#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What cybersecurity services does ClickMasters provide in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ClickMasters provides cybersecurity services through T-Tech Solutions. These include next-generation firewall services, unified threat management, network security and segmentation, endpoint protection, EDR/XDR, email security, data loss prevention, industrial IoT network security and managed detection and response under a separate arrangement.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do small businesses need cybersecurity services?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Small businesses use email, computers, servers and networks that can be targeted by cyber threats. A phishing email, malware infection or compromised account can disrupt daily work and put business information at risk. The right protection depends on your systems, the information you handle and the risks you face.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between a firewall and unified threat management?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A firewall controls network traffic entering and leaving your environment. Unified threat management brings several security functions together in one solution. It can be useful for a single-site business with a small IT team that wants to manage key network protections in one place.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between endpoint protection and EDR/XDR?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Endpoint protection helps prevent malware and ransomware from affecting laptops, desktops and servers. EDR/XDR adds capabilities to identify suspicious activity, investigate alerts and help contain threats on affected devices. The exact functions depend on the selected solution and agreed service scope.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you help protect our business against phishing and email attacks?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our email security services address risks such as phishing, domain spoofing and mailbox takeover. These protections can help reduce exposure to harmful messages and compromised email accounts. Staff awareness and clear reporting procedures remain important parts of email security.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you provide 24/7 monitoring or a managed SOC?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. ClickMasters does not offer a managed SOC or include 24/7 monitoring as a standard service. Managed detection and response can be discussed as a separate arrangement. Its monitoring scope, service hours, response responsibilities and escalation process must be agreed before the service begins.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you help secure an industrial IoT network?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We provide industrial IoT networking and industrial network security services. The work is scoped around your connected equipment, network layout, operational requirements and the level of separation or access control needed.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do cybersecurity services cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the services required and the size and complexity of your environment. Factors may include the number of sites and devices, existing network equipment, the type of protection needed and whether a separate managed detection and response arrangement is required. We discuss your requirements during a paid discovery call. If you proceed with the project, the discovery fee is adjusted against the project cost. You will receive a proposal based on the agreed scope before work begins.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// `intro` / `outro` entries are paragraphs (strings or JSX); `lead` introduces the bullet list.
// Services without a list (MDR) only use `intro`.
const services = [
  {
    title: 'Next-Generation Firewall Services',
    intro: [
      'A firewall helps control the network traffic entering and leaving your business environment. A next-generation firewall can provide additional security functions to help identify and block suspicious activity.',
    ],
    lead: 'We can help with:',
    items: [
      'Replacing an older firewall with a suitable next-generation firewall.',
      'Migrating firewall settings and rules to a new system.',
      'Configuring and supporting VPN access for approved users.',
      'Using intrusion prevention to help identify and block suspicious network traffic.',
      'Reviewing firewall requirements around your business network.',
    ],
    outro: [
      'The aim is to give your business stronger control over network access and reduce exposure to unwanted traffic.',
    ],
  },
  {
    title: 'Unified Threat Management (UTM)',
    intro: [
      'Unified threat management brings several network security functions together in one solution. It can be a practical option for a single-site business with a small IT team that needs centralised protection without managing several separate security products.',
    ],
    lead: 'Our UTM services can help you:',
    items: [
      'Bring key network security functions together.',
      'Manage firewall and intrusion prevention features.',
      'Support secure remote access through VPN.',
      'Choose a solution that fits a single-site network.',
      'Reduce the effort involved in managing separate security tools.',
    ],
    outro: ['We discuss your existing network and requirements before recommending a suitable setup.'],
  },
  {
    title: 'Network Security and Segmentation',
    intro: [
      'Your business network connects computers, servers, printers and other devices. If access is not properly controlled, a security problem affecting one part of the network may create risks for other systems.',
      'Network segmentation separates a network into smaller sections. Access between those sections can then be controlled according to business needs.',
    ],
    lead: 'Our network security services include:',
    items: [
      'Reviewing how devices and systems connect.',
      'Planning suitable network segments.',
      'Separating systems that should not have unrestricted access to one another.',
      'Controlling communication between network areas.',
      'Supporting a network design that reflects your operational requirements.',
    ],
    outro: [
      'This can help limit unnecessary access and reduce the potential spread of a security incident.',
      <>
        If your environment also needs cloud infrastructure support, explore our{' '}
        <Link href="/cloud-and-devops" className={linkClass}>
          cloud and DevOps services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Endpoint Protection',
    intro: [
      'Laptops, desktops and servers are common targets for malware and ransomware. If a device becomes infected, it may affect business information, disrupt work or create risks for other connected systems.',
      'Endpoint protection helps defend these devices against malicious software.',
    ],
    lead: 'We provide endpoint protection for:',
    items: [
      'Employee laptops and desktop computers.',
      'Business servers.',
      'Devices used to access company systems and information.',
      'Environments where malware and ransomware protection is required.',
    ],
    outro: [
      'The right setup depends on the devices you use, how employees access them and the level of protection your business needs.',
    ],
  },
  {
    title: 'Endpoint Detection and Response (EDR/XDR)',
    intro: [
      'Traditional endpoint protection focuses on preventing known threats. Endpoint detection and response tools add capabilities to identify suspicious activity, investigate what happened and help contain threats on affected devices.',
      'EDR focuses on endpoint activity. XDR can bring security information from multiple supported areas together to give a wider view of suspicious activity.',
    ],
    lead: 'Our EDR/XDR services can help your business:',
    items: [
      'Identify unusual or suspicious activity on devices.',
      'Investigate alerts and potential security incidents.',
      'Understand which devices may be affected.',
      'Contain suspicious activity where the agreed solution supports it.',
      'Improve visibility into endpoint security events.',
    ],
    outro: ['The service scope, response responsibilities and any ongoing monitoring arrangements are agreed separately.'],
  },
  {
    title: 'Email Security and Anti-Phishing',
    intro: [
      'Email remains a common route for cyber attacks. A convincing message can trick an employee into sharing login details, opening a harmful attachment or sending information to the wrong person.',
      'Email security helps reduce risks linked to phishing, domain spoofing and mailbox takeover.',
    ],
    lead: 'Our services focus on:',
    items: [
      'Reducing exposure to phishing emails.',
      'Helping protect against domain spoofing.',
      'Addressing risks linked to compromised mailboxes.',
      'Improving protection around business email accounts.',
      'Supporting safer email use across your organisation.',
    ],
    outro: [
      'Email security works best alongside clear internal processes. Employees should know how to recognise suspicious messages and report anything that does not look right.',
    ],
  },
  {
    title: 'Data Loss Prevention (DLP)',
    intro: [
      'Data loss prevention helps businesses control how sensitive information is used, shared and transferred. It can help reduce the risk of confidential business data being sent to the wrong person or leaving approved systems without permission.',
    ],
    lead: 'Our DLP services can help you:',
    items: [
      'Identify information that needs additional protection.',
      'Apply controls to reduce unauthorised data sharing.',
      'Support safer handling of sensitive business information.',
      'Reduce risks linked to accidental or inappropriate data transfers.',
      'Align data protection controls with your business requirements.',
    ],
    outro: [
      'The information covered and the controls applied depend on your systems, data types and agreed requirements. DLP can support wider data protection work, but it does not by itself make a business compliant with UK GDPR.',
      <>
        For wider support with organising and handling business information, explore our{' '}
        <Link href="/data-services" className={linkClass}>
          data management services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Industrial IoT Networking and Industrial Network Security',
    intro: [
      'Industrial environments often connect operational equipment, network devices and connected systems. These environments need security measures that take account of both operational needs and network risks.',
      'We provide industrial IoT networking and industrial network security services to help businesses protect connections within their industrial environments.',
    ],
    lead: 'This can include:',
    items: [
      'Reviewing industrial network requirements.',
      'Supporting secure network connections for industrial IoT environments.',
      'Planning network separation where required.',
      'Considering access between connected devices and other network areas.',
      'Matching network security measures to operational requirements.',
    ],
    outro: ['The scope is agreed around the equipment, connections and working conditions involved.'],
  },
  {
    title: 'Managed Detection and Response (MDR)',
    intro: [
      'Managed detection and response is available as a separate service arrangement. It can provide additional support for identifying, investigating and responding to suspicious security activity.',
      'This is not a managed SOC service, and continuous monitoring is not included automatically with the other services on this page.',
      'Before any MDR arrangement begins, we agree on the service scope, monitoring requirements, response responsibilities, escalation process and support arrangements. This helps you understand what the service covers and what your own IT team remains responsible for.',
    ],
  },
];

const reasons = [
  {
    title: 'Services Based on Your Actual Requirements',
    text: 'We do not assume every business needs the same security setup. We discuss your network, devices, email environment, data and operational needs before recommending suitable services.',
  },
  {
    title: 'Support for Small and Growing IT Teams',
    text: 'A business does not always have a large internal IT department. Our firewall and UTM services can support single-site environments where a small team needs practical network protection.',
  },
  {
    title: 'Protection Across Key Business Areas',
    text: 'Security risks can affect more than one part of your organisation. We offer services covering networks, endpoints, email, data and industrial IoT environments.',
  },
  {
    title: 'Clear Service Boundaries',
    text: 'We explain what each service includes and where a separate arrangement is required. For example, managed detection and response are separate, and continuous monitoring is not automatically included.',
  },
  {
    title: 'Business-Focused Recommendations',
    text: 'Security measures should support the way your organisation works. We consider operational needs and the impact of security changes before agreeing the approach.',
  },
  {
    title: 'A Clear Starting Point',
    text: 'You do not need to know the name of every security product or control before speaking to us. Tell us what concerns you, what systems you use and what you want to protect. We can discuss the next steps with you.',
  },
];

const processSteps = [
  {
    title: '1. Understand Your Business and Security Concerns',
    text: [
      'We begin with a discussion about your organisation, current IT setup and main concerns. This may include network access, employee devices, email threats, data handling or industrial connections.',
    ],
  },
  {
    title: '2. Review Your Requirements',
    text: [
      'We gather the information needed to understand the systems and services in scope. This may include the number and type of devices, network layout, existing firewall, email environment and operational requirements.',
      'The information required depends on the service being considered.',
    ],
  },
  {
    title: '3. Agree on the Scope and Recommendations',
    text: [
      'We explain which services may be suitable and why. We also clarify what is included, what is outside the scope and whether any separate support or monitoring arrangement is needed.',
    ],
  },
  {
    title: '4. Plan the Security Work',
    text: [
      'Once the scope is agreed, we plan the work around your environment. This includes the relevant equipment, access requirements, responsibilities and any operational considerations.',
    ],
  },
  {
    title: '5. Implement the Agreed Services',
    text: [
      'We carry out the agreed work, which may involve firewall replacement or migration, network configuration, endpoint protection, email security, DLP or other selected services.',
      'Any changes are handled according to the agreed scope and implementation plan.',
    ],
  },
  {
    title: '6. Explain the Setup and Next Steps',
    text: [
      'We explain what has been implemented and any important points your team needs to understand. If ongoing detection, response or monitoring is required, the relevant service arrangement must be agreed separately.',
    ],
  },
];

const faqs = [
  {
    question: '1. What cybersecurity services does ClickMasters provide in the UK?',
    answer: [
      'ClickMasters provides cybersecurity services through T-Tech Solutions. These include next-generation firewall services, unified threat management, network security and segmentation, endpoint protection, EDR/XDR, email security, data loss prevention, industrial IoT network security and managed detection and response under a separate arrangement.',
    ],
  },
  {
    question: '2. Do small businesses need cybersecurity services?',
    answer: [
      'Yes. Small businesses use email, computers, servers and networks that can be targeted by cyber threats. A phishing email, malware infection or compromised account can disrupt daily work and put business information at risk. The right protection depends on your systems, the information you handle and the risks you face.',
    ],
  },
  {
    question: '3. What is the difference between a firewall and unified threat management?',
    answer: [
      'A firewall controls network traffic entering and leaving your environment. Unified threat management brings several security functions together in one solution. It can be useful for a single-site business with a small IT team that wants to manage key network protections in one place.',
    ],
  },
  {
    question: '4. What is the difference between endpoint protection and EDR/XDR?',
    answer: [
      'Endpoint protection helps prevent malware and ransomware from affecting laptops, desktops and servers. EDR/XDR adds capabilities to identify suspicious activity, investigate alerts and help contain threats on affected devices. The exact functions depend on the selected solution and agreed service scope.',
    ],
  },
  {
    question: '5. Can you help protect our business against phishing and email attacks?',
    answer: [
      'Yes. Our email security services address risks such as phishing, domain spoofing and mailbox takeover. These protections can help reduce exposure to harmful messages and compromised email accounts. Staff awareness and clear reporting procedures remain important parts of email security.',
    ],
  },
  {
    question: '6. Do you provide 24/7 monitoring or a managed SOC?',
    answer: [
      'No. ClickMasters does not offer a managed SOC or include 24/7 monitoring as a standard service. Managed detection and response can be discussed as a separate arrangement. Its monitoring scope, service hours, response responsibilities and escalation process must be agreed before the service begins.',
    ],
  },
  {
    question: '7. Can you help secure an industrial IoT network?',
    answer: [
      'Yes. We provide industrial IoT networking and industrial network security services. The work is scoped around your connected equipment, network layout, operational requirements and the level of separation or access control needed.',
    ],
  },
  {
    question: '8. How much do cybersecurity services cost?',
    answer: [
      'The cost depends on the services required and the size and complexity of your environment. Factors may include the number of sites and devices, existing network equipment, the type of protection needed and whether a separate managed detection and response arrangement is required.',
      'We discuss your requirements during a paid discovery call. If you proceed with the project, the discovery fee is adjusted against the project cost. You will receive a proposal based on the agreed scope before work begins.',
    ],
  },
];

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

function Bullets({ items }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function CybersecurityPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cybersecuritySchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Cybersecurity Services</span>
          </nav>
        </div>
      </div>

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
              Cybersecurity Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              Protect your business from cyber threats with practical security services built around your network,
              devices, email and data.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              ClickMasters provides cybersecurity services for UK businesses through T-Tech Solutions, its cybersecurity
              operation. We help businesses strengthen their network protection, reduce risks from phishing and malware,
              protect company devices and control how sensitive information is shared.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you manage a single office, a growing business network or an industrial environment, we start by
              understanding what needs protecting. We then recommend security measures that match your systems, risks
              and available IT resources.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our services include next-generation firewalls, unified threat management, network security, endpoint
              protection, endpoint detection and response, email security, data loss prevention and industrial IoT
              network security. Managed detection and response is also available under a separate service arrangement.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Need to improve your business security? Talk to our team about your current setup and the risks you want
              to address.
            </p>
            {/* CTA label as supplied; the brief gives no URL for the hero CTA, so it is not a link. */}
            <p className="mt-6 inline-block rounded-full bg-accent px-7 py-3 font-heading text-base md:text-lg font-semibold text-white shadow-lg">
              Discuss Your Cybersecurity Requirements
            </p>
          </div>
        </div>
      </section>

      {/* Cybersecurity Support Built Around Your Business */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Cybersecurity Support Built Around Your Business</H2>
            <P>
              Cybersecurity is not only a concern for large companies. A small business can face serious problems if an
              employee opens a harmful email, a device becomes infected or an unauthorised person gains access to its
              network.
            </P>
            <P>
              ClickMasters helps UK businesses take a practical approach to these risks. Through T-Tech Solutions, we
              provide security services that focus on protecting the systems, devices, networks and information
              businesses rely on every day.
            </P>
            <P>
              We understand that businesses have different security needs. A company with one office and a small IT team
              may need a straightforward firewall and endpoint protection setup. A business with several network areas
              may need stronger separation between devices and systems. An organisation handling sensitive information
              may also need better control over how data is shared.
            </P>
            <P>
              We take these differences into account before recommending a solution. The aim is to help you understand
              what needs attention, which protections are suitable and what ongoing support may be required.
            </P>
            <P>
              Our approach is based on clear discussions, practical recommendations and an agreed service scope. We
              explain what is included, what is not included and where a separate arrangement is needed.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Cybersecurity Services That Protect Your Business</H2>
            <P>
              We provide a range of network, device, email and data security services. You can discuss an individual
              requirement or explore a combination of services based on your business environment.
            </P>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.intro.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
                {s.lead && <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>}
                {s.items && <Bullets items={s.items} />}
                {(s.outro || []).map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Links to the child service pages */}
      <ServiceHubLinks parentPath="/cybersecurity" />

      {/* Practical Security Services With Clear Scope */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Practical Security Services With Clear Scope</H2>
            <P>
              Choosing a cybersecurity provider means trusting them with important parts of your business environment.
              You need to understand what they will protect, how the service works and what happens when a potential
              threat is found.
            </P>
            <P>Here is what you can expect from our approach.</P>
          </div>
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
            <H2>A Clear Process for Improving Your Cybersecurity</H2>
            <P>
              Good security work starts with understanding your environment. We use a straightforward process so you know
              what is being considered, what has been agreed and what happens next.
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
                {step.text.map((t) => (
                  <p key={t} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                    {t}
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
          <H2>Cybersecurity Services FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {faqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">{f.question}</h3>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 md:pb-6">
                  {f.answer.map((a) => (
                    <p key={a} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                      {a}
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
        <div className={`${WIDE} relative text-center`}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Discuss Your Cybersecurity Requirements
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Cyber threats can affect your network, employee devices, email accounts and business information. The right
            security measures can help reduce these risks and support more reliable day-to-day operations.
          </p>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Tell us about your current setup and the security concerns you want to address. We will discuss the services
            that may fit your requirements and explain the next steps.
          </p>
          <p className="mt-8 font-heading text-xl md:text-2xl font-semibold text-white">Arrange a Paid Discovery Call</p>
          <div className="mt-6 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Email:</strong> sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
            <p>
              <strong className="text-white">Phone:</strong> +44 7988 576086
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-heading text-base md:text-lg font-semibold text-white shadow-lg transition hover:brightness-110"
          >
            Contact ClickMasters
            <ChevronRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
