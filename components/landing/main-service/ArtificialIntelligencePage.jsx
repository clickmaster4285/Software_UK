// components/landing/main-service/ArtificialIntelligencePage.jsx
// Dedicated content for /artificial-intelligence-ai (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const AI_META_TITLE = 'Artificial Intelligence Development Services UK | ClickMasters';
export const AI_META_DESCRIPTION =
  'ClickMasters provides artificial intelligence development services in the UK, building custom AI applications and integrations for UK businesses.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const artificialIntelligenceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai',
      name: 'Artificial Intelligence Development Services UK | ClickMasters',
      description:
        'ClickMasters provides artificial intelligence development services in the UK, building custom AI applications and integrations for UK businesses.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai#service',
      name: 'Artificial Intelligence Development Services',
      serviceType: 'Artificial Intelligence Development Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai',
      description:
        'ClickMasters provides artificial intelligence development services in the UK, building custom AI applications and integrations for UK businesses.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Artificial Intelligence Development Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom AI Application Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Integration Services' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI-Powered Business Tools' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Generative AI and Large Language Model Applications' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Retrieval-Augmented Generation (RAG)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Agents and Workflow Automation' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Machine Learning and Predictive Analytics' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai#breadcrumb',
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
          name: 'Artificial Intelligence Development Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/artificial-intelligence-ai#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What do artificial intelligence development services include?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'They can include planning, designing, building, integrating, testing and deploying software that uses AI. The work depends on your business problem, available data and the application you need.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do AI development services cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the project scope, data requirements, integrations, technical complexity and ongoing support. ClickMasters provides paid discovery. If development goes ahead, the discovery fee is adjusted against the project cost. We can discuss an estimate once we understand your requirements.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does custom AI development take?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is no fixed timeline for every AI project. A focused application feature may take less work than a system with complex data preparation, several integrations or a custom model. We can discuss the expected schedule once the project scope is clear.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can AI be integrated with existing business software?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, if your existing systems provide suitable ways to connect and the required access permissions are available. Depending on the application, this may involve APIs, databases or other approved connections. We assess compatibility and security before choosing an approach.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you test the accuracy of an AI application?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Testing depends on what the application needs to do. It may include using representative test data, checking expected answers, testing information retrieval, reviewing incorrect outputs and checking unusual situations. Human review may also be needed. Acceptance criteria should be agreed before release.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is business data protected in an AI application?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Protection depends on how the application is designed and which services it uses. We consider data access, permissions, storage, retention and third-party processing during planning. If personal data is processed, the relevant data protection requirements must also be considered.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between an AI proof of concept and a production application?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A proof of concept checks whether an idea is technically possible. A production application must also work for real users and address integrations, security, reliability, monitoring, maintenance and day-to-day business needs.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the software developed for an AI project?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You own the software we build for you. Ownership and usage rights are set out in the project contract. Third-party AI models, APIs, libraries and other licensed components may have separate terms, which should be reviewed before development.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const services = [
  {
    title: 'Custom AI Application Development',
    href: '/software-development/custom-software-development',
    intro: [
      'We build custom AI applications around specific business needs. These applications can include intelligent features in a new product or add new capabilities to software you already use.',
    ],
    lead: 'Depending on your requirements, an application may include:',
    items: [
      'AI features designed for specific user tasks.',
      'Simple interfaces that help people use those features.',
      'Connections to relevant business data and software.',
      'User permissions and access controls.',
      'Testing to check that the application works as expected.',
    ],
    outro: [
      'The goal is to make AI useful within your application. Adding a chatbot or automated feature is not enough unless it solves a real problem.',
    ],
  },
  {
    title: 'AI Integration Services',
    href: '/software-development/api-development-integration',
    intro: [
      'AI integration connects AI services with the software and workflows your business already uses. This can help reduce separate, disconnected processes and make useful information easier to access.',
    ],
    lead: 'Integration work may include:',
    items: [
      'Connecting AI services to existing applications through APIs.',
      'Linking business databases and information sources.',
      'Moving information between different systems.',
      'Managing user access and permissions.',
      'Handling errors and unavailable services.',
      'Testing connections before release.',
    ],
    outro: [
      'The right approach depends on your current software, available data, security needs and chosen AI service.',
    ],
  },
  {
    title: 'AI-Powered Business Tools',
    intro: [
      'AI-powered tools can help people review information, organise data and work with business content. Their value depends on the task, the quality of the information and how much human review is needed.',
    ],
    lead: 'Possible uses include:',
    items: [
      'Supporting document and information workflows.',
      'Helping staff find relevant business information.',
      'Assisting with repetitive tasks that involve information.',
      'Adding AI features to existing business applications.',
      'Giving staff information to support their decisions.',
    ],
    outro: [
      'We assess each use case before development. Not every repetitive task needs AI. Traditional software or rules-based automation may be simpler and more suitable.',
    ],
  },
  {
    title: 'Generative AI and Large Language Model Applications',
    intro: [
      'Generative AI can create or summarise content, answer questions and help people work with information. A business application can use an existing large language model (LLM) through an API, depending on the project requirements.',
    ],
    lead: 'A project may involve:',
    items: [
      'Choosing a suitable model for the task.',
      'Connecting the application to approved information sources.',
      'Setting up prompts and response formats.',
      'Testing responses with representative questions.',
      'Adding fallback options or human review where needed.',
    ],
    outro: [
      'If an application uses private business information, it is important to control which data the model can access and how relevant information is retrieved.',
    ],
  },
  {
    title: 'Retrieval-Augmented Generation (RAG)',
    intro: [
      'Retrieval-Augmented Generation (RAG) connects a language model to selected information sources. This allows its responses to use relevant business content. RAG can support internal knowledge tools and applications that work with documents.',
      'A RAG solution may include document preparation, text extraction, embeddings, vector search, information retrieval, response generation and relevance testing. Access permissions also matter. Users should only be able to retrieve information they are allowed to see.',
    ],
  },
  {
    title: 'AI Agents and Workflow Automation',
    intro: [
      'AI agents can use connected tools and systems to complete defined tasks. Unlike a basic chatbot, an agent can take actions within an approved business workflow.',
    ],
    lead: 'A responsible implementation should define:',
    items: [
      'Which tasks the agent can perform.',
      'Which systems and information it can access.',
      'Which actions need human approval.',
      'What happens if a task fails or information is unclear.',
      'How actions and important decisions are recorded.',
    ],
    outro: ['Not every workflow needs an AI agent. A simpler automated process may be easier to control and maintain.'],
  },
  {
    title: 'Machine Learning and Predictive Analytics',
    href: '/machine-learning-ml',
    intro: [
      'Machine learning uses data to find patterns and support tasks such as classification, forecasting and prediction. It may be useful when your business has relevant historical data and a clear result to measure.',
      'Depending on the project, the work may include reviewing data, preparing features, selecting a model, training and testing it, and monitoring its performance. The available data and the cost of incorrect predictions should guide the approach.',
    ],
  },
];

const reasons = [
  {
    title: 'Software Engineering and Business Understanding',
    text: 'AI needs to work as part of a wider software system. Our experience in custom application development and system integration helps us plan how an AI feature will work with the application, its users and existing business processes.',
  },
  {
    title: 'A Solution Based on Your Requirements',
    text: 'Not every business needs a custom AI model or a complex AI platform. We look at the problem first. We then assess whether custom development, an existing AI service, conventional software or automation is the better option.',
  },
  {
    title: 'Clear Project Communication',
    text: 'You should know what is being built, why key technical decisions are being made and what happens next. We discuss project requirements, deliverables and responsibilities before development begins.',
  },
  {
    title: 'Security and Data Protection Considerations',
    text: 'AI applications may use business information or personal data. We consider data access, permissions, storage, third-party services and data retention during planning and design. Where personal data is involved, relevant requirements under UK GDPR and the Data Protection Act 2018 should be assessed for the project.',
  },
  {
    title: 'Defined Ownership and Third-Party Dependencies',
    text: 'You own the software we build for you. Ownership and usage rights are set out in the project agreement. This is particularly important when an application uses external AI models, APIs, libraries or other licensed services, which have their own licence terms.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Business Requirements',
    text: 'We discuss your business goals, current challenges, users and expected results. This helps us understand the problem before choosing a technology or development approach.',
  },
  {
    title: '2. Feasibility and Data Assessment',
    text: 'We check whether AI is suitable for the task. This may include reviewing your available data, its quality, access requirements, existing software and possible technical limits.',
  },
  {
    title: '3. Solution Planning and Design',
    text: 'We plan the application, integrations, architecture, project scope and key deliverables. We also identify relevant security, privacy, testing and human-review requirements.',
  },
  {
    title: '4. Development and Integration',
    text: 'We build the agreed solution around the approved requirements. Where needed, we connect it to relevant data sources, APIs and existing business systems.',
  },
  {
    title: '5. Testing and Review',
    text: 'We test the application against the agreed requirements and example use cases. Depending on the solution, checks may cover response quality, incorrect outputs, unusual situations, access permissions and system connections.',
  },
  {
    title: '6. Deployment and Ongoing Support',
    text: 'Once the agreed release requirements are met, we prepare the application for deployment. Support, monitoring, updates and maintenance arrangements are defined in line with the project agreement.',
  },
];

const caseStudyRows = [
  {
    label: 'Challenge:',
    text: 'A UK law firm with 180 fee earners spent 3.2 hours per transaction on document review.',
  },
  {
    label: 'Solution:',
    text: 'ClickMasters built an AI-powered document intelligence application using Python, Ollama (Llama 3.1 70B), LangChain, FastAPI and React, deployed on-premise on an A100 GPU.',
  },
  {
    label: 'Deliverables:',
    text: 'AI document review application; on-premise deployment; compliance with UK GDPR, SRA and Cyber Essentials.',
  },
  {
    label: 'Technology:',
    text: 'Python, Ollama (Llama 3.1 70B), LangChain, FastAPI, React, on-premise A100.',
  },
  {
    label: 'Outcome:',
    text: "Document review time reduced from 3.2 hours to 42 minutes per transaction (78% reduction). Delivered in 12 weeks for £108,000 (under the £120,000 budget). Zero client data left the firm's infrastructure.",
  },
];

const faqs = [
  {
    question: '1. What do artificial intelligence development services include?',
    answer:
      'They can include planning, designing, building, integrating, testing and deploying software that uses AI. The work depends on your business problem, available data and the application you need.',
  },
  {
    question: '2. How much do AI development services cost in the UK?',
    answer:
      'The cost depends on the project scope, data requirements, integrations, technical complexity and ongoing support. ClickMasters provides paid discovery. If development goes ahead, the discovery fee is adjusted against the project cost. We can discuss an estimate once we understand your requirements.',
  },
  {
    question: '3. How long does custom AI development take?',
    answer:
      'There is no fixed timeline for every AI project. A focused application feature may take less work than a system with complex data preparation, several integrations or a custom model. We can discuss the expected schedule once the project scope is clear.',
  },
  {
    question: '4. Can AI be integrated with existing business software?',
    answer:
      'Yes, if your existing systems provide suitable ways to connect and the required access permissions are available. Depending on the application, this may involve APIs, databases or other approved connections. We assess compatibility and security before choosing an approach.',
  },
  {
    question: '5. How do you test the accuracy of an AI application?',
    answer:
      'Testing depends on what the application needs to do. It may include using representative test data, checking expected answers, testing information retrieval, reviewing incorrect outputs and checking unusual situations. Human review may also be needed. Acceptance criteria should be agreed before release.',
  },
  {
    question: '6. How is business data protected in an AI application?',
    answer:
      'Protection depends on how the application is designed and which services it uses. We consider data access, permissions, storage, retention and third-party processing during planning. If personal data is processed, the relevant data protection requirements must also be considered.',
  },
  {
    question: '7. What is the difference between an AI proof of concept and a production application?',
    answer:
      'A proof of concept checks whether an idea is technically possible. A production application must also work for real users and address integrations, security, reliability, monitoring, maintenance and day-to-day business needs.',
  },
  {
    question: '8. Who owns the software developed for an AI project?',
    answer:
      'You own the software we build for you. Ownership and usage rights are set out in the project contract. Third-party AI models, APIs, libraries and other licensed components may have separate terms, which should be reviewed before development.',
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

export default function ArtificialIntelligencePage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artificialIntelligenceSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">
              Artificial Intelligence Development Services
            </span>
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
              Artificial Intelligence Development Services UK
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              Build smarter business applications with artificial intelligence development services from ClickMasters.
              We help UK businesses plan, build and connect AI-powered software around their needs.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              You may want to improve an existing application, reduce manual work or create a new AI-powered tool. We
              start by understanding the problem you want to solve. We look at your goals, data, existing systems and
              users before recommending an approach.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              ClickMasters is a London-based software development company working with businesses across the UK. Speak
              with our team to discuss your requirements and explore how AI could support your organisation.
            </p>
            <p className="mt-8 inline-block rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-body text-base md:text-lg text-white backdrop-blur-sm">
              <strong>Discuss your AI project:</strong> +44 7988 576086 |
              sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
          </div>
        </div>
      </section>

      {/* About ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About ClickMasters</H2>
            <P>
              ClickMasters is a London-based software development company with 10+ years of experience, 200+ projects
              delivered, 50+ clients served and experience across 12+ industries. We design, build and support custom
              software for UK businesses, including web applications, mobile applications, AI-powered tools and system
              integrations.
            </P>
            <P>
              We bring software engineering and business needs together. We work with startups, SMEs and established
              organisations to build applications that fit their operations, users and existing technology.
            </P>
            <P>
              Our wider development experience includes{' '}
              <Link href="/software-development" className={linkClass}>
                custom applications
              </Link>
              , system integrations and upgrades to older software. This helps us plan AI projects around the complete
              application environment, rather than treating AI as a separate feature.
            </P>
            <P>We work with businesses across England, Scotland, Wales and Northern Ireland.</P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Artificial Intelligence Development Services</H2>
            <P>
              AI projects can involve different technologies and levels of complexity. The right approach depends on
              your goals, the information available and how the solution needs to work with your existing software.
            </P>
            <P>
              Our AI development services focus on building useful applications and connecting AI features with
              business processes.
            </P>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">
                  {s.href ? (
                    <Link href={s.href} className={linkClass}>
                      {s.title}
                    </Link>
                  ) : (
                    s.title
                  )}
                </h3>
                {s.intro.map((text) => (
                  <p key={text} className={cardText}>
                    {text}
                  </p>
                ))}
                {s.lead && <p className={`${cardText} font-semibold text-primary`}>{s.lead}</p>}
                {s.items && <Bullets items={s.items} />}
                {s.outro?.map((text) => (
                  <p key={text} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Links to the child service pages */}
      <ServiceHubLinks parentPath="/artificial-intelligence-ai" />

      {/* Why Choose ClickMasters */}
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
          <H2>Our AI Development Process</H2>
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

      {/* Case study */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">
              AI-Powered Document Intelligence — UK Law Firm
            </h3>
            {caseStudyRows.map((row) => (
              <p key={row.label} className={cardText}>
                <strong className="text-primary">{row.label}</strong> {row.text}
              </p>
            ))}
            <p className="mt-6 font-body text-base md:text-lg leading-7 text-slate-600">
              Read the case study:{' '}
              <Link href="/case-studies/ai-document-intelligence-law-firm" className={`${linkClass} font-semibold`}>
                AI-Powered Document Intelligence — UK Law Firm
              </Link>
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>FAQs</H2>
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Discuss Your AI Development Requirements
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Looking to build an AI-powered application or connect AI with your existing software? Speak with
            ClickMasters about your business requirements and the options worth exploring.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-body text-white/85 sm:flex-row sm:justify-center sm:gap-8">
            <p>
              <strong className="text-white">Phone:</strong> +44 7988 576086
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
