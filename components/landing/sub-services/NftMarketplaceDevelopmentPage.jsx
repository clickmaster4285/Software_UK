// components/landing/sub-services/NftMarketplaceDevelopmentPage.jsx
// Dedicated content for /blockchain-and-web3/nft-marketplace-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Numbering restarts at 1 in each section: services 1-8, process 1-6, FAQs 1-8.
// Links: only the URLs from the brief, each linked once.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const NFT_MARKETPLACE_DEVELOPMENT_SLUG = 'nft-marketplace-development';
export const NFT_MARKETPLACE_DEVELOPMENT_META_TITLE = 'NFT Marketplace Development Services UK | Clickmasters';
export const NFT_MARKETPLACE_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides NFT marketplace development services for UK businesses, including custom NFT marketplaces for art, music, ticketing and fashion, with minting, listing and wallet integration.';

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
    question: 'How much does NFT marketplace development cost?',
    answer: [
      "The NFT marketplace development cost depends on the platform's features, blockchain networks, smart contract requirements, user interface, integrations and administration tools. A focused MVP will have a different scope from a marketplace with multiple networks, auctions and advanced trading features. We assess the requirements before preparing a project estimate.",
      'Projects typically start from £20,000 to £40,000 and take around 10 to 16 weeks for a marketplace MVP with minting, listing and fixed-price sales. Final price and timeline depend on your project requirements, features and integrations. Independent security audits, network fees, third-party services and VAT are charged separately where they apply.',
      'Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    question: 'How long does it take to develop an NFT marketplace?',
    answer: [
      'Delivery time depends on the project scope, technical complexity, integrations and testing requirements. A marketplace with basic listing and purchasing features will require a different level of work from one with multiple networks, custom auction rules and complex administration workflows. We establish a realistic schedule after discovery and planning.',
    ],
  },
  {
    question: 'What features should a custom NFT marketplace include?',
    answer: [
      'Common features include creator profiles, NFT minting, collections, listings, buying and selling, search, filters, wallet connections and transaction history. Depending on the business model, the platform may also need auctions, royalties, marketplace fees, moderation and admin reporting.',
    ],
  },
  {
    question: 'Which blockchain networks can an NFT marketplace support?',
    answer: [
      'The choice depends on the target users, transaction requirements and product design. Our network experience includes Ethereum, EVM-compatible networks, Polygon, BNB Chain and Solana. We help assess the appropriate option during technical planning. NFT marketplaces built on Polygon, Ethereum and BNB Chain each have different integration requirements.',
    ],
  },
  {
    question: 'Can an NFT marketplace support minting, auctions and secondary sales?',
    answer: [
      'Yes. These features can be included when they are part of the agreed project scope. Minting creates NFTs, auctions allow users to bid under defined rules, and secondary sales allow existing owners to list assets for resale. Each workflow requires suitable application and contract logic.',
    ],
  },
  {
    question: 'Can you develop an NFT marketplace for music, art, fashion or ticketing?',
    answer: [
      'Yes. A custom platform can be planned around different digital asset categories, including artwork, music-related assets, fashion collectibles and token-based tickets. Each marketplace needs suitable asset information, user journeys, transaction rules and any required licensing or access arrangements.',
    ],
  },
  {
    question: 'How do you test and secure an NFT marketplace?',
    answer: [
      'Testing can cover smart contract behaviour, transaction flows, APIs, user permissions and application functionality. The scope should also consider failed transactions, invalid inputs and administration access. Internal testing does not replace an independent specialist security audit, which should be considered for contracts handling valuable assets.',
    ],
  },
  {
    question: 'Does an NFT marketplace need FCA registration in the UK?',
    answer: [
      "Not every NFT marketplace automatically requires FCA registration. Requirements depend on the assets, services and activities involved. Certain cryptoasset activities may fall within the UK's Money Laundering Regulations, while qualifying cryptoasset promotions may be subject to separate financial promotion rules. Businesses should obtain specialist legal and regulatory advice before launch.",
    ],
  },
];

export const nftMarketplaceDevelopmentFaqSchemaItems = faqs.map(({ question, answer }) => ({
  question,
  answer: answer.join(' '),
}));

// Each service: intro blocks, bullets, closing blocks. A block is a plain
// paragraph (string) or a paragraph with one link ({ before, label, href }).
const services = [
  {
    title: '1. Custom NFT Marketplace Development',
    intro: [
      'Our custom NFT marketplace development service helps businesses create platforms for specific digital assets, audiences and trading models. The marketplace can be planned around your brand, business rules and required features.',
      'Development can include:',
    ],
    items: [
      'Custom marketplace interfaces for desktop and mobile browsers.',
      'Creator, seller and buyer profiles.',
      'NFT collections and individual asset pages.',
      'Listing, purchasing and ownership display.',
      'Search, categories, filters and sorting.',
      'Admin tools for managing marketplace activity.',
    ],
    outro: [
      'A custom NFT marketplace can support different business models, including digital collectibles, artwork, music-related assets and other suitable tokenised products.',
      {
        before: 'For wider blockchain requirements, see our ',
        label: 'Blockchain Development services',
        href: `${PARENT}/blockchain-development`,
      },
    ],
  },
  {
    title: '2. NFT Art Marketplace Development',
    intro: [
      'An NFT art marketplace needs tools that help artists publish collections and allow buyers to explore digital artwork. We can develop these features around the needs of creators, collectors and marketplace operators.',
      'Features can include:',
    ],
    items: [
      'Artist and creator profiles.',
      'Digital artwork listings and collection pages.',
      'NFT minting and asset information workflows.',
      'Artwork categories and search filters.',
      'Fixed-price sales and auction functionality.',
      'Purchase and ownership history.',
    ],
    outro: [
      'The platform can be designed to display artwork clearly while providing the transaction features required by the marketplace.',
    ],
  },
  {
    title: '3. NFT Music Marketplace Development',
    intro: [
      'An NFT music marketplace needs workflows for presenting music-related digital assets, managing creator information and supporting purchases. We can develop marketplace functionality for businesses planning to offer music NFTs and related digital collectibles.',
      'Depending on the project, this can include:',
    ],
    items: [
      'Music creator and artist profiles.',
      'Music NFT listings and collection pages.',
      'Audio previews and associated media information.',
      'Minting and sales workflows.',
      'Marketplace search and discovery.',
      'Agreed royalty and fee logic.',
    ],
    outro: [
      "We can scope your NFT music marketplace around the platform's intended use. Music rights, licensing, distribution permissions and the rights transferred to buyers must be clearly defined by the business and its legal advisers.",
    ],
  },
  {
    title: '4. NFT Ticketing Marketplace Development',
    intro: [
      'An NFT ticketing marketplace can use blockchain-based tokens to represent tickets or access rights. The application needs to make ticket information and ownership status clear to users.',
      'Possible features include:',
    ],
    items: [
      'Event and ticket listings.',
      'Ticket collection and purchase workflows.',
      'Token-based ticket records.',
      'Ownership and transfer status.',
      'Event information and user accounts.',
      'Administrative tools for managing listings and activity.',
    ],
    outro: [
      'The ticketing rules, transfer conditions and admission process must be agreed as part of the project. A ticket NFT does not automatically provide access control or prevent unauthorised resale without suitable supporting systems.',
    ],
  },
  {
    title: '5. NFT Fashion Marketplace Development',
    intro: [
      'An NFT fashion marketplace can bring digital fashion assets, collectibles and related products into a searchable platform. We can develop the marketplace features needed to present these assets and support agreed buying and selling workflows.',
      'These may include:',
    ],
    items: [
      'Fashion brand and creator profiles.',
      'Digital fashion collections.',
      'Asset descriptions and media galleries.',
      'NFT listings and purchases.',
      'Collection filters and search.',
      'Marketplace administration features.',
    ],
    outro: [
      'The platform can be planned around digital fashion products, collectibles or other suitable assets, depending on the business model.',
    ],
  },
  {
    title: '6. NFT Marketplace App Development',
    intro: [
      'An NFT marketplace app gives users a way to browse collections, view listings and interact with marketplace features through a mobile-friendly experience. The application requirements depend on whether you need a responsive web application or a separate mobile product.',
      'Development can cover:',
    ],
    items: [
      'Mobile-friendly marketplace interfaces.',
      'User profiles and collection browsing.',
      'NFT details and listing information.',
      'Compatible wallet connection, including WalletConnect where suitable.',
      'Transaction signing and status displays.',
      'API connections with marketplace services.',
    ],
    outro: [
      "When we develop an NFT marketplace app, we focus on making important actions clear and accessible. The app's supported networks and wallet integrations are defined during project planning.",
      {
        before: 'Where wallet functionality is the main requirement, see our ',
        label: 'Crypto Wallet Development services',
        href: `${PARENT}/crypto-wallet-development`,
      },
    ],
  },
  {
    title: '7. Multi-Network and Cross-Chain NFT Marketplace Development',
    intro: [
      'Businesses may want to support users across more than one blockchain network. A cross-chain NFT marketplace requires careful planning of network integrations, asset information and transaction workflows.',
      'Our network experience includes Ethereum, EVM-compatible networks, Polygon, BNB Chain and Solana. Depending on the requirements, marketplace development can include:',
    ],
    items: [
      'Integration with selected blockchain networks.',
      'Network selection and transaction workflows.',
      'Smart contract functionality for supported networks.',
      'NFT ownership and transaction data.',
      'Marketplace interfaces for supported assets.',
      'Blockchain indexing using The Graph where suitable.',
    ],
    outro: [
      'Supporting multiple networks does not automatically make NFTs transferable between them. Cross-chain transfers or bridging require additional architecture and integrations and must be assessed separately.',
      {
        before: 'For wider decentralised application requirements, see our ',
        label: 'dApp Development services',
        href: `${PARENT}/dapp-development`,
      },
    ],
  },
  {
    title: '8. NFT Marketplace Smart Contracts, APIs and Maintenance',
    intro: [
      "Smart contracts and application services support the marketplace's agreed business rules. We develop the required functionality and integrations as part of the wider NFT marketplace project.",
      'The scope can include:',
    ],
    items: [
      'Smart contract development using Solidity or Rust, where appropriate.',
      'ERC-721 and ERC-1155 NFT contracts on EVM-compatible networks.',
      'ERC-2981 royalty information support where required.',
      'OpenZeppelin contract libraries, with contract testing in Foundry or Hardhat, where appropriate.',
      'NFT metadata and file storage using IPFS or Arweave.',
      'Solana programme development using Anchor, where required.',
      'Marketplace APIs and third-party integrations.',
      'Transaction and fee logic.',
      'Functional, API and integration testing.',
      'Admin tools, bug fixes and agreed maintenance.',
    ],
    outro: [
      "The final architecture depends on the marketplace's features, selected networks and operational requirements.",
      {
        before: 'For contract-specific engineering, see our ',
        label: 'Smart Contract Development services',
        href: `${PARENT}/smart-contract-development`,
      },
    ],
  },
];

const reasons = [
  {
    title: 'Experience Across Software Projects',
    text: [
      'Our experience across 200+ projects, 50+ clients and 12+ industries gives us a broad software development background. We use this experience to understand the wider application requirements behind an NFT marketplace, not just its blockchain components.',
    ],
  },
  {
    title: 'Development Around Your Business Model',
    text: [
      'A music marketplace has different requirements from an art, fashion or ticketing platform. We plan the features, user journeys and integrations around the assets you offer and the people who will use the marketplace.',
    ],
  },
  {
    title: 'Technology Based on Project Requirements',
    text: [
      "The right technology depends on the marketplace's users, transactions and network requirements. We work with Solidity, Rust, Anchor, React, Next.js, ethers.js, viem and The Graph where they fit the project.",
    ],
  },
  {
    title: 'Clear Project Scope',
    text: [
      'Marketplace requirements can grow as new features and integrations are considered. We help define the initial scope, prioritise essential functionality and identify technical dependencies before development begins.',
    ],
  },
  {
    title: 'Focus on the User Experience',
    text: [
      'Wallet connections, network selection and blockchain transactions can be unfamiliar to some users. We consider these steps as part of the product experience, with clear interfaces and useful transaction status information.',
    ],
  },
  {
    title: 'Software Ownership',
    text: ['You own the software we build for you.'],
  },
  {
    title: 'Communication and Ongoing Support',
    text: [
      "You can discuss requirements, review development progress and raise questions throughout the project. After launch, maintenance, updates and additional development can be agreed based on your platform's needs.",
      {
        before: 'For wider application requirements, explore our ',
        label: 'Software Development services',
        href: `${SITE}/software-development`,
      },
    ],
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: [
      'We discuss your business model, target users, digital assets, marketplace features and preferred blockchain networks. We also identify third-party integrations and technical requirements.',
    ],
  },
  {
    title: '2. Architecture and Planning',
    text: [
      'We plan the frontend, backend, smart contracts, blockchain connections, data flows and administration features. This stage helps define the project scope and development priorities.',
    ],
  },
  {
    title: '3. UI/UX Design',
    text: [
      'We plan the main user journeys and create the interface structure for creators, buyers and administrators. The design covers browsing collections, viewing assets, connecting wallets and completing transactions.',
    ],
  },
  {
    title: '4. Development and Integration',
    text: [
      'We develop the agreed application features, smart contracts and integrations. The work is reviewed against the project requirements as the marketplace takes shape.',
    ],
  },
  {
    title: '5. Testing and Review',
    text: [
      'We test the main user journeys, application behaviour, APIs and agreed blockchain interactions. We address identified issues and review the platform before deployment. Independent security audits can be arranged separately where required.',
    ],
  },
  {
    title: '6. Deployment and Ongoing Development',
    text: [
      'We prepare the agreed production release and support the deployment process. After launch, maintenance, updates and additional features can be planned according to your business needs.',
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
        </>
      )}
    </p>
  ));
}

function ContactLines() {
  return (
    <>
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
    </>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function NftMarketplaceDevelopmentPage() {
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
              NFT Marketplace Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build an NFT marketplace around your business model, users and digital assets. Clickmasters provides NFT
              marketplace development services for businesses that want to create, launch or improve a custom platform
              for minting, listing, buying and selling NFTs.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our NFT marketplace development work covers the application, blockchain connections, smart contracts,
              user experience and administration features needed to operate a marketplace. Whether you are planning an
              NFT art platform, a music marketplace, a digital ticketing solution or a marketplace for fashion
              collectibles, we can help you define and develop the required software.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              A successful marketplace needs more than smart contracts. It also needs clear user journeys, reliable
              blockchain integrations, accurate asset information, search and discovery features, and tools to manage
              daily operations.
            </p>
            <p className="mt-8 font-heading text-lg md:text-xl font-semibold leading-8 text-white">
              Discuss your NFT marketplace project with our team and explore the right development approach for your
              requirements.
            </p>
            <div className="mt-3 space-y-1 font-body text-lg leading-8 text-white/85">
              <ContactLines />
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
              Clickmasters is a software development company providing custom software solutions to businesses across
              the UK. We bring over 10 years of experience across 200+ projects, 50+ clients and 12+ industries.
            </P>
            <P>
              Our capabilities include blockchain applications, web platforms, APIs and software integrations. We work
              with technologies such as Solidity, Rust, Anchor, React, Next.js, ethers.js, viem and The Graph. Our
              network experience includes Ethereum, EVM-compatible networks, Polygon, BNB Chain and Solana.
            </P>
            <P>
              As an NFT marketplace development company, we consider both the blockchain components and the application
              around them. This includes how creators publish assets, how buyers discover collections and how
              transactions are managed. We plan the software around your marketplace model rather than relying on a
              fixed feature package.
            </P>
            <P>
              Explore our wider{' '}
              <Link href={PARENT} className={linkClass}>
                Blockchain & Web3 Development Services
              </Link>
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our NFT Marketplace Development Services</H2>
          <P className="max-w-5xl">
            We develop custom NFT marketplace software based on your product requirements, target users and business
            model. The scope can include the following services.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                <Blocks blocks={s.intro} />
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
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
          <H2>Why Choose Clickmasters?</H2>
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
          <H2>Our NFT Marketplace Development Process</H2>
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

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>NFT Marketplace Development FAQs</H2>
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
            Discuss your NFT marketplace project with Clickmasters.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            <ContactLines />
          </div>
        </div>
      </section>
    </main>
  );
}
