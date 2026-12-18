// components/landing/sub-services/LlmApplicationsDevelopmentPage.jsx
// Dedicated content for /artificial-intelligence-ai/llm-applications-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const LLM_APPLICATIONS_DEVELOPMENT_SLUG = 'llm-applications-development';
export const LLM_APPLICATIONS_DEVELOPMENT_META_TITLE = 'LLM Development Services UK | Clickmasters';
export const LLM_APPLICATIONS_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides LLM development services for UK businesses, building custom language model applications, RAG systems, AI assistants and integrated business solutions.';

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
export const llmApplicationsDevelopmentFaqs = [
  {
    number: '1.',
    question: 'What are LLM development services?',
    answer: [
      'LLM development services involve building software applications that use large language models to understand requests, process information and generate responses. They can include custom application development, RAG, integrations, testing, deployment and ongoing support.',
    ],
  },
  {
    number: '2.',
    question: 'How much does LLM application development cost in the UK?',
    answer: [
      'The cost depends on application complexity, model choice, data preparation, integrations, security requirements and deployment environment. A focused document assistant will have different requirements from a large enterprise application. We discuss scope and costs during paid discovery.',
    ],
  },
  {
    number: '3.',
    question: 'How long does it take to develop an LLM application?',
    answer: [
      'Timelines depend on the features, data sources, integrations and testing requirements. A focused application generally requires less work than a solution involving multiple systems, complex permissions or large document collections. We establish a project timeline after assessing the requirements.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between RAG and fine-tuning?',
    answer: [
      "RAG retrieves relevant information from external sources and provides it to a language model when answering a question. Fine-tuning uses additional training data to change a model's behaviour. RAG is often useful for business information that changes, while fine-tuning may help with specific response patterns or tasks.",
    ],
  },
  {
    number: '5.',
    question: 'Can an LLM application use our private business data?',
    answer: [
      'Yes. An application can be designed to retrieve information from selected business documents, databases and other approved sources. The architecture should account for data access, user permissions, hosting and information-handling requirements.',
    ],
  },
  {
    number: '6.',
    question: 'How do you reduce hallucinations in an LLM application?',
    answer: [
      'We can use relevant retrieval, source references, clear instructions, output validation and testing against representative questions. Human review may also be appropriate for important decisions. These methods can reduce errors, but no LLM system can be guaranteed to produce correct answers every time.',
    ],
  },
  {
    number: '7.',
    question: 'How do you protect an LLM application from prompt injection and unauthorised access?',
    answer: [
      'Security measures can include authentication, role-based permissions, restricted data retrieval, controlled tool access, input and output validation, logging and human approval for sensitive actions. Security needs to be assessed across the complete application, including the data and documents it processes.',
    ],
  },
  {
    number: '8.',
    question: 'Can you integrate an LLM application with our existing software?',
    answer: [
      'Yes, where suitable integration interfaces are available. Depending on the systems involved, we can connect applications through APIs, webhooks and other supported interfaces. Integration scope depends on the software, access permissions and the data or functions required.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const llmApplicationsDevelopmentFaqSchemaItems = llmApplicationsDevelopmentFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'Custom LLM Application Development',
    intro: [
      'We build applications that use large language models to understand requests, process information and support specific business tasks. Each solution is planned around its intended users, data and workflows.',
    ],
    lead: 'Our development can include:',
    items: [
      'Custom web application interfaces and backend services.',
      'Integration with suitable hosted or open-weight language models.',
      'Prompt design, conversation handling and structured responses.',
      'User accounts, permissions and application controls.',
      'APIs and connections to relevant business systems.',
      'Testing, deployment and technical documentation.',
    ],
    outro: ['Applications can support internal teams, customers or users of an existing software product.'],
  },
  {
    title: 'Retrieval-Augmented Generation (RAG) Development',
    intro: [
      "RAG allows an LLM application to retrieve relevant information from selected data sources before generating an answer. It is useful when a business wants an AI application to work with its own documents and knowledge rather than rely only on the model's existing training.",
    ],
    lead: 'Our RAG development may include:',
    items: [
      'Document ingestion and text extraction from supported sources.',
      'Document processing, chunking and metadata preparation.',
      'Embeddings and vector database integration.',
      'Semantic or hybrid search and retrieval.',
      'Relevance ranking and context selection.',
      'Source references to help users check retrieved information.',
      'Access controls for information that different users can view.',
    ],
    outro: [
      'This approach can support knowledge assistants, internal document searches and question-answering applications. RAG can improve access to relevant information, but it does not guarantee that every generated answer will be correct. Retrieval and answer quality need to be tested.',
    ],
  },
  {
    title: 'Enterprise Knowledge Assistants',
    intro: [
      'Employees often spend time searching across policies, procedures, technical documents and internal knowledge systems. An LLM-powered knowledge assistant can make this information easier to find through natural-language questions.',
    ],
    lead: 'We can develop assistants for use cases such as:',
    items: [
      'Internal policy and procedure searches.',
      'HR and employee knowledge resources.',
      'IT support and technical documentation.',
      'Product and service information.',
      'Sales and operational knowledge.',
      'Internal research and information discovery.',
    ],
    outro: [
      'The application can retrieve information from approved sources and present relevant responses. User permissions and information access should be considered as part of the design.',
    ],
  },
  {
    title: 'LLM Document Processing and Analysis',
    intro: [
      'Businesses often handle large volumes of documents that require reading, reviewing, extracting or comparing information. LLM applications can support these tasks and reduce repetitive manual work.',
    ],
    lead: 'Depending on the document types and requirements, solutions may include:',
    items: [
      'Document summarisation and classification.',
      'Contract and clause analysis.',
      'Information and field extraction.',
      'Document comparison and review support.',
      'Question answering across multiple documents.',
      'Structured data outputs for downstream systems.',
      'Human review for important or sensitive decisions.',
    ],
    outro: [
      'Document processing can combine language models with document extraction tools and other software components. The appropriate approach depends on document quality, complexity and the consequences of an incorrect result.',
    ],
  },
  {
    title: 'LLM Integration with Business Applications',
    intro: [
      [
        'An LLM application is more useful when it can work with the software and information a business already uses. We develop integrations that connect language-model capabilities with suitable existing systems through our ',
        {
          text: 'AI integration services',
          href: `${SITE}/artificial-intelligence-ai/ai-integration-services`,
        },
        ' for your business.',
      ],
    ],
    lead: 'Depending on available interfaces and project requirements, this may involve:',
    items: [
      'CRM and ERP platforms.',
      'Internal databases and business applications.',
      'Document management systems.',
      'Customer support platforms.',
      'REST APIs, webhooks and other integration interfaces.',
      'Controlled access to selected business functions.',
    ],
    outro: [
      'Integrations are designed around the data that needs to move, the actions the application can perform and the permissions required. External systems should not be given unrestricted access simply because an LLM can call tools.',
    ],
  },
  {
    title: 'LLM Fine-Tuning and Model Adaptation',
    intro: [
      'Some applications need a model to follow particular instructions, formats or patterns more consistently. Fine-tuning can help adapt a suitable model using additional training data, but it is not required for every LLM project.',
      'We can assess whether prompting, retrieval, fine-tuning or a combination is appropriate for the intended application.',
      'The choice depends on the task, available training data, model options, expected behaviour and operating costs. Fine-tuning changes model behaviour; RAG supplies relevant external information at the time a question is answered. Training a foundation model from scratch requires substantially more data, infrastructure and development resources, so it is considered only when project requirements justify that approach.',
    ],
  },
  {
    title: 'LLM Evaluation, Deployment and Support',
    intro: [
      'A working prototype does not automatically mean an LLM application is ready for business use. It needs to be tested against realistic requests and prepared for its operating environment.',
    ],
    lead: 'Depending on the project, this work can include:',
    items: [
      'Representative test questions and expected outcomes.',
      'Retrieval relevance and response-quality evaluation.',
      'Output validation and error handling.',
      'Security and access-control testing.',
      'Performance, latency and token-usage checks.',
      'Deployment configuration and documentation.',
      'Monitoring, maintenance and further improvements.',
    ],
    outro: [
      'Any ongoing monitoring, maintenance or further improvements are agreed separately according to your project and support requirements.',
      [
        'Where an application needs to carry out tasks on its own, our ',
        {
          text: 'AI agent development',
          href: `${SITE}/artificial-intelligence-ai/ai-agents-development`,
        },
        ' services can be considered as a separate approach.',
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Software Engineering Beyond the Model',
    text: [
      'An LLM application is a software product, not just an API connection. We consider its interface, backend, data sources, integrations and operational requirements as part of the solution.',
    ],
  },
  {
    title: 'Development Based on Your Requirements',
    text: [
      'We do not assume that every project needs the same model or architecture. We assess the intended use case, available information, users and technical constraints before defining an approach.',
    ],
  },
  {
    title: 'Practical Experience with Applied AI',
    text: [
      "Our AI document-intelligence project for a law firm demonstrates experience delivering an AI solution that processes business documents and operates within a client's infrastructure.",
    ],
  },
  {
    title: 'Attention to Data and Access Controls',
    text: [
      'Business information needs appropriate protection. We consider deployment requirements, user permissions, data access and security controls as part of application design. Specific safeguards depend on the project and its data.',
    ],
  },
  {
    title: 'Clear Project Communication',
    text: [
      'We discuss requirements, scope, technical decisions and progress throughout development. You can review the solution as it takes shape and raise changes through agreed project processes.',
    ],
  },
  {
    title: 'Software You Own',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We discuss the business problem, intended users, data sources, existing systems and expected outcomes. This helps establish whether an LLM application is the right approach. Discovery is paid; if the project proceeds, the fee is adjusted against the project cost.',
  },
  {
    title: '2. Solution Design',
    text: 'We define the application scope, model approach, data flow, integrations, security requirements and deployment considerations. We also identify how the proposed solution will be evaluated.',
  },
  {
    title: '3. Development and Integration',
    text: 'We build the application components, connect suitable language models, prepare relevant data sources and develop the required interfaces and integrations.',
  },
  {
    title: '4. Testing and Review',
    text: 'We test the application using realistic scenarios. Reviews can cover response quality, retrieval, permissions, output handling, errors and performance. Findings are addressed before release.',
  },
  {
    title: '5. Deployment and Handover',
    text: 'We prepare the application for its agreed environment, complete deployment activities and provide relevant technical handover information.',
  },
  {
    title: '6. Ongoing Support and Improvement',
    text: 'Where included in the agreed arrangement, we can support updates, maintenance, monitoring and improvements as business needs or model capabilities change.',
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

export default function LlmApplicationsDevelopmentPage() {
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
              LLM Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build useful AI applications around your business data, documents and workflows. Clickmasters provides LLM
              development services for UK businesses that want to turn large language models into practical software
              applications.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need an internal knowledge assistant, a document analysis application or an LLM-powered
              feature for an existing product, we can help plan, develop and integrate a solution around your
              requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our focus is on more than connecting an application to a language model. We consider how it accesses
              information, handles user requests, protects business data and performs in real working environments.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Large language models can help software understand questions, process information and generate useful
              responses. However, a general-purpose model may not understand your company&apos;s documents, internal
              processes or industry-specific information.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              A custom LLM application connects language-model capabilities with the data, systems and functions your
              business needs. This can help employees find information, reduce manual document work, support customers
              and introduce new AI features into existing software.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters develops LLM-powered applications around specific business requirements. Depending on the
              project, this may involve model APIs, retrieval systems, data processing, application development,
              integrations, testing and deployment.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              The right solution depends on the information being used, the tasks the application must perform and the
              level of control your business requires.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning an LLM application? Contact Clickmasters at sales@clickmasterssoftwaredevelopmentcompany.co.uk or
              call +44 7988 576086 to discuss your requirements.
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
              Clickmasters is a software development company with 10+ years of experience, 200+ projects delivered, 50+
              clients served and experience across 12+ industries.
            </P>
            <P>
              We develop custom software for startups, SMEs and established businesses. Our work covers application
              development, AI solutions, integrations and supporting software systems.
            </P>
            <P>
              For LLM projects, this broader software engineering experience matters. A useful application needs more
              than a model connection. It also needs a working interface, reliable backend services, appropriate data
              access and a clear way to test and maintain its behaviour.
            </P>
            <P>
              We work with clients to understand the problem first, define the requirements and develop a solution that
              fits their existing operations and technical environment.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our LLM Development Services</H2>
          <P className="max-w-5xl">
            We provide LLM application development services for businesses that need language-model capabilities built
            into practical software. For projects that need wider{' '}
            <Link href={`${SITE}/artificial-intelligence-ai/generative-ai-solutions`} className={linkClass}>
              generative AI development
            </Link>{' '}
            we plan the application around your data, users and workflows.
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
          <H2>Why Choose Clickmasters?</H2>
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
          <H2>Our LLM Development Process</H2>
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
              A law firm needed a way to process documents more efficiently while keeping client data within its own
              infrastructure.
            </p>
            <p className={cardText}>
              Clickmasters delivered a self-hosted AI document-intelligence solution using Python, Ollama, Llama 3.1 70B,
              Nomic Embed Text, Chroma DB, LangChain, PyMuPDF, FastAPI and React.
            </p>
            <p className={cardText}>
              The solution reduced document-processing time from 3.2 hours to 42 minutes, a reduction of approximately
              78%. The project was delivered in 12 weeks for £108,000 against a £120,000 budget, with client data kept
              within the client&apos;s infrastructure.
            </p>
            <p className={cardText}>
              This project demonstrates applied AI and document-processing experience relevant to businesses exploring
              LLM-powered document applications and private deployment.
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
            {llmApplicationsDevelopmentFaqs.map((f, i) => (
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
