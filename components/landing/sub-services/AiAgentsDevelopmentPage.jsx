// components/landing/sub-services/AiAgentsDevelopmentPage.jsx
// Dedicated content for /artificial-intelligence-ai/ai-agents-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const AI_AGENTS_DEVELOPMENT_SLUG = 'ai-agents-development';
export const AI_AGENTS_DEVELOPMENT_META_TITLE = 'AI Agent Development Services UK | Clickmasters';
export const AI_AGENTS_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides AI agent development services for UK businesses, building custom AI agents that automate workflows, connect business systems and support controlled task execution.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-white/60 underline-offset-4 hover:text-accent transition-colors';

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
export const aiAgentsDevelopmentFaqs = [
  {
    number: '1.',
    question: 'What are AI agent development services?',
    answer: [
      'AI agent development services involve designing and building software that can work towards defined goals. An agent can interpret instructions, retrieve information, use connected tools and complete agreed tasks within configured permissions. Businesses use custom agents to support workflows that involve more than answering questions.',
    ],
  },
  {
    number: '2.',
    question: 'What is the difference between an AI agent, a chatbot and traditional automation?',
    answer: [
      'A chatbot mainly provides conversational responses. Traditional automation follows predefined rules and steps. An AI agent can interpret a task, select from approved tools and manage parts of a multi-step workflow. The right option depends on the process and the decisions involved.',
    ],
  },
  {
    number: '3.',
    question: 'What types of AI agents can you develop for businesses?',
    answer: [
      'We can develop custom workflow agents, document processing agents, research and data analysis agents, business operations agents and multi-agent solutions. The appropriate type depends on your business objectives, available information and required integrations.',
    ],
  },
  {
    number: '4.',
    question: 'Can an AI agent integrate with our existing business software?',
    answer: [
      'An agent can connect to existing applications where suitable APIs or other supported integration methods are available. This may include CRM, ERP, databases, helpdesk platforms and internal software. Integration scope depends on the systems, access permissions and actions required.',
    ],
  },
  {
    number: '5.',
    question: 'How do you keep AI agents secure and prevent unauthorised actions?',
    answer: [
      'Security planning can include authentication, access permissions, least-privilege access, input and output validation, action limits, audit records and human approval for sensitive operations. The appropriate controls depend on the data, connected systems and risks involved.',
    ],
  },
  {
    number: '6.',
    question: 'How do you test an AI agent before deployment?',
    answer: [
      'Testing can cover task completion, response quality, tool selection, data retrieval, integration behaviour, permissions and error handling. We also consider situations where the agent should stop, retry safely or refer a task to a person. Testing requirements are agreed around the intended use.',
    ],
  },
  {
    number: '7.',
    question: 'How much does AI agent development cost in the UK?',
    answer: [
      'The cost depends on workflow complexity, AI model requirements, data sources, integrations, security controls, testing and deployment needs. A focused agent connected to one system will usually have a different scope from a multi-agent solution involving several business applications. We discuss requirements and commercial arrangements during paid discovery.',
    ],
  },
  {
    number: '8.',
    question: 'Do AI agents need ongoing maintenance after launch?',
    answer: [
      'AI agents may need updates as business processes, connected applications, data sources and AI models change. Monitoring, knowledge updates, integration maintenance and further evaluation may also be required. Any ongoing support and maintenance arrangements are agreed as part of the project scope.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const aiAgentsDevelopmentFaqSchemaItems = aiAgentsDevelopmentFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: '1. Custom AI Agent Development',
    intro: [
      'We build custom AI agents around your business goals, processes and operating requirements. Each solution is planned around the tasks the agent needs to perform and the boundaries within which it must operate.',
    ],
    lead: 'This can include:',
    items: [
      'Defining agent goals, instructions and task boundaries.',
      'Connecting suitable AI models to application functionality.',
      'Retrieving relevant information from approved sources.',
      'Using tools and APIs to perform agreed actions.',
      'Managing context across multi-step tasks.',
      'Providing fallback behaviour when information is missing.',
      'Setting limits and approval requirements for sensitive actions.',
    ],
    outro: ['The result is an AI agent designed for a specific business purpose rather than a general-purpose assistant.'],
  },
  {
    title: '2. AI Workflow Automation and Orchestration',
    intro: [
      [
        'Some business processes involve several connected activities. An AI agent can help coordinate these steps when tasks require information gathering, interpretation and decisions based on defined business rules. For broader workflow requirements, explore our ',
        {
          text: 'AI automation services',
          href: `${SITE}/artificial-intelligence-ai/ai-automation-systems`,
        },
        ' for your business.',
      ],
    ],
    lead: 'We can develop workflow solutions that support activities such as:',
    items: [
      'Collecting and organising information from different sources.',
      'Reviewing incoming requests and identifying the next action.',
      'Updating approved records in connected applications.',
      'Routing tasks to the right team or system.',
      'Preparing summaries, reports and follow-up information.',
      'Managing exceptions that require employee attention.',
      'Recording actions and workflow outcomes.',
    ],
    outro: [
      'Automation is planned around the actual process. Where a fixed rule or conventional integration is more suitable than an AI agent, we consider that instead of adding unnecessary complexity.',
    ],
  },
  {
    title: '3. Multi-Agent System Development',
    intro: [
      'A multi-agent system uses more than one specialised agent to work on different parts of a larger task. This can be useful when a workflow has separate responsibilities that need to be coordinated.',
    ],
    lead: 'Depending on the requirements, a solution may include:',
    items: [
      'Research agents that gather information from approved sources.',
      'Analysis agents that organise or interpret collected information.',
      'Processing agents that handle specific workflow tasks.',
      'Validation agents that check outputs against defined criteria.',
      'An orchestration layer that coordinates tasks and results.',
      'Human review for decisions that need additional judgement.',
    ],
    outro: [
      'Not every project needs multiple agents. We assess whether separate agents provide a practical benefit or whether a simpler single-agent design is more suitable.',
    ],
  },
  {
    title: '4. AI Document Processing Agents',
    intro: [
      'Businesses often spend time reviewing documents, extracting information and transferring details into other systems. AI document processing agents can help organise this work and prepare information for review or further action.',
    ],
    lead: 'Depending on the documents and requirements, solutions can include:',
    items: [
      'Extracting information from supported document formats.',
      'Classifying documents by type or purpose.',
      'Identifying relevant details and key fields.',
      'Converting extracted information into structured data.',
      'Checking outputs against agreed rules.',
      'Flagging missing information or low-confidence results.',
      'Sending information to approved systems for further processing.',
    ],
    outro: [
      'Human review can be included where accuracy, risk or business policy requires it. This is particularly important when extracted information affects financial, legal or operational decisions.',
    ],
  },
  {
    title: '5. AI Research and Data Analysis Agents',
    intro: [
      'Finding and reviewing information across different sources can be time-consuming. AI research and data analysis agents can help gather relevant information, organise findings and prepare outputs for employees.',
    ],
    lead: 'Possible capabilities include:',
    items: [
      'Searching approved internal or external information sources.',
      'Collecting information relevant to a defined task.',
      'Summarising documents and research findings.',
      'Comparing information against specified criteria.',
      'Organising results into structured outputs.',
      'Highlighting missing, conflicting or uncertain information.',
      'Preparing reports for human review.',
    ],
    outro: ['The information sources, access permissions and expected output are agreed as part of the project scope.'],
  },
  {
    title: '6. AI Business Operations Agents',
    intro: [
      'AI agents can support defined tasks across different business functions. The appropriate solution depends on the process, available systems and level of responsibility involved.',
    ],
    lead: 'Potential applications include:',
    items: [
      'Finance: supporting invoice information processing and accounts payable workflows.',
      'Sales: organising enquiries and preparing lead information for sales teams.',
      'Customer operations: categorising requests and retrieving relevant account information.',
      'Human resources: helping employees find approved internal policies and procedures.',
      'Procurement: organising supplier information and supporting document checks.',
      'IT operations: categorising requests and assisting with approved troubleshooting workflows.',
    ],
    outro: [
      'These applications do not mean every decision should be automated. Actions involving payments, employment decisions, customer commitments or sensitive information may require additional checks and human approval.',
    ],
  },
  {
    title: '7. AI Agent Integration Services',
    intro: [
      "An AI agent becomes more useful when it can work with the applications and information your business already uses. Integration must account for available connection methods, authentication and the agent's permitted actions.",
    ],
    lead: 'We can assess connections with:',
    items: [
      'CRM and ERP applications.',
      'Databases and internal business software.',
      'Document management systems and knowledge bases.',
      'Helpdesk and ticketing platforms.',
      'Email and communication tools.',
      'Ecommerce and customer applications.',
      'Existing websites and software through suitable APIs and webhooks.',
    ],
    outro: [
      [
        'Integration planning defines what the agent can read, what it can update and which actions require approval. For wider application connections, our ',
        {
          text: 'AI integration services',
          href: `${SITE}/artificial-intelligence-ai/ai-integration-services`,
        },
        ' provides further information.',
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Software Development Experience',
    text: 'With 10+ years of software development experience and 200+ delivered projects, we understand that an AI agent must work within a wider software environment. We consider the applications, data and processes surrounding the agent.',
  },
  {
    title: 'Solutions Based on Business Requirements',
    text: 'We begin with the task your business wants to improve. This helps define whether an AI agent is appropriate, what it should do and which features are necessary. We avoid adding technical complexity without a clear purpose.',
  },
  {
    title: 'Controlled Agent Actions',
    text: 'An AI agent should only access information and perform actions that fall within its approved scope. We consider permissions, action limits, validation and human approval when planning workflows that affect business systems or sensitive information.',
  },
  {
    title: 'Testing and Reliability',
    text: 'AI outputs can vary, so testing needs to cover more than whether an agent works in a demonstration. We consider expected tasks, tool use, incorrect inputs, missing information, integration errors and situations where the agent should stop or request human help.',
  },
  {
    title: 'Clear Ownership',
    text: 'You own the software we build for you.',
  },
  {
    title: 'Practical Project Communication',
    text: 'We discuss requirements, scope and commercial arrangements before development begins. Discovery is paid. If your project proceeds, the discovery fee is adjusted against the project cost.',
  },
];

const processSteps = [
  {
    title: '1. Requirements and Discovery',
    text: 'We discuss your business processes, the problems you want to address, intended users and expected outcomes. We also review relevant applications, information sources and existing workflow limitations. Discovery is a paid engagement; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Feasibility and Technical Planning',
    text: 'We assess whether an AI agent is suitable for the task. This includes reviewing available data, integration options, permissions, workflow complexity and the level of autonomy required.',
  },
  {
    title: '3. Architecture and Solution Design',
    text: 'We define how the agent will receive tasks, access information, use tools and return results. We also plan error handling, action limits, human approval and any required orchestration between agents.',
  },
  {
    title: '4. Development and Integration',
    text: 'We develop the agreed functionality and connect the agent to approved applications, APIs and information sources. Business rules and access permissions are considered as part of implementation.',
  },
  {
    title: '5. Testing and Evaluation',
    text: 'We test the agent against expected tasks and realistic business scenarios. This can include checking output quality, tool selection, integration behaviour, permissions, errors and situations that require human intervention.',
  },
  {
    title: '6. Deployment and Handover',
    text: 'Once the agreed solution has been reviewed, we prepare it for the target environment. We hand over the agreed software deliverables and technical information. Any ongoing monitoring, updates or maintenance are defined separately within the project arrangements.',
  },
];

const caseStudyResults = [
  'Document review time reduced from 3.2 hours to 42 minutes, a reduction of approximately 78%.',
  'Delivery completed in 12 weeks.',
  'Project cost was £108,000 against a £120,000 budget.',
  "Zero client data left the firm's infrastructure.",
];

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';
const caseLabel = 'mt-6 font-heading text-lg font-semibold text-primary';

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

export default function AiAgentsDevelopmentPage() {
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
              AI Agent Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build AI agents that help your business complete tasks, manage information and improve everyday
              workflows. Clickmasters provides custom AI agent development services for UK businesses looking to move
              beyond basic AI tools and automate more complex business processes.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Many organisations still rely on employees to move information between applications, review documents,
              respond to requests and complete repetitive tasks. These processes can take time and create delays,
              especially when information is spread across different systems.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We develop AI agents around your business requirements. Depending on the project, an agent can understand
              a task, retrieve relevant information, use approved tools and carry out defined actions within your
              existing software environment.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              An AI agent is software that can work towards a defined goal by interpreting instructions, accessing
              approved information, using connected tools and completing a sequence of tasks. Unlike a basic chatbot, an
              agent may be able to interact with business applications and perform actions, subject to its permissions
              and configured limits. If your requirements are focused on conversational interactions, explore our{' '}
              <Link href={`${SITE}/artificial-intelligence-ai/ai-chatbot-development`} className={heroLinkClass}>
                AI chatbot development
              </Link>{' '}
              services for your business.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters develops custom AI agents to support specific business processes. We consider the task,
              information sources, systems, permissions and level of human involvement required before defining the
              solution.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you want to automate an internal workflow, process business documents or connect different
              applications, we help establish an appropriate technical approach.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach focuses on practical business value, reliable integrations and clear control over what an
              agent can access and do.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning an AI agent? Contact Clickmasters at sales@clickmasterssoftwaredevelopmentcompany.co.uk or call
              +44 7988 576086 to discuss your requirements.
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
              Our software development and AI engineering experience help us approach AI agent projects as complete
              software solutions. We consider how an agent interacts with business data, applications, APIs and
              existing processes, rather than treating it as a standalone AI model.
            </P>
            <P>
              We focus on clear requirements, practical communication and software designed around a defined business
              need.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Agent Development Services</H2>
          <P className="max-w-5xl">
            We develop AI agent solutions based on the tasks your business wants to improve. The right approach depends
            on workflow complexity, available data, system integrations and the level of autonomy required.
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Agent Development Process</H2>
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
          <P className="max-w-5xl">
            Our AI engineering experience includes a document intelligence project for a UK law firm. Although this was
            not an AI-agent development project, it demonstrates relevant experience in building AI systems that process
            business documents and require careful handling of sensitive information.
          </P>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">AI Document Intelligence for a Law Firm</h3>
            <h4 className={caseLabel}>Challenge</h4>
            <p className={cardText}>
              The client needed to reduce the time spent reviewing property-related documents, including Land Registry
              title registers, mortgage offers, planning consents and search results. Client document data also had to
              remain within the firm&apos;s infrastructure.
            </p>
            <h4 className={caseLabel}>Solution</h4>
            <p className={cardText}>
              We developed a self-hosted AI document intelligence solution that extracted and structured information
              from documents. It used local embeddings and a retrieval-augmented generation (RAG) pipeline to support
              document-based information retrieval.
            </p>
            <p className={cardText}>
              Low-confidence outputs were flagged for fee-earner review. The solution also included human approval and
              audit records linked to source documents.
            </p>
            <h4 className={caseLabel}>Technologies</h4>
            <p className={cardText}>
              Python, Ollama, Llama 3.1 70B, Nomic Embed Text, Chroma DB, LangChain, PyMuPDF, FastAPI and React.
            </p>
            <h4 className={caseLabel}>Results</h4>
            <Bullets items={caseStudyResults} />
            <p className={cardText}>
              Read the full{' '}
              <Link href={`${SITE}/case-studies/ai-document-intelligence-law-firm`} className={linkClass}>
                AI Document Intelligence case study
              </Link>{' '}
              for the complete project details.
            </p>
            <p className={cardText}>
              This project demonstrates relevant AI, document-processing and RAG engineering experience. It should not
              be interpreted as a completed AI-agent implementation.
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {aiAgentsDevelopmentFaqs.map((f, i) => (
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

      {/* Closing contact (supplied text, no heading) */}
      <section className="relative overflow-hidden py-16 md:py-20" style={heroGradient}>
        <div className={`${WIDE} relative`}>
          <div className="max-w-4xl">
            <p className="font-body text-lg md:text-xl leading-8 text-white">
              Discuss your AI agent development project. Tell us which business process you want to improve, what
              systems are involved and what you expect an AI agent to accomplish.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/90">
              Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk
              <br />
              Phone: +44 7988 576086
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
