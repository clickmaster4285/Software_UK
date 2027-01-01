// components/landing/sub-services/CryptoWalletDevelopmentPage.jsx
// Dedicated content for /blockchain-and-web3/crypto-wallet-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Numbering restarts at 1 in each section: services 1-9, process 1-7, FAQs 1-8.
// Links: only the URLs from the brief, each linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const CRYPTO_WALLET_DEVELOPMENT_SLUG = 'crypto-wallet-development';
export const CRYPTO_WALLET_DEVELOPMENT_META_TITLE = 'Crypto Wallet Development Services UK | Clickmasters';
export const CRYPTO_WALLET_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides crypto wallet development services for UK businesses, including custom wallet apps, Web3 integration, multi-chain support and secure transaction workflows.';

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
    question: 'What are crypto wallet development services?',
    answer: [
      'Crypto wallet development services cover the planning, design and development of applications used to access and manage blockchain-based assets. They can include wallet interfaces, blockchain integration, transaction handling, compatible wallet connections, testing and maintenance.',
    ],
  },
  {
    question: 'What is the difference between custodial and non-custodial wallets?',
    answer: [
      'A custodial wallet involves a service provider safeguarding cryptoassets or private cryptographic keys on behalf of customers. A non-custodial wallet is designed so users control their own private keys. These models have different responsibilities and technical requirements. The right approach depends on the product and business model.',
    ],
  },
  {
    question: 'How much does crypto wallet development cost?',
    answer: [
      'The cost depends on the application features, supported networks, integrations, platforms, transaction workflows and testing scope. A basic wallet application has different requirements from a multi-chain platform with several integrations. We define the requirements before preparing a project estimate.',
      'Projects typically start from £20,000 to £40,000 and take around 10 to 16 weeks for a non-custodial wallet MVP on one network. Final price and timeline depend on your project requirements, features and integrations. Independent security audits, network fees, third-party services and VAT are charged separately where they apply.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    question: 'How long does it take to develop a crypto wallet app?',
    answer: [
      'The timeline depends on the application architecture, features, number of networks, platforms, integrations and testing requirements. A focused MVP has a different scope from a larger wallet platform. The delivery plan is established after discovery and technical planning.',
    ],
  },
  {
    question: 'Can a crypto wallet support multiple blockchains?',
    answer: [
      'Yes. A wallet can be designed to support multiple blockchain networks, provided the required integrations are included. Each network may have different address formats, transaction rules, fee models and asset standards, so multi-chain support needs specific planning and testing.',
    ],
  },
  {
    question: 'What security features should a crypto wallet include?',
    answer: [
      'Requirements depend on the application and its risks. They may include appropriate authentication, access controls, clear transaction review, signing workflows, input validation and security testing. Users should keep control of their private keys and never share recovery phrases with an application. No single feature makes a wallet completely secure.',
    ],
  },
  {
    question: 'Can you develop a custom crypto wallet for a specific business model?',
    answer: [
      'Yes. A custom crypto wallet application can be planned around your business model, intended users, supported networks, required features and integrations. The scope is defined during discovery so the application fits your product requirements.',
    ],
  },
  {
    question: 'Does a crypto wallet business need FCA registration in the UK?',
    answer: [
      'Not every wallet application automatically requires FCA registration. Under the UK Money Laundering Regulations, businesses providing certain in-scope cryptoasset services, including qualifying custodian wallet services, may need to register with the FCA before starting those activities. Requirements depend on the services provided and the business model. Businesses should obtain specialist legal and regulatory advice.',
    ],
  },
];

export const cryptoWalletDevelopmentFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

// Each service: intro blocks, bullets, closing blocks. A block is a plain
// paragraph (string) or a paragraph with one link ({ before, label, after, href }).
const services = [
  {
    title: '1. Custom Crypto Wallet Development',
    intro: [
      'Custom crypto wallet development creates an application around your product requirements rather than forcing your business into a fixed wallet template. We define the core functionality, user experience and technical architecture before development begins.',
      'The service covers wallet app development, compatible wallet connection, transaction signing flows and integration with your other systems. Users keep control of their own wallets and private keys.',
      'Depending on the agreed scope, features can include:',
    ],
    items: [
      'Wallet connection and account access.',
      'Digital asset balances and portfolio views.',
      'Sending and receiving supported assets.',
      'Transaction history and status updates.',
      'Address management and QR-code workflows.',
      'Network selection and asset visibility.',
      'Wallet settings and account preferences.',
      'Backend and third-party service integrations.',
    ],
    outro: ['The result is a wallet application designed around the needs of your users and business.'],
  },
  {
    title: '2. Crypto Wallet Application Development',
    intro: [
      'A crypto wallet application needs to present wallet information and transaction actions clearly while connecting with the relevant blockchain networks. We develop the application components around your product requirements and intended user journeys.',
      'Development can include:',
    ],
    items: [
      'Wallet interface and dashboard development.',
      'Account and network information displays.',
      'Digital asset and transaction views.',
      'Send and receive application workflows.',
      'Address entry and QR-code functionality.',
      'Transaction review and status screens.',
      'Integration with compatible external wallets.',
      'Application and backend connectivity.',
    ],
    outro: [
      'This approach lets us build a custom crypto wallet app around your needs. We do not provide private-key custody or management infrastructure.',
    ],
  },
  {
    title: '3. Wallet Connection and Transaction Signing Integration',
    intro: [
      'Wallet connection allows users to connect a compatible wallet to an application. Transaction signing flows let users review and authorise actions through their own wallet.',
      'Integration can cover:',
    ],
    items: [
      'Compatible wallet connection, including MetaMask and WalletConnect.',
      'Wallet connection interfaces using wagmi, viem or ethers.js.',
      'Account and network change handling.',
      'Transaction request preparation.',
      'Transaction details for user review.',
      'Signing requests through the connected wallet.',
      'Transaction submission and status updates.',
      'Handling rejected, pending and failed transactions.',
      'Clear messages when a wallet or network is unavailable.',
    ],
    outro: [
      'Your users sign transactions through their own wallet, and we never hold their private keys. The application does not ask users to share recovery phrases or private keys.',
    ],
  },
  {
    title: '4. Web3 Wallet Development',
    intro: [
      'Web3 wallets connect users with decentralised applications and blockchain-based services. They allow users to approve transactions and interact with supported smart contracts through a wallet interface.',
      'Our work on Web3 wallets can include:',
    ],
    items: [
      'Wallet connection and account access.',
      'Network and account-change handling.',
      'Transaction and signature requests.',
      'Smart contract interaction.',
      'Digital asset displays.',
      'dApp connection workflows.',
      'Transaction status and error handling.',
    ],
    outro: [
      {
        before: 'For applications that need a complete decentralised user experience, our ',
        label: 'dApp Development service',
        after: ' covers the wider application requirements',
        href: `${PARENT}/dapp-development`,
      },
      {
        before: 'Where an application requires blockchain functionality and smart contract integration, our ',
        label: 'Blockchain Development service',
        after: ' covers the wider technical requirements',
        href: `${PARENT}/blockchain-development`,
      },
      {
        before: 'For projects that need application-level interaction with existing smart contracts, see our ',
        label: 'Smart Contract Development service',
        href: `${PARENT}/smart-contract-development`,
      },
      'We also develop crypto wallets for applications that connect users with decentralised finance (DeFi) platforms.',
    ],
  },
  {
    title: '5. Multi-Chain Crypto Wallet Development',
    intro: [
      'A multi-chain crypto wallet allows users to work with supported assets across more than one blockchain network. Each network can have different address formats, transaction rules, fee models and integration requirements.',
      'We can plan and develop:',
    ],
    items: [
      'Network selection and switching.',
      'Blockchain-specific transaction handling.',
      'Supported token and asset displays, such as ERC-20, ERC-721 and ERC-1155 assets or SPL tokens on Solana.',
      'Address and balance management.',
      'Network fee information.',
      'Transaction history across supported networks.',
      'Error handling for network mismatches.',
      'Integration with relevant blockchain data services.',
    ],
    outro: [
      'Our blockchain network experience includes Ethereum, EVM-compatible networks, Polygon, BNB Chain and Solana. The networks included in a wallet depend on its intended use and technical requirements.',
    ],
  },
  {
    title: '6. Mobile and Web Crypto Wallet App Development',
    intro: [
      'A wallet should make common actions clear and easy to complete, whether users access it through a mobile application or a browser-based interface.',
      'Mobile and web wallet development can include:',
    ],
    items: [
      'Account setup and onboarding screens.',
      'Wallet dashboards and asset views.',
      'Send and receive interfaces.',
      'Address entry and QR-code workflows.',
      'Transaction review and confirmation screens.',
      'Network and account information.',
      'Notifications and transaction updates.',
      'Responsive layouts for supported devices.',
    ],
    outro: ["We plan the user experience around the wallet's functionality and the needs of its intended audience."],
  },
  {
    title: '7. Wallet and Blockchain API Integration',
    intro: [
      'Wallet applications often rely on external services and existing business systems. APIs connect these components and allow information to move between the wallet, blockchain infrastructure and other applications.',
      'Integration requirements may include:',
    ],
    items: [
      'Blockchain data and transaction information.',
      'Internal business applications.',
      'Asset and pricing data providers.',
      'Payment or exchange-related services.',
      'User account and authentication systems.',
      'Notifications and reporting services.',
      'Relevant dApp and smart contract functionality.',
    ],
    outro: [
      {
        before:
          'The required integrations are selected according to the product architecture and the capabilities of each provider. For wider system connectivity, see our ',
        label: 'API Development and Integration service',
        href: `${SITE}/software-development/api-development-integration`,
      },
    ],
  },
  {
    title: '8. Wallet Security and Testing',
    intro: [
      'Wallet security must be considered throughout development. Testing should cover more than whether a transaction can be sent. It should also check how users connect their wallets, review and approve actions, and respond to unexpected conditions.',
      'Depending on the wallet design, testing and review can cover:',
    ],
    items: [
      'Authentication and application access controls.',
      'Transaction approval and signing flows.',
      'Input validation and address handling.',
      'API and blockchain integration behaviour.',
      'Rejected, pending and failed transactions.',
      'Network and account-change handling.',
      'Application and device behaviour.',
      'Error messages and transaction status updates.',
    ],
    outro: [
      'Internal software testing and an independent specialist security audit are different activities. Where an independent audit is required, it should be scoped and arranged separately with a qualified third party.',
    ],
  },
  {
    title: '9. Wallet Deployment and Maintenance',
    intro: [
      'Launching a wallet is not the end of the development process. The application may need updates as blockchain networks, external providers, security requirements and user needs change.',
      'Deployment and maintenance work can include:',
    ],
    items: [
      'Release preparation and deployment support.',
      'Application configuration and documentation.',
      'Blockchain and API integration checks.',
      'Issue investigation and software fixes.',
      'Dependency and compatibility updates.',
      'Improvements to wallet functionality.',
      'Technical documentation and handover.',
    ],
    outro: [
      'The ongoing support arrangement is agreed according to the application and its operational requirements.',
    ],
  },
];

const reasons = [
  {
    title: 'Software Built Around Your Application Requirements',
    text: [
      'Different wallet applications have different requirements. We consider user access, supported networks, transaction flows and integrations before settling on an application architecture.',
    ],
  },
  {
    title: 'Clear Product and Technical Planning',
    text: [
      'A wallet needs to work as a product, not just connect to a blockchain. We consider user journeys, application components, supported networks and external dependencies when defining the scope.',
    ],
  },
  {
    title: 'Relevant Blockchain Development Experience',
    text: [
      'Our technology experience includes Solidity, Rust, Anchor, React, Next.js, ethers.js, viem and The Graph. We select technologies according to the agreed requirements rather than adding tools that do not serve the project.',
    ],
  },
  {
    title: 'Practical Communication and Delivery',
    text: [
      'You should understand what is being built and why. Requirements, scope, reviews, testing and delivery expectations are discussed throughout the project.',
    ],
  },
  {
    title: 'Clear Software Ownership',
    text: ['You own the software we build for you.'],
  },
  {
    title: 'Connected Software Capabilities',
    text: [
      {
        before:
          'A wallet may need to work with a wider digital product, including APIs, business applications, decentralised applications and blockchain services. Our wider ',
        label: 'Blockchain & Web3 Development Services',
        after: ' cover these related requirements',
        href: PARENT,
      },
      {
        before: 'For businesses building digital asset marketplaces, our ',
        label: 'NFT Marketplace Development service',
        after: ' covers related marketplace application requirements',
        href: `${PARENT}/nft-marketplace-development`,
      },
    ],
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: [
      'We discuss your business model, intended users, wallet application type, supported assets, networks, integrations and essential features. We use this information to define the initial scope.',
    ],
  },
  {
    title: '2. Wallet Architecture and Planning',
    text: [
      'We define the application components, blockchain connectivity, transaction workflows and external dependencies. We also identify the security and integration requirements that affect the design.',
    ],
  },
  {
    title: '3. UX/UI Design',
    text: [
      "We plan the wallet's main user journeys, including onboarding, wallet connection, asset views, sending and receiving, transaction approval and status updates. The designs are reviewed before implementation.",
    ],
  },
  {
    title: '4. Application Development',
    text: [
      'We develop the agreed wallet components, which may include the frontend, backend, blockchain connections, APIs and required integrations. Progress is reviewed against the agreed scope.',
    ],
  },
  {
    title: '5. Testing and Review',
    text: [
      'We test application functionality, transaction workflows, integrations, error handling and relevant security controls. Issues identified during testing are addressed before release.',
    ],
  },
  {
    title: '6. Deployment and Handover',
    text: [
      'We prepare the application for the agreed deployment environment and provide the relevant source code, documentation and handover information included in the project scope.',
    ],
  },
  {
    title: '7. Ongoing Support',
    text: [
      'After delivery, further maintenance and improvements can be agreed according to your support requirements, application dependencies and planned updates.',
    ],
  },
];

const experience = ['200+ Projects', '50+ Clients', '10+ Years', '12+ Industries'];

const caseStudyRequirements = [
  'Digital asset custody and trading.',
  'AML and KYC processes.',
  'Travel Rule requirements.',
  'Multi-signature custody.',
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const listClass =
  'mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent';

function H2({ children }) {
  return (
    <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
  );
}

function P({ children, className = '' }) {
  return <p className={`mt-5 font-body text-lg leading-8 text-slate-600 ${className}`}>{children}</p>;
}

function Blocks({ blocks = [], className = 'mt-4 text-base md:text-lg' }) {
  return blocks.map((block) => (
    <p key={block.href ?? block} className={`font-body leading-7 text-slate-600 ${className}`}>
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

export default function CryptoWalletDevelopmentPage() {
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
              Crypto Wallet Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build a crypto wallet that fits your business, users and digital asset requirements. Clickmasters
              provides crypto wallet development services for UK businesses, covering wallet architecture, application
              development, blockchain integration, transaction workflows and testing.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              What we offer is wallet app development, compatible wallet connection, transaction signing flows and
              integration with your other systems. Users keep control of their wallets and private keys.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a wallet application, compatible wallet connections or a multi-chain Web3 wallet, the
              right design starts with clear decisions about supported networks, transaction signing, integrations and
              user experience. We help turn those requirements into a practical software product.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              From an initial wallet MVP to a larger digital asset platform, we can help define the scope and build
              the required application components.
            </p>
            <div className="mt-8 space-y-1 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              <p>Discuss your crypto wallet project:</p>
              <p>
                <a href={`mailto:${EMAIL}`} className={heroLinkClass}>
                  {EMAIL}
                </a>
              </p>
              <p>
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
              Clickmasters is a software development company providing custom software, mobile applications, blockchain
              solutions and Web3 development for businesses. We combine product planning, application engineering and
              blockchain integration to help turn business requirements into working software.
            </P>
            <P>Our experience includes:</P>
            <ul className={listClass}>
              {experience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <P>
              We approach crypto wallet development as a complete software project. This means considering how users
              connect their wallets, how transactions are authorised, how blockchain networks connect to the
              application and how the product will be maintained after launch.
            </P>
            <P>
              Our wider{' '}
              <Link href={`${SITE}/software-development`} className={linkClass}>
                Software Development services
              </Link>{' '}
              support businesses with connected application requirements
            </P>
            <P>
              As a crypto wallet development company, we plan wallet applications around the business model, supported
              networks and user journeys.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Crypto Wallet Development Services</H2>
          <P className="max-w-5xl">
            We develop crypto wallet applications around the required features, supported networks, user journeys and
            business operations. The scope can include the following services.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Blocks blocks={s.intro} />
                <ul className={listClass}>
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
          <H2>Why Choose Clickmasters for Crypto Wallet Development?</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                <Blocks blocks={r.text} className="mt-3 text-base" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Crypto Wallet Development Process</H2>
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
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">
              Crypto Asset Platform — Digital Asset Custody and Trading
            </h3>
            <Blocks
              blocks={[
                'Clickmasters has delivered a digital asset custody and trading platform for an FCA-registered UK cryptoasset business.',
                'The project involved requirements relating to:',
              ]}
            />
            <ul className={listClass}>
              {caseStudyRequirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Blocks
              blocks={[
                {
                  label: 'View the project',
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
          <H2>Crypto Wallet Development FAQs</H2>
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

      {/* Closing contact details */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative text-center`}>
          <p className="mx-auto max-w-3xl font-heading text-xl md:text-2xl font-semibold leading-8 text-white">
            Discuss your crypto wallet project with Clickmasters.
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
