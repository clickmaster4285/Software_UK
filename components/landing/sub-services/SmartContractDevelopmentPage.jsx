// components/landing/sub-services/SmartContractDevelopmentPage.jsx
// Dedicated content for /blockchain-and-web3/smart-contract-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Numbering restarts at 1 in each section: services 1-7, process 1-7, FAQs 1-8.
// Links: only the URLs from the brief, each service page linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const SMART_CONTRACT_DEVELOPMENT_SLUG = 'smart-contract-development';
export const SMART_CONTRACT_DEVELOPMENT_META_TITLE = 'Smart Contract Development Services UK | Clickmasters';
export const SMART_CONTRACT_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides smart contract development services for UK businesses, from custom Solidity and Solana development to testing, integration and deployment.';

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
    question: 'What are smart contract development services?',
    answer:
      'Smart contract development services cover the design, coding, testing and deployment of blockchain-based programmes. They can automate functions such as payments, token transfers, asset management and other agreed business rules.',
  },
  {
    question: 'How much does custom smart contract development cost?',
    answer:
      'The cost depends on contract complexity, business logic, network choice, integrations, testing and security requirements. A simple contract has a different scope from a connected application with multiple contracts and external services. Projects typically start from £5,000 to £12,000 and take around 3 to 6 weeks for one standard contract with testing. Final price and timeline depend on your project requirements, features and integrations. Independent security audits, network fees, third-party services and VAT are charged separately where they apply. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost. We discuss requirements before preparing a project estimate.',
  },
  {
    question: 'How long does smart contract development take?',
    answer:
      'The timeline depends on the number of contracts, functionality, architecture, integrations, testing and review requirements. We establish a realistic delivery plan after understanding the project scope.',
  },
  {
    question: 'Which programming languages and blockchain networks do you support?',
    answer:
      "Our experience includes Solidity, Rust and Anchor, with Ethereum, EVM-compatible networks, Polygon, BNB Chain and Solana. The appropriate combination depends on the application's technical and business requirements.",
  },
  {
    question: 'How do you test smart contracts for security and reliability?',
    answer:
      'Testing can include unit tests, integration tests, permission checks, transaction validation and edge-case scenarios. Testing helps identify defects, but it does not guarantee complete security or replace an independent security audit. An independent audit is arranged separately with a specialist third party.',
  },
  {
    question: 'Can a smart contract be upgraded after deployment?',
    answer:
      'It depends on how the contract was designed. Some contracts are intended to remain immutable, while others use an upgrade mechanism with specific permissions. Upgradeability introduces additional design and security considerations, so the decision should be made before deployment.',
  },
  {
    question: 'Can smart contracts integrate with existing applications and APIs?',
    answer:
      'Yes. Smart contracts can connect with frontend applications, backend services, wallets and APIs. The integration may also use blockchain events and data services so the application can display transaction activity and contract state.',
  },
  {
    question: 'Are smart contracts legally binding in the UK?',
    answer:
      'A smart contract is not automatically the same as a legally binding agreement. The Law Commission has concluded that the existing legal framework in England and Wales can support smart legal contracts. Whether a particular arrangement creates legally binding obligations depends on its terms and circumstances. Businesses should obtain appropriate legal advice where contractual obligations or regulated activities are involved.',
  },
];

export const smartContractDevelopmentFaqSchemaItems = faqs.map(({ question, answer }) => ({ question, answer }));

// Each service: intro paragraphs, bullets, closing paragraphs, optional link lines.
const services = [
  {
    title: '1. Custom Smart Contract Development',
    intro: [
      'Custom smart contracts turn agreed business rules into executable blockchain logic. We define the expected behaviour before development so the contract has clear functions, permissions and transaction conditions.',
      'Work can include:',
    ],
    items: [
      'Defining contract functions, inputs and state changes.',
      'Setting user roles and access permissions.',
      'Creating transaction conditions and validation rules.',
      'Managing digital asset ownership and transfers.',
      'Handling events and contract interactions.',
      'Planning error conditions and unexpected scenarios.',
    ],
  },
  {
    title: '2. Solidity Smart Contract Development',
    intro: [
      "Solidity is used to develop smart contracts for Ethereum and EVM-compatible networks. We use it where the project's requirements and chosen blockchain environment support an EVM-based approach.",
      'Development can include:',
    ],
    items: [
      'Custom Solidity contract logic.',
      'Contract functions, events and modifiers.',
      'OpenZeppelin contract libraries where they fit the design.',
      'Permission and role management.',
      'Token-related functionality and transfer rules.',
      'Gas-aware implementation decisions.',
      'Integration with connected applications and blockchain services.',
    ],
    links: [
      {
        before: 'For projects requiring broader network and platform development, see our ',
        label: 'Blockchain Development services',
        href: `${PARENT}/blockchain-development`,
      },
    ],
  },
  {
    title: '3. Solana Smart Contract Development',
    intro: [
      'Solana uses a different architecture from EVM-based networks. Its on-chain programmes interact with accounts that hold application data. We use Rust and Anchor for Solana programme development.',
      'Depending on the project, work can include:',
    ],
    items: [
      'Rust-based Solana programme development.',
      'Anchor-based programme structure.',
      'Instruction and account design.',
      'Account ownership and signer validation.',
      'Program-derived address requirements.',
      'SPL token functionality where required.',
      'Programme testing and deployment preparation.',
    ],
    outro: ["The design must account for Solana's account model and the permissions required for each instruction."],
  },
  {
    title: '4. Token and Digital Asset Smart Contracts',
    intro: [
      'Token contracts define how digital assets are created, held, transferred or managed. Their rules need to match the intended use of the asset and the wider product.',
      'We can develop functionality for:',
    ],
    items: [
      'ERC-20, ERC-721 and ERC-1155 token standards where appropriate.',
      'Token issuance and supply rules.',
      'Transfers and transaction restrictions.',
      'Ownership and balance management.',
      'Vesting and scheduled distributions.',
      'Permission-controlled token functions.',
      'Digital asset workflows and application interactions.',
    ],
    outro: [
      "The token's purpose, distribution rules and user actions should be agreed before implementation.",
      'We also develop smart contracts for decentralised finance (DeFi) applications and token-based workflows.',
    ],
  },
  {
    title: '5. Payments and Automated Business Logic',
    intro: [
      'Smart contracts can execute predefined actions when specified conditions are met. This can help reduce manual steps in workflows where transaction rules can be represented clearly in code.',
      'Possible functionality includes:',
    ],
    items: [
      'Payment distribution and settlement rules.',
      'Approval-based transactions.',
      'Milestone-based payment conditions and releases.',
      'Time-based payment conditions using appropriate external triggers where required.',
      'Automated rewards and incentives.',
      'Transaction records and event handling.',
    ],
    outro: [
      'Payment conditions must account for how approvals, milestones and relevant external events are verified. A smart contract does not automatically execute simply because a future date or time has arrived; time-based actions may require an external trigger or transaction to call the contract.',
    ],
  },
  {
    title: '6. Smart Contract Integration with Applications and APIs',
    intro: [
      'A smart contract is often one part of a larger software product. Users may need to interact with it through a web application, wallet or backend service.',
      'Integration work can include:',
    ],
    items: [
      'Connecting frontend applications to contract functions.',
      'Wallet connectivity and transaction interactions.',
      'Backend communication with blockchain networks.',
      'API integration with existing software.',
      'Reading contract events and transaction states.',
      'Handling pending, successful and failed transactions.',
    ],
    outro: ['We work with React, Next.js, ethers.js, viem and The Graph where they fit the project architecture.'],
    links: [
      {
        before: 'Our ',
        label: 'dApp Development services',
        after: ' cover the wider application experience',
        href: `${PARENT}/dapp-development`,
      },
      {
        before: "We can also consider the contract's interaction with a ",
        label: 'connected wallet',
        href: `${PARENT}/crypto-wallet-development`,
      },
    ],
  },
  {
    title: '7. Smart Contract Testing, Deployment and Maintenance',
    intro: [
      'Testing helps identify defects before a contract is released to a production network. Deployment and maintenance also need careful planning because changes to live blockchain code can be difficult or restricted.',
      'Depending on the agreed scope, this service can include:',
    ],
    items: [
      'Unit and integration testing, using Foundry or Hardhat for Solidity contracts.',
      'Negative and edge-case testing.',
      'Static analysis using Slither and Mythril, and fuzz testing using Echidna, where agreed.',
      'Permission and transaction validation.',
      'Review of contract logic and dependencies.',
      'Testnet deployment and application validation.',
      'Production deployment preparation.',
      'Technical documentation and handover.',
      'Agreed maintenance and improvement work.',
    ],
    outro: [
      'Development testing is not the same as an independent security audit. Where a smart contract needs an independent audit, this is arranged separately with a specialist third party. Its scope and provider should be agreed separately.',
    ],
    links: [
      {
        before: 'For projects involving tokenised assets or trading experiences, see our ',
        label: 'NFT Marketplace Development services',
        href: `${PARENT}/nft-marketplace-development`,
      },
    ],
  },
];

const reasons = [
  {
    title: 'Software That Fits Your Business Requirements',
    text: 'We start with the business process the contract needs to support. This helps define the right functions, user permissions, transaction conditions and application integrations before development begins.',
  },
  {
    title: 'Experience Across EVM and Solana Environments',
    text: 'Our technology experience includes Solidity, Rust and Anchor, with work across Ethereum, EVM-compatible networks, Polygon, BNB Chain and Solana. We can assess the available options against your product requirements rather than assuming one network fits every project.',
  },
  {
    title: 'Security Considered Throughout Development',
    text: 'A smart contract may control transactions or digital assets, so small logic errors can have serious consequences. We consider access permissions, input validation, external interactions and failure scenarios during design and testing. No development process can promise that a contract is completely free of vulnerabilities.',
  },
  {
    title: 'Connected Application Development',
    text: 'We consider how the contract will work with the wider product. This includes frontend interactions, backend services, APIs, wallets and blockchain data, helping reduce gaps between contract functionality and the user experience.',
  },
  {
    title: 'Clear Scope and Communication',
    text: 'You should understand what is being developed, what is included and what needs separate work.',
  },
  {
    title: 'Clear Software Ownership',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: [
      'We discuss your business goals, users, workflows and blockchain requirements. We identify the rules the contract must enforce and assess whether each part belongs on-chain or off-chain.',
    ],
  },
  {
    title: '2. Architecture and Technical Planning',
    text: [
      'We define the contract structure, network, programming approach, permissions and integration requirements. We also consider transaction costs, external dependencies and whether the contract needs an upgrade mechanism.',
    ],
  },
  {
    title: '3. Smart Contract Development',
    text: [
      'Our developers implement the agreed functionality using the selected technology. We build the required functions, state changes, validation rules and events around the approved requirements.',
    ],
  },
  {
    title: '4. Testing and Review',
    text: [
      'We test expected behaviour, permissions, transaction conditions and relevant edge cases. We investigate defects and make agreed corrections before deployment. Independent security audits are separate unless specifically included in the project scope.',
    ],
  },
  {
    title: '5. Testnet Deployment and Validation',
    text: [
      'Where supported by the selected network, we deploy to a test environment and validate contract behaviour with the connected application. This gives stakeholders an opportunity to review the workflow before production release.',
    ],
  },
  {
    title: '6. Production Deployment and Handover',
    text: [
      'After the required checks and approvals, we support the agreed production deployment. Handover can include source code, documentation, deployment information and relevant access or permission details.',
    ],
  },
  {
    title: '7. Maintenance and Improvements',
    text: [
      'If included in the agreement, we provide technical support for the delivered solution. This may cover agreed fixes, application compatibility, maintenance and planned improvements. Changes to deployed contracts depend on their architecture and permissions.',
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
      {l.after}
    </p>
  ));
}

function ContactLinks({ className = '' }) {
  return (
    <div className={`flex flex-col gap-2 font-body text-white/85 sm:flex-row sm:flex-wrap sm:gap-x-8 ${className}`}>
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
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function SmartContractDevelopmentPage() {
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
              Smart Contract Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Need smart contracts that handle business rules, digital assets or blockchain transactions reliably?
              Clickmasters provides smart contract development services for UK businesses, covering requirements,
              architecture, development, testing, integration and deployment.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We build custom smart contracts around your application and business requirements. Whether you need
              automated payments, token functionality or blockchain-based workflows, we help define how the contract
              should work and how it will connect with your wider software.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our experience includes Solidity, Rust and Anchor development across Ethereum, EVM-compatible networks,
              Polygon, BNB Chain and Solana. We consider security, permissions, transaction behaviour and future
              maintenance throughout the development process.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Planning a blockchain project? Contact our team to discuss your requirements and the right technical
              approach.
            </p>
            <ContactLinks className="mt-3 text-lg" />
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Smart Contract Engineering Backed by Software Development Experience</H2>
            <P>
              Clickmasters develops custom software and blockchain-based solutions for businesses. Our experience spans
              200+ projects, 50+ clients, 10+ years and 12+ industries.
            </P>
            <P>
              Smart contracts need more than code that compiles. Their logic must reflect the right business rules,
              manage permissions carefully and work with the applications and services around them. Our software
              development experience helps us consider the complete system, including frontend applications, backend
              services, APIs and blockchain interactions.
            </P>
            <P>
              We work with Solidity for EVM-compatible environments and Rust with Anchor for Solana programmes. The
              technology and architecture depend on your product requirements, network choice and integration needs.
            </P>
            <P>
              For wider blockchain projects, explore our{' '}
              <Link href={PARENT} className={linkClass}>
                Blockchain & Web3 Development Services
              </Link>
            </P>
            <P>
              As a smart contract development company, we plan contract logic around your business rules, permissions
              and connected applications.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Custom Smart Contract Development Services</H2>
          <P className="max-w-5xl">
            We develop smart contracts for specific business requirements, from individual blockchain functions to
            connected application workflows. The scope is defined around what needs to happen on-chain and what should
            remain in your existing software.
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
          <H2>Why Choose Clickmasters for Smart Contract Development?</H2>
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
          <H2>Our Smart Contract Development Process</H2>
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
          <H2>Smart Contract Development FAQs</H2>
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
                  <Paragraphs blocks={[f.answer]} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing link and contact details */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <p className="mx-auto max-w-3xl font-body text-lg leading-8 text-white/85">
            For wider software requirements connected to your blockchain project, explore our{' '}
            <Link
              href={`${SITE}/software-development`}
              className="text-white underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors"
            >
              Software Development services
            </Link>
          </p>
          <ContactLinks className="mt-8 items-center sm:justify-center" />
        </div>
      </section>
    </main>
  );
}
