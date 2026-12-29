// data/service-card-links.js
// Extra sub-service cards for ServiceHubLinks, keyed by parent page path.
// Kept apart from data/service-hubs.js on purpose: a page listed there also gets
// a different breadcrumb, share image and footer. Pages here only get a card.
//
// Sub-services already linked in a parent page's own copy are left out, so each
// one is linked once: /web-development/web-application-development,
// /machine-learning-ml/deep-learning-solutions and all of /testing-and-qa.
// Use final URLs here, never ones that redirect (see redirects in next.config.mjs).
export const serviceCardLinks = {
  '/web-development': {
    name: 'Web Development',
    cards: [
      {
        href: '/web-development/website-development',
        name: 'Website Development Services',
        summary: 'Custom business and corporate websites.',
      },
      {
        href: '/web-development/progressive-web-app-development',
        name: 'Progressive Web App Development',
        summary: 'Web apps with offline access, push notifications and home-screen install.',
      },
      {
        href: '/web-development/headless-cms-development',
        name: 'Headless CMS Development',
        summary: 'Content platforms with API delivery and custom frontends.',
      },
      {
        href: '/web-development/jamstack-development',
        name: 'Jamstack Development',
        summary: 'Fast, flexible websites with modern frontends and APIs.',
      },
      {
        href: '/web-development/ecommerce-development',
        name: 'Ecommerce Development',
        summary: 'Custom online stores, including B2B and headless options.',
      },
      {
        href: '/web-development/headless-ecommerce',
        name: 'Headless Ecommerce Development',
        summary: 'Custom shopfronts, commerce integrations and flexible platforms.',
      },
      {
        href: '/web-development/shopify-development',
        name: 'Shopify Development',
        summary: 'Custom Shopify stores, themes and apps with integrations.',
      },
      {
        href: '/web-development/woocommerce-development',
        name: 'WooCommerce Development',
        summary: 'Custom WooCommerce stores, themes and plugins with integrations.',
      },
    ],
  },
  // /mobile-development redirects here, so this is the mobile parent page.
  '/mobile-development/mobile-app-development': {
    name: 'Mobile App Development',
    cards: [
      {
        href: '/mobile-development/android-app-development',
        name: 'Android App Development',
        summary: 'Mobile apps for users across Android devices.',
      },
      {
        href: '/mobile-development/ios-app-development',
        name: 'iOS App Development',
        summary: 'Mobile apps for iPhone and iPad users.',
      },
      {
        href: '/mobile-development/cross-platform-app-development',
        name: 'Cross-Platform App Development',
        summary: 'One app for both iOS and Android using a shared codebase.',
      },
      {
        href: '/mobile-development/flutter-app-development',
        name: 'Flutter App Development',
        summary: 'Responsive, cross-platform mobile apps built with Flutter.',
      },
      {
        href: '/mobile-development/react-native-development',
        name: 'React Native Development',
        summary: 'Cross-platform mobile apps built with React Native.',
      },
    ],
  },
  '/design-ui-ux': {
    name: 'UI/UX Design',
    cards: [
      {
        // Final URL of /design-ui-ux/ui-ux-design (301).
        href: '/design-ui-ux/software-ui-ux-design',
        name: 'UI/UX Design Services',
        summary: 'User-focused designs and prototypes for software and SaaS platforms.',
      },
      {
        href: '/design-ui-ux/product-design',
        name: 'Product Design',
        summary: 'Shape digital products and prepare software ideas for development.',
      },
      {
        href: '/design-ui-ux/web-design',
        name: 'Web Design',
        summary: 'Clear, responsive websites designed around your brand and audience.',
      },
      {
        href: '/design-ui-ux/mobile-app-design',
        name: 'Mobile App Design',
        summary: 'User-focused iOS and Android app experiences.',
      },
      {
        href: '/design-ui-ux/ux-research',
        name: 'UX Research',
        summary: 'User interviews, usability testing and journey mapping.',
      },
      {
        href: '/design-ui-ux/wireframing-prototyping',
        name: 'Wireframing and Prototyping',
        summary: 'Screen layouts, user flows and clickable prototypes.',
      },
      {
        href: '/design-ui-ux/design-systems',
        name: 'Design Systems',
        summary: 'Reusable components, design tokens and Figma libraries.',
      },
    ],
  },
  '/artificial-intelligence-ai': {
    name: 'Artificial Intelligence',
    cards: [
      {
        href: '/artificial-intelligence-ai/generative-ai-solutions',
        name: 'Generative AI Solutions',
        summary: 'Custom generative AI, including LLM applications and RAG systems.',
      },
      {
        href: '/artificial-intelligence-ai/ai-chatbot-development',
        name: 'AI Chatbot Development',
        summary: 'Chatbots for customer support, internal knowledge and workflows.',
      },
      {
        href: '/artificial-intelligence-ai/ai-agents-development',
        name: 'AI Agents Development',
        summary: 'AI agents that automate workflows and connect business systems.',
      },
      {
        href: '/artificial-intelligence-ai/ai-automation-systems',
        name: 'AI Automation Systems',
        summary: 'Automate document processing, workflows and repetitive tasks.',
      },
      {
        href: '/artificial-intelligence-ai/ai-integration-services',
        name: 'AI Integration Services',
        summary: 'Connect AI models and APIs with your existing software.',
      },
      {
        href: '/artificial-intelligence-ai/ai-model-development',
        name: 'AI Model Development',
        summary: 'Custom AI models, from development to deployment.',
      },
      {
        href: '/artificial-intelligence-ai/llm-applications-development',
        name: 'LLM Applications Development',
        summary: 'Custom language model applications and AI assistants.',
      },
    ],
  },
  '/machine-learning-ml': {
    name: 'Machine Learning',
    cards: [
      {
        href: '/machine-learning-ml/machine-learning-solutions',
        name: 'Machine Learning Solutions',
        summary: 'Machine learning systems tailored to your data.',
      },
    ],
  },
  '/data-services': {
    name: 'Data Services',
    cards: [
      {
        href: '/data-services/big-data-solutions',
        name: 'Big Data Solutions',
        summary: 'Infrastructure for processing data at large scale.',
      },
    ],
  },
  '/cloud-and-devops': {
    name: 'Cloud and DevOps',
    cards: [
      {
        href: '/cloud-and-devops/cloud-solutions',
        name: 'Cloud Solutions',
        summary: 'Cloud architecture and migration services.',
      },
    ],
  },
  '/cybersecurity': {
    name: 'Cybersecurity',
    cards: [
      {
        href: '/cybersecurity/security-audits',
        name: 'Security Audits',
        summary: 'Reviews of applications, cloud infrastructure, code and access controls.',
      },
      {
        href: '/cybersecurity/penetration-testing',
        name: 'Penetration Testing',
        summary: 'Testing for web applications, APIs, networks, cloud and mobile apps.',
      },
      {
        // Final URL of /cybersecurity/compliance-management (301).
        href: '/cybersecurity/cybersecurity-compliance-services',
        name: 'Compliance Management',
        summary: 'Identify compliance gaps and prepare for relevant standards and audits.',
      },
    ],
  },
  '/blockchain-and-web3': {
    name: 'Blockchain and Web3',
    // The link text is the card name only, exactly as supplied (lowercase).
    exactAnchor: true,
    cards: [
      {
        href: '/blockchain-and-web3/blockchain-development',
        name: 'blockchain development services',
        summary: 'Custom blockchain applications, tokens and business integrations.',
      },
      {
        href: '/blockchain-and-web3/smart-contract-development',
        name: 'smart contract development services',
        summary: 'Solidity and Solana contracts, from planning to testing and deployment.',
      },
      {
        href: '/blockchain-and-web3/dapp-development',
        name: 'dapp development services',
        summary: 'Decentralised applications with wallet, contract and API integration.',
      },
      {
        href: '/blockchain-and-web3/crypto-wallet-development',
        name: 'crypto wallet development services',
        summary: 'Wallet apps, compatible wallet connection and transaction signing flows.',
      },
      {
        href: '/blockchain-and-web3/nft-marketplace-development',
        name: 'nft marketplace development services',
        summary: 'Marketplaces for minting, listing, buying and selling NFTs.',
      },
    ],
  },
};
