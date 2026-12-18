// components/landing/sub-services/GenerativeAiSolutionsPage.jsx
// Dedicated content for /artificial-intelligence-ai/generative-ai-solutions
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const GENERATIVE_AI_SOLUTIONS_SLUG = 'generative-ai-solutions';
export const GENERATIVE_AI_SOLUTIONS_META_TITLE = 'Generative AI Solutions UK | Clickmasters';
export const GENERATIVE_AI_SOLUTIONS_META_DESCRIPTION =
  'Clickmasters develops custom generative AI solutions for UK businesses, including LLM applications, RAG systems, AI chatbots and intelligent automation.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// Rich text: an array of plain strings and { text, href } link segments.
function Rich({ parts }) {
  if (typeof parts === 'string') return parts;
  return parts.map((part, i) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Link key={i} href={part.href} className={linkClass}>
        {part.text}
      </Link>
    )
  );
}

// Visible FAQs (numbered as supplied). Each answer is a list of paragraphs.
// The FAQPage schema uses the same questions and answers without the list number.
export const generativeAiSolutionsFaqs = [
  {
    number: '1.',
    question: 'What are generative AI solutions?',
    answer: [
      'Generative AI solutions are software applications that use AI models to create or process content such as text, summaries, answers, images or code. Businesses can use them for tasks such as document analysis, knowledge search, customer support and workflow assistance.',
    ],
  },
  {
    number: '2.',
    question: 'How can generative AI help a UK business?',
    answer: [
      'It can help employees find information, process documents, prepare reports, respond to enquiries and complete defined tasks. The best use cases are those where the application addresses a real business need and its outputs can be checked.',
    ],
  },
  {
    number: '3.',
    question: 'Can you build a generative AI solution using our company data?',
    answer: [
      'Yes. A solution can use approved business documents and information sources. Depending on the requirements, this may involve RAG, controlled data access and retrieval testing. The design should account for confidentiality, permissions and applicable data protection requirements.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between RAG and fine-tuning?',
    answer: [
      "RAG retrieves relevant information from external sources when a user asks a question, helping the model answer using that information. Fine-tuning changes a model's behaviour using suitable training examples. RAG is often considered when an application needs access to changing business information, while fine-tuning may suit specific behaviour or task requirements.",
    ],
  },
  {
    number: '5.',
    question: 'Which AI models and technologies can you use?',
    answer: [
      'The choice depends on the application, data, integration needs and technical requirements. Generative AI applications can use suitable hosted or open-weight models, language model APIs, retrieval systems, vector databases and supporting application technologies. We assess the options during solution design rather than assuming one model is right for every project.',
    ],
  },
  {
    number: '6.',
    question: 'How much do custom generative AI solutions cost?',
    answer: [
      "The cost depends on the application's complexity, model requirements, data preparation, integrations, security controls, testing and deployment needs. We discuss the scope and requirements before establishing a project proposal. There is no single price that accurately covers every generative AI solution. Projects with complex integrations, extensive data preparation or enterprise-level requirements may require a larger development budget.",
    ],
  },
  {
    number: '7.',
    question: 'How long does generative AI development take?',
    answer: [
      'Delivery time depends on the scope, data readiness, integrations, technical complexity and testing requirements. A focused application will have different requirements from a larger enterprise system. We assess these factors during discovery before agreeing a delivery plan.',
    ],
  },
  {
    number: '8.',
    question: 'Do you provide support after deployment?',
    answer: [
      'Further support can include monitoring, troubleshooting, evaluation, updates and improvements as the application and business requirements change. The support arrangements are discussed and agreed according to the project.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const generativeAiSolutionsFaqSchemaItems = generativeAiSolutionsFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const solutions = [
  {
    title: 'Custom Generative AI Application Development',
    intro: [
      'Build an AI application around your workflows, users and business data instead of relying on a general-purpose tool that may not meet your requirements.',
    ],
    lead: 'Our development work can include:',
    items: [
      'Business and technical requirements analysis.',
      'Selection of suitable AI models and application architecture.',
      'LLM integration and prompt design.',
      'Structured responses and output validation.',
      'User interfaces and application features.',
      'Integration with relevant business systems.',
      'Testing, deployment and ongoing improvement.',
    ],
    outro: [
      'We consider the intended users, information sources and expected tasks when designing the application. This helps ensure that the AI has a clear role within your business process.',
    ],
  },
  {
    title: 'Retrieval-Augmented Generation (RAG) Solutions',
    intro: [
      'RAG allows an AI application to retrieve relevant information from approved sources before generating a response. It can help businesses build assistants that answer questions using internal documents and knowledge bases.',
    ],
    lead: 'A RAG solution may include:',
    items: [
      'Document collection and data preparation.',
      'Text extraction and document processing.',
      'Embeddings and vector database integration.',
      'Semantic or hybrid search.',
      'Retrieval of relevant information for each query.',
      'Responses generated using retrieved information from approved sources.',
      'Source references where appropriate.',
      'Access controls and retrieval testing.',
    ],
    outro: [
      'RAG can be useful for internal knowledge assistants, policy search, technical documentation and document-based support. Its suitability depends on your data, access requirements and the type of answers users need.',
    ],
  },
  {
    title: 'AI Chatbots and Virtual Assistants',
    intro: [
      [
        'Give customers and employees a more useful way to interact with business information and services. We develop ',
        {
          text: 'AI chatbot development solutions',
          href: `${SITE}/artificial-intelligence-ai/ai-chatbot-development`,
        },
        ' and assistants designed around defined tasks, knowledge sources and user needs.',
      ],
    ],
    lead: 'Capabilities can include:',
    items: [
      'Natural-language conversations.',
      'Responses based on approved business information.',
      'Customer support and enquiry handling.',
      'Internal employee assistance.',
      'Conversation context and follow-up questions.',
      'Integration with existing applications and APIs.',
      'Escalation to a human when required.',
    ],
    outro: [
      'A well-designed assistant should recognise the limits of its information and provide a route to human support when a request needs judgement or cannot be answered reliably.',
    ],
  },
  {
    title: 'AI Agents and Workflow Automation',
    intro: [
      [
        'AI agents can use language models and connected tools to carry out defined tasks within a workflow. Unlike a basic chatbot that primarily responds to questions, an AI agent can use approved tools, retrieve information and perform defined actions to complete tasks. Learn more about our ',
        {
          text: 'AI agent development services',
          href: `${SITE}/artificial-intelligence-ai/ai-agents-development`,
        },
        ' for your business.',
      ],
    ],
    lead: 'Depending on the requirements, we can develop:',
    items: [
      'AI-powered task and workflow assistants.',
      'Tool and function integrations.',
      'Multi-step task execution.',
      'Information retrieval and data processing.',
      'Approval and human-review steps.',
      'Task status tracking and audit records.',
      'Defined permissions and limits on agent actions.',
    ],
    outro: [
      'We design agent workflows around clear responsibilities and controlled actions. Sensitive or important decisions can include human approval rather than allowing the system to act without review.',
    ],
  },
  {
    title: 'Document Intelligence and Content Processing',
    intro: [
      'Businesses often spend time reviewing, searching and summarising large volumes of documents. Generative AI can help make this information easier to process and use.',
    ],
    lead: 'Possible applications include:',
    items: [
      'Document summarisation and information extraction.',
      'Contract and policy analysis.',
      'Question answering across document collections.',
      'Classification and routing of documents.',
      'Drafting summaries and reports.',
      'Extracting structured information for other systems.',
    ],
    outro: [
      'The solution can combine document processing, language models and validation rules. Outputs should be checked against the original information, especially when documents contain legal, financial or operational details.',
    ],
  },
  {
    title: 'LLM Fine-Tuning and Model Customisation',
    intro: [
      'Some applications need more than well-designed prompts or access to external information. Fine-tuning may be appropriate when a model needs to learn a particular response pattern or perform a specialised task using suitable training examples.',
    ],
    lead: 'Our assessment considers:',
    items: [
      'Whether prompting or RAG can meet the requirement.',
      'Whether fine-tuning offers a meaningful benefit.',
      'The quality and suitability of available training data.',
      'Model performance against representative tasks.',
      'Testing for unwanted changes or inconsistent outputs.',
    ],
    outro: [
      [
        'Fine-tuning is not necessary for every generative AI project. We consider it alongside other approaches to avoid adding complexity without a clear reason. Learn more about our ',
        {
          text: 'LLM fine-tuning and model customisation services',
          href: `${SITE}/artificial-intelligence-ai/ai-model-development`,
        },
        ' for specialised requirements.',
      ],
    ],
  },
  {
    title: 'Generative AI Integration and Multimodal Applications',
    intro: [
      [
        'Generative AI can become part of an existing product or business system rather than operating as a separate tool. We can assess how an AI capability should connect to your application and information sources through our ',
        {
          text: 'generative AI integration services',
          href: `${SITE}/artificial-intelligence-ai/ai-integration-services`,
        },
        ' for existing systems.',
      ],
    ],
    lead: 'Depending on the project, this may involve:',
    items: [
      'Integration through APIs.',
      'Connections to internal applications and databases.',
      'AI features within existing software products.',
      'Model and service orchestration.',
      'Text-based and other supported multimodal inputs.',
      'Output handling and application-level validation.',
    ],
    outro: [
      'For multimodal requirements, the design depends on the type of information involved, such as text, images, audio or other supported formats, and the capabilities of the selected model.',
    ],
  },
];

const reasons = [
  {
    title: 'Business Requirements Come First',
    text: 'We start by understanding the problem you want to solve. This helps define whether generative AI is suitable and what the application should achieve before development begins.',
  },
  {
    title: 'Software Engineering Beyond the AI Model',
    text: 'A useful AI application needs more than a model connection. We consider the application, data sources, integrations, permissions, user experience and operational requirements as part of the development work.',
  },
  {
    title: 'An Approach Suited to Your Data',
    text: 'Different projects need different methods. We assess whether prompt engineering, RAG, fine-tuning or a combination is appropriate instead of treating one technique as the answer to every problem.',
  },
  {
    title: 'Testing and Reliability Are Part of Development',
    text: 'AI outputs can be inaccurate or inconsistent. We consider representative test cases, output quality, retrieval performance and failure handling so problems can be identified before and after release.',
  },
  {
    title: 'Security and Responsible Data Handling',
    text: "Business information needs appropriate protection. We consider access permissions, data handling, information retention and human review in line with the project's requirements and applicable data protection obligations.",
  },
  {
    title: 'Experience Across Software Projects',
    text: 'With 10+ years of experience and 200+ projects delivered, Clickmasters brings software development experience to AI projects. This helps connect AI capabilities with the wider systems and workflows businesses depend on.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We discuss your business objectives, intended users, current processes and expected outcomes. We also review relevant data sources, existing software and technical constraints. Discovery is a paid engagement; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Feasibility and Solution Design',
    text: 'We assess whether generative AI is suitable for the problem and identify a practical technical approach. This may include model selection, RAG, integration requirements, data preparation and security considerations.',
  },
  {
    title: '3. Data and Application Preparation',
    text: 'Where required, we prepare approved information sources for use by the application. This may involve document extraction, data processing, indexing, access rules and the development of application components.',
  },
  {
    title: '4. Development and Integration',
    text: 'We build the agreed application, connect the required AI services and integrate relevant systems. The work may include chat interfaces, knowledge retrieval, agent workflows, APIs and output validation.',
  },
  {
    title: '5. Testing and Evaluation',
    text: 'We test the application against representative business tasks. Checks can cover response quality, retrieval, permissions, error handling and performance. We review the results and make improvements where needed.',
  },
  {
    title: '6. Deployment and Ongoing Improvement',
    text: 'After testing and review, we prepare the solution for deployment. Further work can include monitoring, issue resolution, model or prompt updates, evaluation and improvements as business requirements change.',
  },
];

const caseStudyOutcomes = [
  'Processing time reduced from 3.2 hours to 42 minutes.',
  'A 78% reduction in processing time.',
  'Project delivered in 12 weeks.',
  'Project cost was £108,000, against a £120,000 budget.',
  "No client data left the firm's infrastructure during processing.",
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

function Bullets({ items }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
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

export default function GenerativeAiSolutionsPage() {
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
              Generative AI Solutions for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Turn practical business ideas into working AI applications with custom generative AI solutions from
              Clickmasters. We help UK businesses use generative AI to find information faster, handle repetitive
              tasks, improve customer interactions and add intelligent features to existing software.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you want an AI assistant that works with company documents, a chatbot that supports customers, or
              an application that helps employees complete complex tasks, we can help you plan and develop the right
              solution.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach starts with your business requirements. We assess the problem, available data, existing
              systems and expected outcomes before selecting suitable AI models and technologies.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a generative AI solution? Contact Clickmasters at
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
              Clickmasters is a software development company with 10+ years of experience delivering custom software
              and AI-powered solutions. We have delivered 200+ projects, served 50+ clients and worked across 12+
              industries.
            </P>
            <P>
              Our work covers software development and artificial intelligence, helping businesses turn technical
              requirements into practical applications. For generative AI projects, this means considering more than
              the AI model itself. We look at how information is prepared, how the application connects to business
              systems, how outputs are checked and how the finished solution will be used.
            </P>
            <P>
              We work with businesses at different stages, from exploring an AI opportunity to developing a new product
              or adding generative AI capabilities to an existing application.
            </P>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Generative AI Solutions</H2>
          <P className="max-w-5xl">
            We develop custom generative AI applications around specific business needs. The solution may use a large
            language model (LLM), retrieval-augmented generation (RAG), an AI assistant, or a combination of
            technologies.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {solutions.map((s) => (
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
          <P className="max-w-5xl font-semibold text-primary">You own the software we build for you.</P>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Generative AI Development Process</H2>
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
              <strong className="font-semibold text-primary">The challenge:</strong> Reviewing and processing documents
              can take significant time, particularly when teams need to find and understand relevant information across
              large volumes of material.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">The solution:</strong> Clickmasters delivered an AI document
              intelligence project for a law firm, using AI to support document processing and information handling.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Reported outcomes:</strong>
            </p>
            <Bullets items={caseStudyOutcomes} />
            <p className={cardText}>
              Read the full{' '}
              <Link href={`${SITE}/case-studies/ai-document-intelligence-law-firm`} className={linkClass}>
                AI Document Intelligence case study
              </Link>{' '}
              for the complete project details.
            </p>
          </article>
          <P className="max-w-5xl">
            These results relate to this specific project. Outcomes for other generative AI applications depend on their
            data, workflows, requirements and implementation.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {generativeAiSolutionsFaqs.map((f, i) => (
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
