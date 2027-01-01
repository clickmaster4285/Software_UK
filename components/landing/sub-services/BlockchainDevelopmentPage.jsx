// components/landing/sub-services/BlockchainDevelopmentPage.jsx
// Dedicated content for /blockchain-and-web3/blockchain-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Numbering restarts at 1 in each section: process 1-7, FAQs 1-8.
// Links: only the URLs from the brief, each linked once on its anchor text.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const BLOCKCHAIN_DEVELOPMENT_SLUG = 'blockchain-development';
export const BLOCKCHAIN_DEVELOPMENT_META_TITLE = 'Blockchain Development Services UK | Clickmasters';
export const BLOCKCHAIN_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides blockchain development services for UK businesses, including custom blockchain applications, smart contracts, dApps, tokens, wallets and Web3 platforms.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
const PARENT = `${SITE}/blockchain-and-web3`;

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass =
  'break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs. The FAQPage schema uses the same questions and answers without
// the list number.
const faqs = [
  {
    question: 'What do blockchain development services include?',
    answer:
      'Blockchain development services can include custom blockchain applications, smart contracts, decentralised applications, NFT marketplaces, token functionality, wallet integrations and enterprise blockchain systems. The exact scope depends on the business requirements, selected network and application functionality.',
  },
  {
    question: 'Does my business actually need blockchain technology?',
    answer:
      'Not always. Blockchain may be useful when multiple parties need to share a verifiable record, digital ownership must be transferable or transactions need to follow rules recorded on a distributed ledger. If one organisation controls the data and does not need decentralised participation, a conventional database may be simpler and more cost-effective.',
  },
  {
    question: 'How much does blockchain development cost in the UK?',
    answer:
      'The cost depends on the application, network, smart contract complexity, integrations, security requirements and testing scope. A project involving a focused blockchain feature has different requirements from an enterprise platform with dashboards and several integrations. We assess the requirements before discussing the project scope and cost. Projects typically start from £10,000 to £25,000 and take around 8 to 12 weeks for a defined first scope. Final price and timeline depend on your project requirements, features and integrations. Independent security audits, network fees, third-party services and VAT are charged separately where they apply. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    question: 'How long does it take to develop a blockchain application?',
    answer:
      "The delivery time depends on the product's features, architecture, integrations and testing requirements. A focused blockchain feature will involve a different level of work from a complete application or enterprise platform. The expected timeframe can be assessed once the requirements and scope are understood.",
  },
  {
    question: 'What is the difference between public, private and permissioned blockchains?',
    answer:
      'A public blockchain allows broad participation and public access to its ledger. A private blockchain restricts participation to an approved group. Permissioned describes a network where access or actions are controlled through defined permissions. The right model depends on who needs to participate, what information they can access and how the network is governed.',
  },
  {
    question: 'Can blockchain applications integrate with existing business systems?',
    answer:
      'Yes. Blockchain applications can connect with existing software through APIs and supporting backend services. Depending on the requirements, integrations may involve databases, business applications, payment services, reporting tools and identity systems. The architecture must define which information belongs on-chain and which should remain off-chain.',
  },
  {
    question: 'How do you develop and test secure blockchain applications?',
    answer:
      'Blockchain applications are designed around agreed business rules and tested for expected behaviour, invalid inputs, permissions and potential failure conditions. Smart contract risks can include reentrancy and access-control errors. Development testing is not the same as an independent security audit; projects holding significant value should consider a specialist third-party audit before deployment.',
  },
  {
    question: 'Which blockchain platform is right for my project?',
    answer:
      "The right platform depends on the application's purpose, transaction requirements, fees, security model, ecosystem, governance and integration needs. Ethereum and other EVM-compatible networks, Solana and permissioned platforms such as Hyperledger Fabric have different characteristics. Platform selection should follow the requirements rather than a general claim that one network is best.",
  },
];

export const blockchainDevelopmentFaqSchemaItems = faqs.map(({ question, answer }) => ({ question, answer }));

// Each service: intro blocks, optional bullets, closing blocks. A block is a plain
// paragraph (string) or a paragraph with one link ({ before, label, after, href }).
const services = [
  {
    title: 'Custom Blockchain Development',
    intro: [
      'Custom blockchain development helps businesses build applications around specific workflows, assets and data-sharing requirements. We consider the network, participants, permissions and transaction rules before defining the technical solution.',
      'Our custom blockchain development work can include:',
    ],
    items: [
      'Blockchain architecture and platform selection.',
      'Public, private and permissioned blockchain solutions.',
      'Distributed ledger application development.',
      'Transaction and data-recording logic.',
      'Network and application integration.',
      'Custom blockchain functionality for business processes.',
    ],
    outro: [
      'The aim is to use distributed ledger technology where it provides a clear benefit, rather than adding blockchain components without a practical reason.',
    ],
  },
  {
    title: 'Blockchain Application and Software Development',
    intro: [
      'Blockchain application development helps businesses connect distributed ledger functionality with software that people can use in their daily work. The application may need a web interface, backend services, data access and connections to a blockchain network.',
      'Our blockchain application and software development work can include:',
    ],
    items: [
      'Web-based blockchain applications.',
      'Blockchain-connected user interfaces and dashboards.',
      'Wallet connection and transaction flows.',
      'On-chain activity and transaction displays.',
      'Backend services and application integrations.',
      'Application features for business-specific workflows.',
    ],
    outro: [
      'Depending on the project, the technology stack can include React and Next.js for application interfaces, Solidity or Rust for blockchain programming, Anchor for Solana development, and ethers.js or viem for network interaction. The Graph can support blockchain data indexing and querying where suitable.',
      {
        before:
          'We consider the complete user journey, including wallet access, transaction status, network selection and error handling. This helps make blockchain functionality easier to use for people who may not have technical Web3 experience. For wider software requirements, see ',
        label: 'software development',
        after: '.',
        href: `${SITE}/software-development`,
      },
    ],
  },
  {
    title: 'Smart Contract Development',
    intro: [
      {
        before:
          'Smart contracts are programmes that execute agreed rules on a blockchain. They can manage transactions, token transfers, permissions and other application functions. We develop and test smart contract functionality as part of wider blockchain solutions. Find out more about our dedicated ',
        label: 'Smart Contract Development',
        after: ' service.',
        href: `${PARENT}/smart-contract-development`,
      },
    ],
  },
  {
    title: 'dApp Development',
    intro: [
      {
        before:
          'Decentralised applications connect blockchain networks and smart contracts with interfaces that let users interact with on-chain functions. Where a project needs a dedicated decentralised application, we can develop the application experience and its supporting integrations. Learn more about ',
        label: 'dApp Development',
        after: '.',
        href: `${PARENT}/dapp-development`,
      },
    ],
  },
  {
    title: 'NFT Marketplace Development',
    intro: [
      {
        before:
          'NFT marketplaces allow users to create, manage, display and trade non-fungible tokens. Their requirements depend on the digital assets, ownership rules and marketplace activities involved. For projects that need a dedicated marketplace, see our ',
        label: 'NFT Marketplace Development',
        after: ' service.',
        href: `${PARENT}/nft-marketplace-development`,
      },
    ],
  },
  {
    title: 'Token Development',
    intro: [
      'Token development involves creating blockchain-based digital tokens with defined rules and uses. A token may represent access, membership, a digital asset or another product feature, depending on its design and legal position.',
      'Our token development work can include:',
    ],
    items: [
      'Fungible token development using standards such as ERC-20.',
      'Non-fungible token functionality using ERC-721.',
      'Multi-token functionality using ERC-1155.',
      'Token transfer and supply rules.',
      'Permission and role management.',
      'Token integration with applications and wallets.',
    ],
    outro: [
      'Token supply, distribution, vesting, transfer restrictions and user permissions need to be considered as part of the wider product design. Promoting cryptoassets to UK consumers falls under the FCA financial promotions regime, so businesses should take specialist legal advice before launching or promoting a token. Clickmasters provides software development services, not legal or regulatory advice.',
    ],
  },
  {
    title: 'Crypto Wallet Development',
    intro: [
      {
        before:
          'Blockchain applications can connect with compatible wallets to let users view assets, approve transactions and interact with on-chain features. We can develop wallet connection and transaction signing flows as part of a wider application. Explore our dedicated ',
        label: 'Crypto Wallet Development',
        after: ' service.',
        href: `${PARENT}/crypto-wallet-development`,
      },
    ],
  },
  {
    title: 'Enterprise and Private Blockchain Development',
    intro: [
      'Enterprise blockchain development can help organisations coordinate records and transactions across multiple parties. It may be relevant where participants need a shared, verifiable record but do not want one organisation to control the entire process.',
      'Our enterprise blockchain work can include:',
    ],
    items: [
      'Private and permissioned blockchain applications.',
      'Solutions built using Hyperledger Fabric for permissioned enterprise environments.',
      'Shared transaction and record-management systems.',
      'Supply-chain and product-traceability workflows.',
      'Business process automation through blockchain-based rules.',
      'Integration with existing APIs and databases.',
      'Role-based access and participant permissions.',
    ],
    outro: [
      "We can assess platforms such as Hyperledger Fabric, Ethereum, EVM-compatible networks, Solana, Polygon and BNB Chain against the project's requirements. The right choice depends on who needs to participate, how transactions should work, what data must remain private and how the network will be governed.",
      "Blockchain applications may also support use cases in supply chain, IoT, ecommerce, healthcare and real estate. The architecture should reflect each industry's data, privacy, integration and operational needs. A hybrid approach that combines blockchain with conventional databases may be more suitable in some cases.",
    ],
  },
  {
    title: 'Blockchain Integration and Consulting',
    intro: [
      'Blockchain integration connects blockchain functionality with the systems a business already uses. This can help organisations introduce distributed ledger features without replacing every existing application.',
      'Our integration and consulting work can include:',
    ],
    items: [
      'Reviewing business requirements and blockchain suitability.',
      'Assessing network and architecture options.',
      'Connecting blockchain applications with APIs and databases.',
      'Integrating business applications and existing workflows.',
      'Planning on-chain and off-chain data flows.',
      'Reviewing technical dependencies and integration risks.',
    ],
    outro: [
      {
        before:
          'We consider how information moves between systems, how transactions are validated and how application data stays consistent. For related integration requirements, see ',
        label: 'API development and integration',
        after: '.',
        href: `${SITE}/software-development/api-development-integration`,
      },
    ],
  },
];

const reasons = [
  {
    title: 'Software Development Experience',
    text: 'Our experience across software projects helps us consider the wider system around a blockchain application. This includes the frontend, backend, integrations, data and infrastructure needed to support the product.',
  },
  {
    title: 'Business-Led Technical Decisions',
    text: 'Blockchain is not the right choice for every application. We consider whether a distributed ledger solves a real problem and assess the trade-offs before recommending an architecture. If a conventional database is more suitable, that should be part of the discussion.',
  },
  {
    title: 'Security Considered During Development',
    text: 'Smart contract errors and weak access controls can create serious risks. We consider security during architecture and implementation, test relevant contract behaviour and review how transactions and permissions are handled. Where an independent audit is required, it should be carried out by a specialist third party.',
  },
  {
    title: 'Connected Application Development',
    text: 'A blockchain product often needs more than on-chain code. We consider how contracts connect with application interfaces, APIs, databases and other services so the complete product can support its intended workflows.',
  },
  {
    title: 'Clear Communication and Scope',
    text: 'You should understand what is being built and why. We discuss requirements, explain technical decisions and agree the project scope before development proceeds. If new requirements emerge, their impact can be reviewed before the work is expanded.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Requirements and Discovery',
    text: [
      'We discuss your business objectives, users, proposed functionality and technical requirements. We also assess whether blockchain is appropriate and identify the main risks, integrations and decisions that need further investigation.',
    ],
  },
  {
    title: '2. Feasibility and Architecture',
    text: [
      'We assess suitable blockchain networks and decide which parts of the application need to operate on-chain. This includes considering transaction requirements, permissions, data privacy, network fees, scalability and integration with existing systems.',
    ],
  },
  {
    title: '3. Technical Design',
    text: [
      'We define the application architecture, smart contract requirements, data flows and user interactions. Where relevant, this includes token rules, wallet connections, access controls and the relationship between on-chain and off-chain components.',
    ],
  },
  {
    title: '4. Development',
    text: [
      'We develop the agreed blockchain functionality and supporting application components. Depending on the project, this may include blockchain applications, smart contracts, interfaces, token features, wallet connections, APIs and backend services. The technology choices may include Solidity, Rust, Anchor, React, Next.js, ethers.js, viem and The Graph, selected to suit the target network and application requirements.',
    ],
  },
  {
    title: '5. Testing and Security Review',
    text: [
      'We test the relevant functionality, including contract behaviour, transaction flows, permissions and application integrations. We investigate identified issues and make agreed corrections. Independent smart contract audits should be arranged separately where required.',
    ],
  },
  {
    title: '6. Deployment and Validation',
    text: [
      'We prepare the agreed solution for deployment, validate the application in the target environment and check that the main functions work as expected. Deployment planning considers network configuration, contract verification where applicable and operational requirements.',
    ],
  },
  {
    title: '7. Documentation and Handover',
    text: [
      'We provide the agreed project deliverables and explain the relevant application components, configuration and operational considerations. Any ongoing development or maintenance requirements can be discussed as part of the project scope.',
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

function Blocks({ blocks = [] }) {
  return blocks.map((block) => (
    <p key={block.href ?? block} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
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

export default function BlockchainDevelopmentPage() {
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
              Blockchain Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides blockchain development services for UK businesses looking to build secure,
              practical and reliable blockchain applications. We develop custom blockchain software, smart contracts,
              decentralised applications (dApps), NFT marketplaces, crypto wallets, tokens and Web3 platforms.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are exploring blockchain for a new product, improving an existing platform or connecting
              distributed ledger technology with your business systems, we help turn your requirements into a working
              software solution.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Choosing the right architecture is important. Not every business problem needs a blockchain, and
              selecting the wrong network can add cost and complexity. We consider your goals, users, data, security
              needs and integration requirements before recommending an approach.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our focus is on building software around a clear business purpose, with attention to functionality,
              testing, usability and long-term maintenance. You can also explore our wider{' '}
              <Link
                href={PARENT}
                className="text-white underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors"
              >
                Blockchain and Web3 Development Services
              </Link>
              .
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Planning a blockchain project? Contact Clickmasters to discuss your requirements and arrange an initial
              assessment.
            </p>
            <div className="mt-3 flex flex-col gap-2 font-body text-lg text-white/85 sm:flex-row sm:flex-wrap sm:gap-x-8">
              <p>
                <strong className="text-white">Email:</strong>{' '}
                <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                  {EMAIL}
                </a>
              </p>
              <p>
                <strong className="text-white">Phone:</strong>{' '}
                <a href={PHONE_HREF} className={heroLinkClass}>
                  {PHONE}
                </a>
              </p>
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
              Clickmasters is a software development company with more than 10 years of experience. We have delivered
              200+ projects, served 50+ clients and worked across 12+ industries.
            </P>
            <P>
              As a blockchain development company, we bring wider software engineering experience to projects that need
              more than on-chain functionality. Our work considers how blockchain components fit with the rest of the
              product, including web and mobile interfaces, backend services, APIs, databases and cloud
              infrastructure.
            </P>
            <P>
              Whether you are comparing blockchain development companies or looking for an agency to support a new
              product, we focus on understanding your business requirements before recommending a technical approach.
              We also offer blockchain consulting to help you assess the use case, architecture, network options and
              integration needs for your project.
            </P>
            <P>
              We consider how these components work together so the blockchain functionality supports the wider
              application and its users. We also assess whether a public network, private network or conventional
              software architecture is suitable for the project.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Blockchain Development Services</H2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Blocks blocks={s.intro} />
                {s.items && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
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
          <H2>Our Blockchain Development Process</H2>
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

      {/* Case Studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white px-7 pb-7 pt-3 md:px-9 md:pb-9 md:pt-5 shadow-sm">
            <Blocks
              blocks={[
                {
                  before:
                    'Our Crypto Asset Platform project involved a digital asset custody and trading platform built for an FCA-registered UK cryptoasset business. The platform addressed requirements including AML/KYC processes, the travel rule and multi-signature custody. Read more about the ',
                  label: 'Crypto Asset Platform case study',
                  after: '.',
                  href: `${SITE}/case-studies/fintech-crypto-asset-platform-fca-registered`,
                },
              ]}
            />
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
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

      {/* Closing contact details */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <p className="mx-auto max-w-3xl font-heading text-xl md:text-2xl font-semibold leading-8 text-white">
            Discuss your blockchain project with Clickmasters.
          </p>
          <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-8 text-white/85">
            Contact our team to explain your requirements and arrange an initial discussion.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            <p>
              <strong className="text-white">Email:</strong>{' '}
              <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                {EMAIL}
              </a>
            </p>
            <p>
              <strong className="text-white">Phone:</strong>{' '}
              <a href={PHONE_HREF} className={heroLinkClass}>
                {PHONE}
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
