// components/landing/sub-services/AiIntegrationServicesPage.jsx
// Dedicated content for /artificial-intelligence-ai/ai-integration-services
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const AI_INTEGRATION_SERVICES_SLUG = 'ai-integration-services';
export const AI_INTEGRATION_SERVICES_META_TITLE = 'AI Integration Services UK | Clickmasters';
export const AI_INTEGRATION_SERVICES_META_DESCRIPTION =
  'Clickmasters provides AI integration services for UK businesses, connecting AI models, APIs and intelligent features with existing software and systems.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// Rich text: an array of plain strings and { text, href } link segments.
function Rich({ parts, className = linkClass }) {
  if (typeof parts === 'string') return parts;
  return parts.map((part, i) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Link key={i} href={part.href} className={className}>
        {part.text}
      </Link>
    )
  );
}

// Visible FAQs (numbered as supplied). Each answer is a list of paragraphs.
// The FAQPage schema uses the same questions and answers without the list number.
export const aiIntegrationServicesFaqs = [
  {
    number: '1.',
    question: 'What are AI integration services?',
    answer: [
      'AI integration services connect artificial intelligence models and capabilities with existing business software, applications, databases and data sources. This allows businesses to use AI within their current systems rather than relying only on separate AI tools.',
    ],
  },
  {
    number: '2.',
    question: 'Can you integrate AI into our existing software without rebuilding it?',
    answer: [
      "In many cases, yes. If the existing application provides suitable APIs, connectors or other supported access methods, AI functionality can often be added without replacing the entire system. The approach depends on the application's architecture and technical limitations.",
    ],
  },
  {
    number: '3.',
    question: 'Which AI models and technologies can you integrate?',
    answer: [
      'The options depend on your project requirements. AI integrations may use commercial model APIs, suitable open-weight models, LLMs, RAG, embeddings, vector databases and other AI services. We assess the available technologies based on functionality, performance, cost and data requirements.',
    ],
  },
  {
    number: '4.',
    question: 'Can AI integration work with CRM, ERP and legacy systems?',
    answer: [
      'Yes, where the systems provide a suitable way to exchange information. We assess APIs, webhooks, database access and other supported connection methods. Older systems may need additional integration work, depending on their capabilities and restrictions.',
    ],
  },
  {
    number: '5.',
    question: 'How do you protect business data during AI integration?',
    answer: [
      'We consider data access, permissions, secure credentials and the information shared with external AI services. Where personal data is processed, the business must also consider applicable data protection requirements, including lawful basis, transparency and appropriate safeguards. Specific responsibilities depend on the use case.',
    ],
  },
  {
    number: '6.',
    question: 'How much do AI integration services cost in the UK?',
    answer: [
      'The cost depends on the number of systems involved, API availability, data quality, AI model requirements, security needs and development complexity. Discovery helps establish the scope and provide a project estimate before development begins.',
    ],
  },
  {
    number: '7.',
    question: 'How long does an AI integration project take?',
    answer: [
      'Timelines depend on the existing software, number of connections, data requirements, testing needs and project scope. A straightforward API connection will generally involve different work from integrating AI across several business systems. We establish the delivery plan during discovery.',
    ],
  },
  {
    number: '8.',
    question: 'Can you maintain and update an AI integration after launch?',
    answer: [
      'Ongoing support can cover API changes, AI provider updates, integration issues, monitoring and improvements. The required support arrangements and responsibilities are agreed according to the project.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const aiIntegrationServicesFaqSchemaItems = aiIntegrationServicesFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

const heroItems = [
  'Add AI features to existing web and mobile applications.',
  'Connect language models with approved business information.',
  'Integrate AI services with CRM, ERP and other business platforms.',
  'Use AI to interpret documents, text, images or speech within applications.',
  'Connect external AI providers through APIs.',
  'Bring information from different systems into a single application experience.',
  'Extend existing software without rebuilding the entire product.',
];

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'AI Model and LLM Integration',
    intro: [
      'We connect large language models (LLMs) and other AI services to existing applications. This allows your software to use AI capabilities without requiring users to work in a separate tool.',
    ],
    lead: 'Our AI model integration services can include:',
    items: [
      'Connecting commercial AI models through their APIs.',
      'Integrating suitable open-weight models where requirements allow.',
      'Sending application data to AI services through controlled requests.',
      'Processing model responses and returning results to your software.',
      'Supporting structured outputs for defined application tasks.',
      'Evaluating model options based on quality, latency, cost and data requirements.',
    ],
    outro: [
      [
        'The right model depends on the task and the environment in which it will operate. We consider these factors when planning an integration. Where a project also requires custom AI agents, explore our ',
        {
          text: 'AI agent development services',
          href: `${SITE}/artificial-intelligence-ai/ai-agents-development`,
        },
        ' for your business.',
      ],
    ],
  },
  {
    title: 'AI Integration with Existing Applications',
    intro: [
      'Adding AI to an existing application can extend its capabilities without requiring a complete rebuild. We assess the current application and identify suitable points for introducing AI functionality.',
    ],
    lead: 'This can involve:',
    items: [
      'Adding AI-powered features to web applications and mobile products.',
      'Connecting AI services to existing backend systems.',
      'Integrating AI into internal business applications.',
      'Using application data to provide relevant AI-assisted functionality.',
      'Returning validated AI results to existing interfaces.',
      'Planning changes around current application behaviour and user requirements.',
    ],
    outro: [
      [
        'We consider the existing architecture and available integration options before deciding how new AI features should be introduced. If your project also involves automating business workflows, see our ',
        {
          text: 'AI automation services',
          href: `${SITE}/artificial-intelligence-ai/ai-automation-systems`,
        },
        ' for your business.',
      ],
    ],
  },
  {
    title: 'CRM and ERP AI Integration',
    intro: [
      'Businesses often store valuable information across customer relationship management (CRM), enterprise resource planning (ERP) and other operational platforms. AI integration can make relevant information more useful within these systems.',
    ],
    lead: 'Depending on the platform and available access methods, integrations may support:',
    items: [
      'Retrieving relevant customer or business records.',
      'Summarising information for staff.',
      'Supporting customer-data analysis.',
      'Extracting information from business documents.',
      'Providing AI-assisted access to approved records.',
      'Returning reviewed information to connected applications.',
    ],
    outro: [
      'Access permissions, data accuracy and the role of each system must be considered before information is shared or updated.',
    ],
  },
  {
    title: 'AI API and Third-Party System Integration',
    intro: [
      'APIs allow different software applications and services to exchange information. We develop API-based connections that let AI capabilities work with the systems your business already uses.',
    ],
    lead: 'Integration work may include:',
    items: [
      'Connecting AI providers with existing application APIs.',
      'Developing custom API connections where required.',
      'Working with REST APIs, webhooks and supported interfaces.',
      'Handling authentication and access permissions.',
      'Mapping and transforming data between systems.',
      'Managing API responses, errors and rate limits.',
      'Testing how connected services exchange information.',
    ],
    outro: [
      'If an older application has no suitable API, we assess whether another supported connection method is practical. The available options depend on the software and its technical restrictions.',
    ],
  },
  {
    title: 'RAG and Business Knowledge Integration',
    intro: [
      'Retrieval-Augmented Generation (RAG) connects an AI model to selected information sources so it can retrieve relevant material when responding to a request. This is useful when a business needs AI features to work with its own approved documents and knowledge.',
    ],
    lead: 'A RAG integration may involve:',
    items: [
      'Connecting approved document stores and knowledge sources.',
      'Extracting and preparing information for retrieval.',
      'Creating embeddings and using suitable vector databases.',
      'Retrieving relevant information for an AI request.',
      'Returning source references where the implementation supports them.',
      'Managing document updates and access permissions.',
      'Testing retrieval quality and response accuracy.',
    ],
    outro: [
      'RAG can help make AI responses more relevant to business information, but it does not guarantee that every answer will be correct. Source quality, retrieval performance and output validation remain important.',
    ],
  },
  {
    title: 'AI-Powered Search and Data Integration',
    intro: [
      'Traditional search often relies on exact words or predefined filters. AI-powered search can use meaning and context to help users find relevant information across supported data sources.',
    ],
    lead: 'We can integrate capabilities such as:',
    items: [
      'Semantic search across approved business information.',
      'Natural language search within applications.',
      'AI-assisted retrieval from connected databases.',
      'Search features using embeddings and vector databases.',
      'Contextual information retrieval for internal applications.',
      'Integration with existing search interfaces and data services.',
    ],
    outro: ['The integration must respect the permissions and data boundaries of the connected systems.'],
  },
  {
    title: 'Vision and Speech AI Integration',
    intro: [
      'AI services can also process information beyond written text. Where appropriate, we can integrate vision and speech capabilities into existing applications.',
    ],
    lead: 'Potential applications include:',
    items: [
      'Extracting information from images and documents.',
      'Integrating image-recognition services into software.',
      'Connecting speech-to-text services for transcription.',
      'Adding text-to-speech functionality.',
      'Processing audio or visual information within application workflows.',
      'Returning processed results to connected systems.',
    ],
    outro: [
      'The appropriate technology depends on the input format, accuracy requirements, processing environment and intended application.',
      [
        'For businesses that need a conversational interface connected to their systems, our ',
        {
          text: 'AI chatbot development',
          href: `${SITE}/artificial-intelligence-ai/ai-chatbot-development`,
        },
        ' services cover the development of AI-powered chatbots.',
      ],
    ],
  },
];

// Each reason may have more than one paragraph.
const reasons = [
  {
    title: 'Software Engineering and AI Together',
    text: [
      'An AI integration must work with the wider application, not just the model. Our software development experience helps us consider backend systems, data connections and application requirements as part of the implementation.',
    ],
  },
  {
    title: 'Solutions Built Around Existing Systems',
    text: [
      'We assess the software and infrastructure you already use before recommending an integration. This helps identify compatibility issues and avoid unnecessary replacement or redevelopment.',
    ],
  },
  {
    title: 'Attention to Data Access and Security',
    text: [
      'We consider how information moves between applications and AI services. Depending on the project, this may include access permissions, secure credentials, data minimisation, validation and audit logging.',
      'Where personal data is involved, the processing must be assessed against applicable UK data protection requirements. The appropriate safeguards depend on the purpose and nature of the project.',
    ],
  },
  {
    title: 'Testing Beyond the Initial Connection',
    text: [
      'A successful API request does not prove that an integration is ready for business use. We test the agreed functionality, data exchange and error conditions to identify problems before deployment.',
    ],
  },
  {
    title: 'Clear Communication and Project Ownership',
    text: [
      'We discuss requirements, scope and commercial arrangements before development begins. Discovery is paid. If your project proceeds, the discovery fee is adjusted against the project cost.',
      'You own the software we build for you.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Requirements and System Assessment',
    text: 'We discuss your objectives, existing applications, data sources and integration requirements. We assess available APIs, technical restrictions and the information the AI functionality needs to access. Discovery is a paid engagement; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Integration Planning and Architecture',
    text: 'We define how the systems will communicate, which AI services are suitable and how information will move between applications. The plan also considers access permissions, validation, reliability and expected usage.',
  },
  {
    title: '3. AI Development and Integration',
    text: 'We implement the agreed connections, configure the required AI services and develop supporting application functionality. This may include API connections, data transformation, retrieval components and backend changes.',
  },
  {
    title: '4. Testing and Validation',
    text: 'We test the integration against agreed requirements. This includes checking data exchange, application behaviour, AI outputs, permissions and relevant error conditions. Issues are addressed before deployment.',
  },
  {
    title: '5. Deployment and Handover',
    text: 'We deploy the agreed solution to the intended environment and complete the handover. Relevant documentation and information about the delivered integration are provided as agreed within the project scope.',
  },
  {
    title: '6. Maintenance and Improvements',
    text: 'AI providers, APIs and connected applications can change over time. Ongoing support can address compatibility updates, integration issues, performance monitoring and improvements according to the agreed support arrangement.',
  },
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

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

function Bullets({ items, className = 'text-slate-600 marker:text-accent' }) {
  return (
    <ul className={`mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function AiIntegrationServicesPage() {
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
              AI Integration Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Connect artificial intelligence with the software your business already uses through AI integration
              services from Clickmasters. We help UK businesses add AI capabilities to existing applications, databases,
              websites and internal systems without replacing their entire technology stack.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you want to connect a large language model to your business data, add AI features to an existing
              product or link different applications through intelligent services, we develop integrations around your
              technical requirements and business goals.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach considers system compatibility, data access, security, reliability and ongoing costs. This
              helps you introduce useful AI capabilities while keeping your existing applications and processes working
              as expected.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              AI integration connects artificial intelligence models and services with the applications, data and
              infrastructure a business already operates. Instead of using separate AI tools, your team can access
              relevant AI capabilities within existing software and workflows.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters develops custom AI integration solutions for businesses that want to:
            </p>
            <Bullets items={heroItems} className="text-white/80 marker:text-accent" />
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Not every requirement needs a custom AI integration. If an existing platform already provides the
              capability you need, using its built-in features may be simpler. We consider the available options before
              recommending a development approach.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Looking to connect AI with your existing software? Contact Clickmasters at
              sales@clickmasterssoftwaredevelopmentcompany.co.uk or call +44 7988 576086 to discuss your requirements.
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
              Clickmasters is a software development company with 10+ years of experience. We have delivered 200+
              projects, served 50+ clients and worked across 12+ industries.
            </P>
            <P>
              Our software development and AI capabilities help businesses plan, build and connect applications around
              their requirements. We consider how new AI functionality will work with existing software, databases,
              users and business processes.
            </P>
            <P>
              We focus on practical implementation, clear communication and software that meets the agreed project
              scope.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Integration Services</H2>
          <P className="max-w-5xl">
            We develop AI integrations based on the systems involved, the information they need to access and the
            results your business expects.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.intro.map((text, i) => (
                  <p key={i} className={cardText}>
                    <Rich parts={text} />
                  </p>
                ))}
                {s.lead && <p className={cardText}>{s.lead}</p>}
                {s.items && <Bullets items={s.items} />}
                {(s.outro || []).map((text, i) => (
                  <p key={i} className={cardText}>
                    <Rich parts={text} />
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
          <H2>Why Choose Clickmasters</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                {r.text.map((text, i) => (
                  <p key={i} className="mt-3 font-body text-base leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Integration Development Process</H2>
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
          <H2>AI Project Experience</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">AI Document Intelligence for a Law Firm</h3>
            <p className={cardText}>
              A law firm needed to process large volumes of legal documents while keeping confidential client
              information within its own infrastructure.
            </p>
            <p className={cardText}>
              Clickmasters developed an AI document intelligence solution using Python, Ollama, Llama 3.1 70B, Nomic
              Embed Text, Chroma DB, LangChain, PyMuPDF, FastAPI and React.
            </p>
            <p className={cardText}>
              The solution reduced documented processing time from 3.2 hours to 42 minutes, a reduction of
              approximately 78%. The project was delivered in 12 weeks for £108,000 against a £120,000 budget. No
              client data left the firm&apos;s infrastructure.
            </p>
            <p className={cardText}>
              This project demonstrates relevant AI engineering experience involving document processing and controlled
              deployment. It is an example of related AI project experience, rather than a claim that the project was a
              dedicated AI integration engagement.
            </p>
            <p className={cardText}>
              Read the full{' '}
              <Link href={`${SITE}/case-studies/ai-document-intelligence-law-firm`} className={linkClass}>
                AI Document Intelligence case study
              </Link>{' '}
              for the complete project details.
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {aiIntegrationServicesFaqs.map((f, i) => (
              <details
                key={f.question}
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-accent/50"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-primary">
                    {f.number} {f.question}
                  </h3>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 md:pb-6">
                  {f.answer.map((text, j) => (
                    <p key={j} className="mt-4 font-body text-base md:text-lg leading-7 text-slate-600">
                      {text}
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
