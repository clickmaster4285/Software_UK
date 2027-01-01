// components/landing/sub-services/DappDevelopmentPage.jsx
// Dedicated content for /blockchain-and-web3/dapp-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Numbering restarts at 1 in each section: services 1-8, process 1-7, FAQs 1-8.
// Casing: "dApp" everywhere except the SEO title and H1.
// Links: only the URLs from the brief, each service page linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const DAPP_DEVELOPMENT_SLUG = 'dapp-development';
export const DAPP_DEVELOPMENT_META_TITLE = 'DApp Development Services UK | Clickmasters';
export const DAPP_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides dApp development services for UK businesses, including custom decentralised applications, wallet integration, smart contracts and blockchain APIs.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
const PARENT = `${SITE}/blockchain-and-web3`;

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const heroLinkClass =
  'break-all underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors';

// Visible FAQs (answers are lists of paragraphs). The FAQPage schema uses the
// same questions and answers without the list number.
const faqs = [
  {
    question: 'What are dApp development services?',
    answer: [
      'dApp development services cover the planning, design, development, integration, testing and deployment of decentralised applications. Depending on the product, this can include frontend development, wallet connectivity, smart contract integration, backend APIs and blockchain data services.',
    ],
  },
  {
    question: 'How much does dApp development cost?',
    answer: [
      'dApp development cost depends on the features, application architecture, selected blockchain, wallet integrations, contract requirements, backend services, testing and deployment scope. A small proof of concept will require a different budget from a production application with multiple workflows and integrations.',
      'Projects typically start from £15,000 to £35,000 and take around 8 to 14 weeks for a single-network MVP with wallet connection. Final price and timeline depend on your project requirements, features and integrations. Independent security audits, network fees, third-party services and VAT are charged separately where they apply.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    question: 'How long does it take to develop a dApp?',
    answer: [
      'The timeline depends on the number of features, user journeys, blockchain integrations, contract requirements and testing needs. A proof of concept, MVP and production application have different delivery requirements. We define the expected timeline after reviewing the project scope.',
    ],
  },
  {
    question: 'Which blockchain is best for dApp development?',
    answer: [
      "The right network depends on the application's purpose, transaction requirements, costs, ecosystem, wallet support and technical needs. Options may include Ethereum, Polygon, BNB Chain, other EVM-compatible networks or Solana. The choice should follow the product requirements rather than popularity alone.",
    ],
  },
  {
    question: 'Do dApps need a backend?',
    answer: [
      'Not always, but many dApps use backend services for features such as APIs, notifications, reporting, search, administration and off-chain data. The right architecture keeps blockchain processing where it adds value and uses conventional software for other application tasks.',
    ],
  },
  {
    question: 'What is the difference between a dApp and a smart contract?',
    answer: [
      'A smart contract is a programme deployed on a blockchain that carries out defined operations. A dApp is the wider application through which users interact with blockchain functionality. It can include a frontend, wallet connectivity, smart contract interactions, APIs and supporting services.',
    ],
  },
  {
    question: 'How do you test a decentralised application?',
    answer: [
      'Testing covers the application as a whole. This can include frontend functionality, wallet connections, contract interactions, API integrations, network behaviour and transaction states. Security reviews are also important, and an independent smart contract audit may be arranged with a specialist third party where required.',
    ],
  },
  {
    question: 'Can you maintain or upgrade an existing dApp?',
    answer: [
      'Yes. Existing dApps may need frontend updates, API changes, wallet integration updates, data-service improvements or changes to their blockchain connections. The available options depend on the existing architecture and whether deployed smart contracts can be changed or upgraded.',
    ],
  },
];

export const dappDevelopmentFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

// Each service: intro paragraphs, bullets, closing paragraphs, optional link lines.
const services = [
  {
    title: '1. Custom dApp Development',
    intro: [
      'We design and build decentralised applications around your product idea, business rules and target users. Each application is planned around a suitable combination of blockchain and conventional software.',
      'This can include:',
    ],
    items: [
      'Product requirements and technical planning.',
      'Custom application features and user journeys.',
      'Frontend, backend and blockchain integration.',
      'User roles, permissions and application workflows.',
      'Responsive interfaces for desktop and mobile browsers.',
    ],
    outro: [
      'Where users need mobile access, we can plan a dApp that works well on Android devices, with responsive interfaces and clear wallet connection flows.',
    ],
  },
  {
    title: '2. dApp Frontend Development',
    intro: [
      'A dApp needs an interface that makes blockchain interactions understandable. We build user-facing applications that help people connect their wallets, view relevant data and complete transactions.',
      'Frontend development can include:',
    ],
    items: [
      'React and Next.js application interfaces.',
      'Frontend development using the application technology stack.',
      'Blockchain connectivity using wagmi, viem or ethers.js.',
      'Wallet connection and account displays.',
      'Transaction forms, dashboards and activity views.',
      'Responsive layouts and clear transaction feedback.',
      'Integration with APIs and smart contracts.',
    ],
  },
  {
    title: '3. dApp Backend and API Development',
    intro: [
      'Not every dApp feature needs to run on-chain. Backend services can handle application tasks that are better suited to conventional servers, databases and APIs.',
      'Depending on the product, this can include:',
    ],
    items: [
      'Custom backend services and application APIs.',
      'User preferences, search and notifications.',
      'Admin dashboards and reporting.',
      'Database integration and off-chain data storage.',
      'Third-party software and platform integrations.',
      'Data processing between the application and blockchain.',
    ],
    outro: [
      'This approach can help control transaction costs and support features that need flexible data processing.',
    ],
  },
  {
    title: '4. Wallet Integration and Web3 Connectivity',
    intro: [
      'Wallet integration allows users to connect their blockchain accounts and approve actions within a dApp. We build wallet connection and transaction flows around the networks and compatible wallets required by the product.',
      'Integration can include:',
    ],
    items: [
      'Compatible wallet connections and wallet connection protocols, including MetaMask and WalletConnect.',
      'Wallet connection and disconnection states.',
      'Account and network change handling.',
      'Transaction approval and signing requests.',
      'Contract interaction and transaction feedback.',
      'Handling rejected signatures and connection errors.',
    ],
    outro: [
      'Users retain control of their wallets and private keys. Our application integration does not require users to share their recovery phrases or private keys.',
    ],
    links: [
      {
        before: 'For projects where wallet functionality is the main requirement, see our ',
        label: 'Crypto Wallet Development service',
        href: `${PARENT}/crypto-wallet-development`,
      },
    ],
  },
  {
    title: '5. Smart Contract Integration',
    intro: [
      'A dApp can interact with smart contracts to read blockchain data and submit transactions. We connect the application interface and supporting services to the contract functions required by the product.',
      'Integration can cover:',
    ],
    items: [
      'Reading contract data and account information.',
      'Working with ERC-20, ERC-721 and ERC-1155 token contracts where required.',
      'Sending contract transactions through connected wallets.',
      'Handling contract events and transaction receipts.',
      'Displaying pending, confirmed and failed states.',
      'Connecting contract functions to application workflows.',
      'Testing interactions against the intended contract behaviour.',
    ],
    links: [
      {
        before: 'For projects requiring contract-specific engineering, see our ',
        label: 'Smart Contract Development Services',
        href: `${PARENT}/smart-contract-development`,
      },
    ],
  },
  {
    title: '6. Blockchain Data Indexing and Integration',
    intro: [
      'Reading large amounts of blockchain data directly for every screen can make an application harder to operate. Indexing and data services help organise blockchain events so the application can retrieve information more efficiently.',
      'Depending on the network and product, this can include:',
    ],
    items: [
      'The Graph integration and subgraph queries.',
      'Reading and processing smart contract events.',
      'Transaction history and asset information.',
      'Blockchain data APIs.',
      'Integration with decentralised content storage, such as IPFS, for suitable content and metadata.',
      'Synchronising indexed data with application views.',
    ],
  },
  {
    title: '7. dApp MVP and Enterprise Application Development',
    intro: [
      'A dApp MVP helps a business test its core product idea before committing to a larger application. Enterprise dApps may need more detailed access rules, integrations and shared workflows between organisations.',
      'We can support requirements such as:',
    ],
    items: [
      'Proof of Concept development for technical validation.',
      'MVP planning around essential user journeys.',
      'DeFi dashboards and blockchain-based workflow interfaces.',
      'Digital asset and marketplace applications.',
      'Enterprise applications with defined roles and permissions.',
      'Integration with existing business software.',
    ],
    links: [
      {
        before:
          'We also build dApp interfaces for decentralised finance (DeFi) products. Where an NFT marketplace is the main product, explore our ',
        label: 'NFT Marketplace Development Services',
        href: `${PARENT}/nft-marketplace-development`,
      },
    ],
  },
  {
    title: '8. dApp Testing, Deployment and Maintenance',
    intro: [
      'A dApp must be tested as a complete application, not just as a set of smart contracts. We check how its interface, wallet connections, APIs and blockchain interactions work together.',
      'Our work can include:',
    ],
    items: [
      'Functional and integration testing.',
      'Wallet connection and transaction testing.',
      'Pending, rejected, reverted and confirmed transaction scenarios.',
      'API and external service checks.',
      'Testnet deployment and production deployment support.',
      'Technical documentation, maintenance and application updates.',
    ],
  },
];

const reasons = [
  {
    title: 'Full-Stack Application Development',
    text: 'A dApp connects several parts of a software product. We consider the frontend, backend, APIs, wallet interactions and blockchain components together, helping avoid gaps between separately developed systems.',
  },
  {
    title: 'Architecture Based on Your Requirements',
    text: 'Blockchain is not the right answer for every application feature. We assess where on-chain processing adds value and where conventional databases, APIs or off-chain storage are more suitable.',
  },
  {
    title: 'Clear Transaction Experiences',
    text: 'Users should understand what they are approving and what happens after they sign. We account for network changes, transaction progress, wallet rejection and failed operations when planning the application experience.',
  },
  {
    title: 'Relevant Blockchain Technologies',
    text: 'Technology choices depend on the product and selected network. Our technology experience includes Solidity, Rust, Anchor, React, Next.js, ethers.js, viem and The Graph, with development across Ethereum, EVM-compatible networks, Polygon, BNB Chain and Solana.',
  },
  {
    title: 'Practical Communication and Project Ownership',
    text: 'We discuss requirements, technical decisions and delivery progress throughout the project. You receive the agreed project deliverables and technical handover information.',
  },
  {
    title: 'Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: [
      'We begin by understanding your business objective, users and core application requirements. We identify the main features, user journeys, integrations and technical constraints.',
    ],
  },
  {
    title: '2. Architecture and Blockchain Selection',
    text: [
      'We assess whether blockchain is suitable for the product and compare relevant network options. We plan the frontend, backend, wallet connectivity, contract interactions, data storage and external services.',
    ],
  },
  {
    title: '3. UX/UI Design',
    text: [
      'We plan the application screens and user journeys, including wallet connection, transaction approval, confirmation messages and error states. This gives stakeholders a chance to review the experience before development progresses.',
    ],
  },
  {
    title: '4. Development and Integration',
    text: [
      'We build the agreed application components and connect them to the required blockchain networks, smart contracts, wallets, APIs and data services. Development is reviewed against the agreed requirements.',
    ],
  },
  {
    title: '5. Testing and Review',
    text: [
      'We test the application’s main features and integration points. This includes wallet behaviour, transaction states, API responses, network interactions and relevant error scenarios. Security reviews are also important, and independent security audits, where required, are arranged separately with specialist third parties.',
    ],
  },
  {
    title: '6. Deployment and Handover',
    text: [
      'After the agreed checks and approvals, we support deployment to the intended environment. We provide relevant documentation and handover information so your team can understand and operate the delivered application.',
    ],
  },
  {
    title: '7. Ongoing Technical Support',
    text: [
      'After launch, the application may need updates as dependencies, integrations, wallets or network requirements change. Ongoing maintenance and support can be discussed and agreed as part of the project scope.',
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

function LinkLines({ links = [] }) {
  return links.map((l) => (
    <p key={l.href} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
      {l.before}
      <Link href={l.href} className={linkClass}>
        {l.label}
      </Link>
    </p>
  ));
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function DappDevelopmentPage() {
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
              DApp Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build a decentralised application that people can use with confidence. Clickmasters provides dApp
              development services for UK businesses, from product planning and application design to blockchain
              integration, testing and deployment.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              A successful dApp needs more than smart contracts. It needs a clear user interface, reliable wallet
              connections, well-planned application architecture and accurate transaction handling. We bring these
              parts together to create custom blockchain applications around your business requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are developing a new Web3 product, validating a dApp idea or adding blockchain features to
              an existing platform, we can help you plan the right solution. Our dApp development services combine
              application engineering with blockchain integration to support complete products.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Discuss your dApp project:{' '}
              <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                {EMAIL}
              </a>
              {' | '}
              <a href={PHONE_HREF} className={heroLinkClass}>
                {PHONE}
              </a>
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
              Clickmasters is a software development company with experience delivering digital products for businesses
              across different industries. Our team combines application engineering, frontend and backend development,
              API integration and blockchain technologies to support complete software projects.
            </P>
            <P>
              We have delivered 200+ projects, served 50+ clients, worked across 12+ industries and bring 10+ years of
              experience.
            </P>
            <P>
              We approach dApp development as a product engineering project. This means understanding the users,
              business model and technical requirements before deciding which functions should run on a blockchain and
              which should use conventional software components.
            </P>
            <P>
              We also offer dApp development consulting to help businesses assess their requirements and plan an
              appropriate technical approach. Explore our wider{' '}
              <Link href={PARENT} className={linkClass}>
                Blockchain and Web3 Development Services
              </Link>
            </P>
            <P>
              For wider blockchain application requirements, see our{' '}
              <Link href={`${PARENT}/blockchain-development`} className={linkClass}>
                Blockchain Development service
              </Link>
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our dApp Development Services</H2>
          <P className="max-w-5xl">
            We provide custom dApp development services for businesses that need a working application connected to
            blockchain networks. The exact scope depends on the product, selected network, user journeys and required
            integrations. We build each Web3 application around the needs of its users and business.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Paragraphs blocks={s.intro} />
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Paragraphs blocks={s.outro} />
                <LinkLines links={s.links} />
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choosing a company */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Choosing a dApp Development Company</H2>
            <P>
              When comparing dApp development companies, consider their ability to handle the complete application, not
              just its blockchain components. The frontend, backend, wallet integration, transaction handling and data
              services all need to work together. Clickmasters approaches these requirements as one connected software
              project.
            </P>
            <P>
              For wider application requirements beyond decentralised applications, explore our{' '}
              <Link href={`${SITE}/software-development`} className={linkClass}>
                Software Development services
              </Link>
            </P>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our dApp Development Process</H2>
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
                  <Paragraphs blocks={f.answer} />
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
            Discuss your dApp development project with Clickmasters.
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
