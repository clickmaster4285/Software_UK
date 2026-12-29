// Single source of truth for homepage ("/") copy.
// Used by the home sections AND the homepage JSON-LD, so visible text and schema stay in sync.

export const CONTACT = {
  phoneDisplay: "+44 7988 576086",
  phoneHref: "tel:+447988576086",
  email: "sales@clickmasterssoftwaredevelopmentcompany.co.uk",
  website: "https://clickmasterssoftwaredevelopmentcompany.co.uk/",
  location: "London, United Kingdom",
};

export const HOME_SEO = {
  title: "Software Development Company UK | Clickmasters",
  description:
    "Looking for a software development company in the UK? Clickmasters builds custom software, web and mobile apps, AI solutions and SaaS products for UK businesses.",
};

export const homeServices = [
  {
    key: "custom-software-development",
    title: "Custom Software Development",
    href: "/software-development",
    icon: "Code2",
    description:
      "We build custom business software around the way your business works. This can include CRMs, ERPs, booking systems, quoting tools, workflow automation and reporting dashboards. We start with your processes and requirements, then design, build, test and launch the software with your team. It is for startups, SMEs and mid-market organisations across the UK whose spreadsheets, manual work and separate subscriptions are slowing them down. You get software you own, built for your workflows, with security and UK GDPR handled from the start.",
  },
  {
    key: "web-development",
    title: "Web Development",
    href: "/web-development",
    icon: "Globe2",
    description:
      "As a web development company chosen by UK businesses, we build secure, rapid, browser-based applications and client portals using React, Next.js, Node.js, .NET, and Python, selecting the technology stack that best fits your team's needs and long-term support requirements.",
  },
  {
    key: "mobile-app-development",
    title: "Mobile App Development",
    href: "/mobile-development/mobile-app-development",
    icon: "Smartphone",
    description:
      "Our mobile app development services for UK businesses include both iOS and Android apps, which can be built natively using Swift or Kotlin or cross-platform using React Native or Flutter. We tell you honestly which approach fits your budget and audience.",
  },
  {
    key: "ai-software-development",
    title: "AI Software Development",
    href: "/artificial-intelligence-ai",
    icon: "BrainCircuit",
    description:
      "Our AI software services for UK businesses include document processing, internal knowledge assistants, customer service automation, and predictive analytics. We design for data protection first, including where your data is processed and when a Data Protection Impact Assessment (DPIA) is needed.",
  },
  {
    key: "cloud-devops",
    title: "Cloud and DevOps",
    href: "/cloud-and-devops",
    icon: "Cloud",
    description:
      "Architecture, migration and managed hosting on AWS (London region), Microsoft Azure (UK South and UK West) and Google Cloud (London). That lets you keep personal data in the UK where needed.",
  },
  {
    key: "data-services",
    title: "Data Services",
    href: "/data-services",
    icon: "Database",
    description:
      "Our data services include data integration, database development, data processing, data warehousing, reporting systems, and business intelligence. For organisations using several applications, data integration helps establish more consistent information flows.",
  },
  {
    key: "ui-ux-design",
    title: "UI/UX Design",
    href: "/design-ui-ux",
    icon: "Palette",
    description:
      "Our UI/UX design services create clear, consistent interfaces and user experiences for websites, mobile apps and software products.",
  },
  {
    key: "machine-learning",
    title: "Machine Learning Development",
    href: "/machine-learning-ml",
    icon: "ChartNetwork",
    description:
      "Our machine learning development services include custom ML models, predictive analytics, software integration and deployment.",
  },
  {
    key: "nlp-computer-vision",
    title: "NLP and Computer Vision",
    href: "/nlp-computer-vision",
    icon: "ScanEye",
    description:
      "Our NLP and computer vision development services include document processing, chatbots, image analysis and video analytics.",
  },
  {
    key: "cybersecurity",
    title: "Cybersecurity Services",
    href: "/cybersecurity",
    icon: "ShieldCheck",
    description:
      "Our cybersecurity services are for UK businesses that need stronger network, endpoint, email and data protection.",
  },
  {
    key: "testing-and-qa",
    title: "Software Testing and QA",
    href: "/testing-and-qa",
    icon: "ClipboardCheck",
    description:
      "Our software testing and QA services include manual, automated, API, performance and mobile testing.",
  },
  {
    key: "blockchain-web3",
    title: "Blockchain & Web3",
    href: "/blockchain-and-web3",
    icon: "Layers",
    description:
      "Our blockchain and Web3 development services include smart contracts, dApps, NFT marketplaces, tokenisation and enterprise blockchain.",
  },
];

export const lifecycleSteps = [
  { title: "Discovery", text: "Involves understanding the problem, users, data, and constraints before any quotes are provided." },
  { title: "UX/UI design", text: "Wireframes and clickable prototypes you can test with real users." },
  { title: "Engineering", text: "Front-end, back-end, APIs, databases and cloud infrastructure." },
  { title: "Quality assurance", text: "Automated and manual testing, security testing, accessibility checks." },
  { title: "Deployment", text: "CI/CD pipelines, UK-region cloud hosting, monitoring." },
  { title: "Support and maintenance", text: "Bug fixes, security patches, dependency updates and new features." },
];

export const chooseCriteria = [
  {
    title: "Match the services to your project",
    text: "Start by identifying whether the company offers the specific development services your project requires. SaaS development commissioned by UK businesses typically requires frontend development, backend development, database architecture, API integration, cloud infrastructure, authentication and permissions, and security testing. A company that offers only website design may not be suitable for a complex software product.",
  },
  {
    title: "Look for evidence, not adjectives",
    text: "Look for evidence that the development company understands projects similar to yours. Relevant evidence may include published case studies, demonstrations of completed applications, technical explanations, product documentation, verifiable client feedback and examples of comparable functionality. Do not rely exclusively on statements such as \"experienced\", \"trusted\", or \"industry-leading\". Ask specific questions about the work performed and the problems addressed.",
  },
  {
    title: "Agree IP and source code ownership",
    text: "Clarify intellectual property and source code ownership before any development agreement is signed. The business should understand who owns the resulting software, what rights it receives, who controls the repository and hosting accounts, and what documentation will be handed over. A clear agreement reduces the risk of disputes later.",
  },
  {
    title: "Ask what happens after launch",
    text: "Ask what happens after the application is deployed. Some projects require occasional updates, while others depend on ongoing maintenance and monitoring. The agreement should explain support availability, response expectations, bug-fixing responsibilities, security updates and maintenance arrangements. The cheapest initial proposal is not necessarily the most economical option over the lifetime of the software.",
  },
];

export const whyChoose = [
  { icon: "Target", title: "Business-First Thinking", text: "We start with what the software needs to achieve before deciding how it should be built." },
  { icon: "Puzzle", title: "Built Around Your Requirements", text: "Every project has different users, objectives and technical needs. We shape the solution around them." },
  { icon: "KeyRound", title: "You Own Everything We Build", text: "Our agreements set out the transfer of project-specific intellectual property rights to you, subject to agreed terms and applicable third-party licences." },
  { icon: "MessagesSquare", title: "Clear Collaboration", text: "We keep priorities, requirements and development stages understandable so you remain connected to the project." },
  { icon: "TrendingUp", title: "Designed to Evolve", text: "We consider how your software may need to support more users, functionality, integrations and opportunities over time." },
  { icon: "LifeBuoy", title: "Support Beyond Launch", text: "Software can continue to evolve through maintenance, optimisation, new features and further development." },
];

export const selectedWork = [
  {
    title: "AI-Powered Document Intelligence",
    client: "UK Law Firm",
    sector: "LegalTech",
    text: "An AI document system for a UK law firm with 180 fee earners. It helps with document review.",
    href: "/case-studies/ai-document-intelligence-law-firm",
  },
  {
    title: "Open Banking AISP Platform",
    client: "UK FinTech Startup",
    sector: "FinTech",
    text: "A platform that connects several banks in one place for an FCA-authorised startup.",
    href: "/case-studies/open-banking-aisp-platform-fintech",
  },
  {
    title: "GovTech Housing Benefits Digital Service",
    client: "UK Local Authority",
    sector: "GovTech",
    text: "A digital service that handles 42,000 housing benefit claims a year.",
    href: "/case-studies/govtech-housing-benefits-digital-service",
  },
  {
    title: "MedTech AI Wound Assessment Platform",
    client: "UK Community Nursing",
    sector: "MedTech",
    text: "An AI wound assessment app for an NHS Community Trust serving 84,000 patients.",
    href: "/case-studies/medtech-ai-wound-assessment-community",
  },
];

export const processSteps = [
  { title: "Discovery", text: "Stakeholder workshops, user research, technical audit of existing systems, and risk and compliance review." },
  { title: "UX and UI Design", text: "Wireframes and clickable prototypes tested with real users before development begins." },
  { title: "Agile Development", text: "Working software is demonstrated every two weeks in sprints. You set the priorities and see progress for yourself." },
  { title: "Quality Assurance", text: "Automated tests, code review on every change, security testing and accessibility testing against WCAG 2.2 AA." },
  { title: "Launch", text: "Staged deployment, monitoring, rollback plans and user training." },
  { title: "Support and Continuous Improvement", text: "We provide security updates, performance monitoring, and the implementation of new features." },
];

export const technologies = [
  "React", "Next.js", "Node.js", "Python", ".NET", "Java", "Flutter", "React Native", "AWS", "Microsoft Azure",
];

export const securityControls = [
  "UK GDPR & Data Protection Act 2018",
  "Data protection by design",
  "Role-based access",
  "Encryption in transit and at rest",
  "Audit logs",
  "Data retention and deletion rules",
  "OWASP Top 10 testing before launch",
  "WCAG 2.2 AA design and testing",
];

export const startingPrices = [
  { service: "MVP Development", price: "£8,000" },
  { service: "Custom Application Development", price: "£25,000" },
  { service: "Enterprise Platform Development", price: "£60,000" },
];

export const costDrivers = [
  { title: "User roles and workflows", text: "Every type of user adds screens, permissions and testing." },
  { title: "Required integrations", text: "Each third-party system adds build and testing time, especially older ones without modern APIs." },
  { title: "Compliance and security needs", text: "Regulated sectors need extra documentation, assurance and testing." },
  { title: "Choice of platforms", text: "Whether the software is web only or also includes iOS and Android apps." },
  { title: "Data migration", text: "Moving years of data out of old systems is often underestimated." },
  { title: "Team location and seniority", text: "The location and seniority of the team working on your project." },
];

export const homeFaqs = [
  {
    question: "What does a software development company in the UK do?",
    answer:
      "It designs, builds, tests and maintains custom software for businesses, such as web applications, mobile apps, internal systems and integrations. It also handles UK-specific requirements like UK GDPR compliance, UK data hosting and contracts under English law.",
  },
  {
    question: "How much does it cost to hire a software development company in the UK?",
    answer:
      "Clickmasters' starting prices are: MVP development from £8,000, custom application development from £25,000, and enterprise platform development from £60,000. The discovery phase is paid, but if you go ahead with development, the discovery fee is adjusted against the project cost.",
  },
  {
    question: "How long does it take to develop custom software?",
    answer:
      "Typically 3–6 months for a first release of a business system and 8–16 weeks for an MVP. Larger platforms are delivered in phases over 6–12 months or more.",
  },
  {
    question: "Who owns the source code?",
    answer:
      "You do. Our agreements set out the transfer of project-specific intellectual property rights to you, subject to agreed terms and applicable third-party licences.",
  },
  {
    question: "Is bespoke software better than off-the-shelf software?",
    answer:
      "Not always. Off-the-shelf works well when your processes are standard. Bespoke software makes sense when your workflows give you a competitive edge, when you are paying for several tools that do not talk to each other, or when licence costs keep growing with your headcount.",
  },
  {
    question: "Can I find a software development company near me?",
    answer:
      "Yes. If you are searching for a software development company near you, Clickmasters works with businesses across England, Scotland, Wales and Northern Ireland. Workshops happen in person in London or remotely, whichever suits you.",
  },
  {
    question: "Do you build AI software?",
    answer:
      "Yes. We build practical AI features such as document processing, knowledge assistants and automation, designed around UK GDPR, with DPIAs where needed and clear controls on how your data is used by AI models.",
  },
  {
    question: "What support do you provide after launch?",
    answer:
      "Support options are agreed upon before launch. After launch, support can cover security patches, monitoring, bug fixes and improvements.",
  },
];

// Homepage JSON-LD @graph (as supplied with the homepage copy).
const SITE = "https://clickmasterssoftwaredevelopmentcompany.co.uk";

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": `${SITE}/#organization`,
      "@type": "Organization",
      address: {
        "@type": "PostalAddress",
        addressCountry: "GB",
        addressLocality: "London",
      },
      description:
        "Clickmasters is a London-based software development company. We design, build and support bespoke software for UK businesses: web applications, mobile apps, AI-powered tools, system integrations and upgrades to older systems.",
      email: CONTACT.email,
      name: "Clickmasters",
      telephone: CONTACT.phoneDisplay,
      url: `${SITE}/`,
    },
    {
      "@id": `${SITE}/#website`,
      "@type": "WebSite",
      name: "Clickmasters",
      publisher: { "@id": `${SITE}/#organization` },
      url: `${SITE}/`,
    },
    {
      "@id": `${SITE}/#faq`,
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((f) => ({
        "@type": "Question",
        acceptedAnswer: { "@type": "Answer", text: f.answer },
        name: f.question,
      })),
    },
    ...homeServices.map((s) => ({
      "@id": `${SITE}/#${s.key}`,
      "@type": "Service",
      name: s.title,
      provider: { "@id": `${SITE}/#organization` },
      serviceType: s.title,
    })),
  ],
};
