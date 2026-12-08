// components/landing/main-service/BlockchainWeb3Page.jsx
// Dedicated content for /blockchain-and-web3 (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';

export const BLOCKCHAIN_WEB3_META_TITLE = 'Blockchain & Web3 Development Services UK | ClickMasters';
export const BLOCKCHAIN_WEB3_META_DESCRIPTION =
  'Blockchain and Web3 development services in the UK for smart contracts, dApps, NFT marketplaces, tokenisation, and enterprise blockchain.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const blockchainWeb3Schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3',
      name: 'Blockchain & Web3 Development Services UK | ClickMasters',
      description:
        'Blockchain and Web3 development services in the UK for smart contracts, dApps, NFT marketplaces, tokenisation, and enterprise blockchain.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3#service',
      name: 'Blockchain & Web3 Development Services',
      serviceType: 'Blockchain and Web3 Development Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3',
      description:
        'Blockchain and Web3 development services in the UK for smart contracts, dApps, NFT marketplaces, tokenisation, and enterprise blockchain.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Blockchain and Web3 Development Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smart Contract Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Decentralised Application (dApp) Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'NFT Marketplace and Platform Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Token Development and Asset Tokenisation' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Crypto Wallet Development and Integration' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smart Contract Security Review' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Enterprise and Private Blockchain Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Blockchain Integration Services' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Blockchain Proof of Concept and Web3 MVP Development' },
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3#breadcrumb',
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
          name: 'Blockchain and Web3 Development Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/blockchain-and-web3#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Does my business need blockchain development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Not necessarily. Blockchain is worth considering when a project needs features such as shared records between parties, controlled digital asset ownership, or transactions governed by smart contracts. A conventional database may be simpler and more suitable for other requirements. We assess the use case before recommending an approach.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which blockchain networks does ClickMasters support?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our supported networks include Ethereum, EVM-compatible chains, Solana, Polygon, and BNB Chain, alongside permissioned blockchain solutions using Hyperledger Fabric. The right choice depends on factors such as application requirements, network design, transaction costs, ecosystem support, and access controls.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does blockchain development cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "The cost depends on the product's complexity, smart contract requirements, network, wallet functionality, integrations, security work, and testing scope. A focused proof of concept will have different requirements from a complete dApp or enterprise blockchain platform. We discuss the scope during paid discovery before preparing a project proposal.",
          },
        },
        {
          '@type': 'Question',
          name: 'How long does it take to build a blockchain application?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is no fixed timeline for every project. A proof of concept, Web3 MVP, NFT marketplace, and enterprise blockchain platform involve different levels of planning and development. The timeline is estimated after requirements, integrations, and testing needs have been assessed.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can blockchain applications connect with existing business software?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Blockchain solutions can integrate with existing applications, APIs, databases, payment systems, and cloud services. The integration approach depends on the systems involved and the information that needs to move between them.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does ClickMasters approach smart contract security?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our security review can combine manual code review with tools such as Slither, Mythril, and Echidna. We examine contract logic and relevant risks within the agreed scope. No review can guarantee that a smart contract is completely free from vulnerabilities.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can blockchain applications comply with UK GDPR?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'They can be designed with data protection requirements in mind, but the architecture needs careful assessment. Personal data, transaction records, access rights, and retention requirements must be considered. The ICO provides guidance on data protection and distributed ledger technology. Legal and data protection advice may also be needed for the specific use case.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the blockchain software after development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ownership and intellectual property rights are defined by contract. Third-party software, libraries, blockchain networks, and external services may have separate licence terms. These terms should be clear in the project agreement.',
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
const services = [
  {
    title: 'Smart Contract Development',
    intro: [
      'Smart contracts are programs that run on a blockchain and carry out agreed actions when their conditions are met. We develop contracts for business workflows, digital assets, and decentralised applications.',
    ],
    lead: 'Our smart contract development includes:',
    items: [
      'Solidity development for Ethereum and EVM-compatible networks.',
      'Rust and Anchor development for Solana.',
      'Contract logic, functions, and access-control rules.',
      'ERC-20, ERC-721, and ERC-1155 token standards where appropriate.',
      'Contract testing, code review, and deployment preparation.',
    ],
    outro: [
      'We consider how contracts should behave, who can interact with them, and what should happen when an operation fails.',
    ],
  },
  {
    title: 'Decentralised Application (dApp) Development',
    intro: [
      <>
        A decentralised application connects a user-facing application with blockchain networks and smart contracts. We
        build dApps that let users interact with blockchain functions through familiar{' '}
        <Link href="/web-development" className={linkClass}>
          web interfaces
        </Link>
        .
      </>,
    ],
    lead: 'Depending on your requirements, development can include:',
    items: [
      'React and Next.js frontend applications.',
      'Blockchain connectivity using ethers.js or viem.',
      'Wallet connections through MetaMask and WalletConnect.',
      'Smart contract interaction and transaction handling.',
      'The Graph for indexing and retrieving blockchain data.',
      'Backend and API integration where the application needs off-chain services.',
    ],
    outro: [
      'We consider the complete user journey, including wallet connection, transaction approval, network selection, and clear feedback when a transaction is pending or fails.',
    ],
  },
  {
    title: 'NFT Marketplace and Platform Development',
    intro: [
      'We develop NFT marketplaces and platforms for businesses that need to create, manage, display, or trade non-fungible tokens. The platform can be designed around your assets, users, and marketplace rules.',
    ],
    lead: 'Development can include:',
    items: [
      'ERC-721 and ERC-1155 smart contracts.',
      'NFT minting, listing, purchasing, and transfer functions.',
      'EIP-2981 royalty information support where required.',
      'Metadata and file storage using IPFS or Arweave.',
      'Wallet connection and marketplace interfaces.',
      'Deployment on Ethereum or Polygon.',
    ],
    outro: [
      'We plan the contract rules, storage approach, and marketplace features around the intended use of the NFTs.',
    ],
  },
  {
    title: 'Token Development and Asset Tokenisation',
    intro: [
      'Token development can represent digital utility, governance rights, or defined assets on a blockchain. We build token functionality around the intended purpose and rules of the product.',
    ],
    lead: 'Our services include:',
    items: [
      'ERC-20 utility and governance token development.',
      'ERC-721 and ERC-1155 token development.',
      'Asset tokenisation solutions.',
      'Token contract functions and permissions.',
      'Integration with applications and wallet interfaces.',
      'Testing and deployment on supported networks.',
    ],
    outro: [
      'Token design requires careful planning. The purpose, rights attached to a token, transfer rules, and applicable legal requirements should be considered before development begins.',
    ],
  },
  {
    title: 'Crypto Wallet Development and Integration',
    intro: [
      "Wallets allow users to manage digital assets and approve blockchain transactions. We develop and integrate wallet functionality based on the product's security, access, and user requirements.",
    ],
    lead: 'This can include:',
    items: [
      'Custodial and non-custodial wallet solutions.',
      'Multi-signature wallet functionality.',
      'WalletConnect integration.',
      'Wallet connections for dApps and Web3 platforms.',
      'Transaction signing and balance display.',
      'Wallet integration with existing applications.',
    ],
    outro: [
      'Custodial solutions involve additional responsibilities around control of assets and private keys. The required operating model and any regulatory obligations should be assessed before the service is launched.',
    ],
  },
  {
    title: 'Smart Contract Security Review',
    intro: [
      'Smart contract errors can affect transactions, access permissions, and digital assets. Our security review service examines contract code and identifies issues that need attention before deployment or further development.',
    ],
    lead: 'The review can include:',
    items: [
      'Manual smart contract code review.',
      'Static analysis using Slither and Mythril.',
      'Property-based and fuzz testing using Echidna.',
      'Checks for access-control and contract-logic issues.',
      'Findings, risk explanations, and recommended fixes.',
      'Follow-up review of agreed changes.',
    ],
    outro: [
      'The scope and depth of each review depend on the contract and project requirements. A review does not guarantee that a contract is free from vulnerabilities or replace any separately required independent assessment.',
    ],
  },
  {
    title: 'Enterprise and Private Blockchain Development',
    intro: [
      'Some organisations need a blockchain network where participation and access are controlled. We develop enterprise blockchain solutions using Hyperledger Fabric and permissioned network architectures.',
    ],
    lead: 'These solutions can support requirements such as:',
    items: [
      'Controlled network participation.',
      'Defined roles and permissions.',
      'Shared records between approved organisations.',
      'Data governance and access management.',
      'Business workflow automation.',
      'Integration with existing enterprise systems.',
    ],
    outro: [
      "We assess whether a permissioned blockchain is suitable for the required business process and how it should connect with the organisation's current systems.",
    ],
  },
  {
    title: 'Blockchain Integration Services',
    intro: [
      'Blockchain applications often need to exchange information with software that a business already uses. We develop integrations that connect blockchain components with existing applications and services.',
    ],
    lead: 'Integration work can include:',
    items: [
      'Existing business software and databases.',
      <>
        <Link href="/software-development/api-development-integration" className={linkClass}>
          APIs
        </Link>{' '}
        and backend applications.
      </>,
      'Payment systems.',
      'Cloud services.',
      'Smart contracts and blockchain networks.',
      'Data retrieval and transaction workflows.',
    ],
    outro: [
      'The aim is to make blockchain functionality work as part of the wider software environment rather than leave it as a disconnected system.',
    ],
  },
  {
    title: 'Blockchain Proof of Concept and Web3 MVP Development',
    intro: [
      'A proof of concept (PoC) helps test whether a blockchain idea is technically practical. A Web3 minimum viable product (MVP) takes a defined set of essential features into an early usable product.',
    ],
    lead: 'We can help with:',
    items: [
      'Assessing the proposed use case.',
      "Defining the first version's features.",
      'Selecting a suitable blockchain network.',
      'Building core smart contract and application functionality.',
      'Testing key user and transaction journeys.',
      'Preparing the product for feedback and further development.',
    ],
    outro: [
      'This approach helps businesses investigate technical and commercial risks before committing to a larger product.',
    ],
  },
];

const reasons = [
  {
    title: 'Business requirements come first',
    text: 'We start by understanding the problem you want to solve. If a conventional database or application is a better fit, that should be considered before investing in blockchain development.',
  },
  {
    title: 'Experience across software development',
    text: 'Blockchain products need more than smart contracts. They often involve web applications, APIs, databases, cloud services, and user interfaces. Our wider software development experience helps address these connected requirements.',
  },
  {
    title: 'Technologies matched to the project',
    text: "We work with Solidity, Rust, Anchor, React, Next.js, ethers.js, viem, and The Graph, alongside supported blockchain networks. Technology choices are based on the product's needs rather than a one-size-fits-all stack.",
  },
  {
    title: 'Security considered throughout development',
    text: 'We include contract testing and security review within the development approach. Access permissions, transaction handling, and potential failure points are considered as part of the technical work.',
  },
  {
    title: 'Clear communication and defined scope',
    text: 'You should understand what is being built, what is included, and what decisions need your approval. Project requirements, deliverables, and responsibilities are discussed before development progresses.',
  },
  {
    title: 'Support beyond initial development',
    text: 'Deployment is not the end of a blockchain project. We provide ongoing technical support for the solutions we develop, based on the agreed support scope.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and requirements',
    text: 'We discuss your business objectives, intended users, product features, and current systems. This helps establish what the solution needs to do and what success should look like.',
  },
  {
    title: '2. Feasibility and blockchain selection',
    text: 'We assess whether blockchain is appropriate and compare suitable options. This includes public or permissioned networks, supported platforms, transaction requirements, and potential integration needs.',
  },
  {
    title: '3. Architecture and planning',
    text: 'We define the application structure, smart contract requirements, wallet interactions, data flows, and system integrations. We also consider which information belongs on-chain and which should remain off-chain.',
  },
  {
    title: '4. Development',
    text: 'We build the agreed smart contracts, application interfaces, wallet connections, and integrations. Development follows the approved scope, with progress reviewed at relevant stages.',
  },
  {
    title: '5. Testing and security review',
    text: 'We test application functions, contract behaviour, integrations, and important user journeys. Where included in the agreed scope, smart contract security review uses manual checks and relevant testing tools.',
  },
  {
    title: '6. Deployment and ongoing support',
    text: 'We prepare the solution for deployment on the agreed network, complete the handover, and provide ongoing technical support according to the project agreement.',
  },
];

const faqs = [
  {
    question: '1. Does my business need blockchain development?',
    answer:
      'Not necessarily. Blockchain is worth considering when a project needs features such as shared records between parties, controlled digital asset ownership, or transactions governed by smart contracts. A conventional database may be simpler and more suitable for other requirements. We assess the use case before recommending an approach.',
  },
  {
    question: '2. Which blockchain networks does ClickMasters support?',
    answer:
      'Our supported networks include Ethereum, EVM-compatible chains, Solana, Polygon, and BNB Chain, alongside permissioned blockchain solutions using Hyperledger Fabric. The right choice depends on factors such as application requirements, network design, transaction costs, ecosystem support, and access controls.',
  },
  {
    question: '3. How much does blockchain development cost in the UK?',
    answer:
      "The cost depends on the product's complexity, smart contract requirements, network, wallet functionality, integrations, security work, and testing scope. A focused proof of concept will have different requirements from a complete dApp or enterprise blockchain platform. We discuss the scope during paid discovery before preparing a project proposal.",
  },
  {
    question: '4. How long does it take to build a blockchain application?',
    answer:
      'There is no fixed timeline for every project. A proof of concept, Web3 MVP, NFT marketplace, and enterprise blockchain platform involve different levels of planning and development. The timeline is estimated after requirements, integrations, and testing needs have been assessed.',
  },
  {
    question: '5. Can blockchain applications connect with existing business software?',
    answer:
      'Yes. Blockchain solutions can integrate with existing applications, APIs, databases, payment systems, and cloud services. The integration approach depends on the systems involved and the information that needs to move between them.',
  },
  {
    question: '6. How does ClickMasters approach smart contract security?',
    answer:
      'Our security review can combine manual code review with tools such as Slither, Mythril, and Echidna. We examine contract logic and relevant risks within the agreed scope. No review can guarantee that a smart contract is completely free from vulnerabilities.',
  },
  {
    question: '7. Can blockchain applications comply with UK GDPR?',
    answer:
      'They can be designed with data protection requirements in mind, but the architecture needs careful assessment. Personal data, transaction records, access rights, and retention requirements must be considered. The ICO provides guidance on data protection and distributed ledger technology. Legal and data protection advice may also be needed for the specific use case.',
  },
  {
    question: '8. Who owns the blockchain software after development?',
    answer:
      'Ownership and intellectual property rights are defined by contract. Third-party software, libraries, blockchain networks, and external services may have separate licence terms. These terms should be clear in the project agreement.',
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
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function BlockchainWeb3Page() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blockchainWeb3Schema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Blockchain and Web3 Development Services</span>
          </nav>
        </div>
      </div>

      {/* Hero: H1 */}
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
              Blockchain and Web3 Development Services
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build blockchain applications around real business needs. ClickMasters provides blockchain and Web3
              development services for UK businesses, from smart contracts and decentralised applications to NFT
              marketplaces, tokenisation, and enterprise blockchain solutions.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are exploring a new Web3 product, developing a digital asset platform or connecting blockchain
              technology with existing software, we help turn your requirements into a working solution.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our services cover planning, development, security review, integration, deployment, and ongoing technical
              support. We work with Ethereum, EVM-compatible networks, Solana, Polygon, and BNB Chain, alongside
              permissioned blockchain solutions using Hyperledger Fabric.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a blockchain project? Arrange a paid discovery call to discuss your requirements, assess the
              technical options, and define a practical way forward.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About ClickMasters</H2>
            <P>
              ClickMasters is a London-based{' '}
              <Link href="/software-development" className={linkClass}>
                software development company
              </Link>{' '}
              with 10+ years of experience delivering software solutions. We have delivered 200+ projects, served 50+
              clients, and worked across 12+ industries.
            </P>
            <P>
              We bring this software engineering experience to blockchain and Web3 projects. Our focus is on
              understanding the business requirement before choosing the technology. Not every problem needs a
              blockchain. Where a distributed ledger, smart contract, or digital asset platform has a clear purpose, we
              can help plan and develop the right solution.
            </P>
            <P>
              We work with startups, SMEs, and established businesses across the UK. Our development approach considers
              application requirements, network choice, system integration, security, data handling, and the needs of
              the people who will use the product.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Blockchain and Web3 Development Services</H2>
            <P>
              We develop blockchain applications and supporting systems for different business needs. The right
              combination of services depends on your product, users, chosen network, and technical requirements.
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

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters?</H2>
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
                <p className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">{step.text}</p>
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
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">{f.question}</h3>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 md:pb-6">
                  <p className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">{f.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">Ready to discuss your blockchain project?</h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Tell us what you want to build, the problem it needs to solve, and any systems or networks you already use.
            ClickMasters can discuss the requirements through a{' '}
            <Link
              href="/contact"
              className="font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white transition-colors"
            >
              paid discovery call
            </Link>{' '}
            and help define the next steps.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Call:</strong> +44 7988 576086
            </p>
            <p>
              <strong className="text-white">Email:</strong> sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
