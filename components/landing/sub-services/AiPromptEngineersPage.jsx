// components/landing/sub-services/AiPromptEngineersPage.jsx
// Dedicated content for /artificial-intelligence-ai/ai-prompt-engineers
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const AI_PROMPT_ENGINEERS_SLUG = 'ai-prompt-engineers';
export const AI_PROMPT_ENGINEERS_META_TITLE = 'AI Prompt Engineering Services UK | Clickmasters';
export const AI_PROMPT_ENGINEERS_META_DESCRIPTION =
  'Clickmasters provides AI prompt engineering services for UK businesses, designing and optimising prompts for more consistent, relevant and reliable AI applications.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';
const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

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
export const aiPromptEngineersFaqs = [
  {
    number: '1.',
    question: 'What is AI prompt engineering?',
    answer: [
      'AI prompt engineering is the process of designing and improving instructions given to an AI model. It helps define the task, provide relevant context and guide the expected response. Businesses use it to make AI applications more consistent and useful for specific workflows.',
    ],
  },
  {
    number: '2.',
    question: 'What is included in AI prompt engineering services?',
    answer: [
      'Depending on the project, services can include custom prompt design, system prompt architecture, LLM prompt optimisation, context and RAG prompting, AI agent instructions, structured outputs, evaluation and testing. The exact scope depends on your application and requirements.',
    ],
  },
  {
    number: '3.',
    question: 'Can prompt engineering reduce AI hallucinations?',
    answer: [
      'Clear instructions and relevant source information can help reduce some incorrect or unsupported responses. However, prompt engineering cannot eliminate hallucinations. Retrieval, data quality, output validation, evaluation and human review may also be needed.',
    ],
  },
  {
    number: '4.',
    question: 'How do you test and evaluate AI prompts?',
    answer: [
      'Prompts can be tested using representative inputs and defined evaluation criteria. Responses are reviewed for relevance, instruction adherence, accuracy against available sources and format. Testing different cases also helps identify weaknesses and regressions after changes.',
    ],
  },
  {
    number: '5.',
    question: 'Can you optimise prompts for existing AI applications and AI agents?',
    answer: [
      'Yes. Prompt improvements can be considered for existing AI applications, subject to access to the relevant prompts, model and technical setup. For AI agents, the work may also involve task instructions, tool-use boundaries and rules for handling incomplete information.',
    ],
  },
  {
    number: '6.',
    question: 'How do you protect AI applications against prompt injection?',
    answer: [
      "Protection requires more than prompt instructions. Appropriate measures can include separating trusted instructions from untrusted content, limiting tool permissions, validating inputs and outputs, and requiring human approval for sensitive actions. The controls depend on the application's design and risks.",
    ],
  },
  {
    number: '7.',
    question: 'How much do AI prompt engineering services cost, and how long do they take?',
    answer: [
      'Cost and delivery time depend on the number of prompts, model requirements, application complexity, integrations, testing needs and available data. A focused prompt improvement project will differ from work involving an existing AI application or multi-step workflow. We discuss scope and requirements before confirming project costs and timescales.',
    ],
  },
  {
    number: '8.',
    question: 'Do AI prompts need maintenance when models change?',
    answer: [
      "They may. Model updates, new application features, changes in source data and different user requests can affect prompt behaviour. Relevant prompts should be reviewed and tested when these changes occur to check that they continue to meet the application's requirements.",
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const aiPromptEngineersFaqSchemaItems = aiPromptEngineersFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'Custom AI Prompt Design and Optimisation',
    intro: [
      'A useful prompt needs to explain the task, provide relevant context and set clear expectations for the response. We design and refine prompts around the specific tasks your AI application needs to perform.',
    ],
    lead: 'Our prompt design work can include:',
    items: [
      'Defining the purpose and expected outcome of each prompt.',
      'Writing clear instructions, roles and task requirements.',
      'Adding relevant examples and supporting context.',
      'Setting response length, tone, format and content requirements.',
      'Defining boundaries for information the model should not assume.',
      'Reviewing responses and refining prompts against business requirements.',
    ],
    outro: ['This helps reduce ambiguity and gives the AI model clearer instructions to follow.'],
  },
  {
    title: 'System Prompt Architecture',
    intro: [
      'System prompts establish important instructions and behavioural expectations for an AI application. They help define how the model should respond, what role it should perform and which rules it should follow.',
    ],
    lead: 'We can develop system prompt structures that include:',
    items: [
      'Application roles and core instructions.',
      'Business-specific terminology and response rules.',
      'Instructions for handling missing or unclear information.',
      'Tone, formatting and output requirements.',
      'Boundaries around unsupported answers and restricted tasks.',
      'Separate instructions for different application functions.',
    ],
    outro: [
      'A well-organised system prompt gives your application a clearer foundation for handling different user requests.',
    ],
  },
  {
    title: 'Large Language Model Prompt Engineering',
    intro: [
      'Different large language models can interpret instructions and produce responses in different ways. A prompt that works well with one model may need adjustments when used with another.',
    ],
    lead: 'Our LLM prompt engineering work considers the model and application requirements. This can include:',
    items: [
      'Developing prompts for generative AI applications.',
      'Adapting instructions to the selected model and its capabilities.',
      'Using zero-shot and few-shot prompting where appropriate.',
      'Improving task instructions and response consistency.',
      'Defining structured output requirements.',
      'Reviewing prompts when models or application requirements change.',
    ],
    outro: [
      'This is useful when building AI features that need to perform specific tasks rather than simply generate general responses.',
    ],
  },
  {
    title: 'Context Engineering and RAG Prompting',
    intro: [
      'AI responses depend on more than the prompt itself. The information supplied to the model also affects the quality and relevance of its answers.',
      'For applications that use retrieval-augmented generation (RAG), we can help structure prompts to work with relevant information retrieved from documents, knowledge bases or other connected sources.',
    ],
    lead: 'This may involve:',
    items: [
      'Explaining how retrieved information should be used.',
      'Instructing the model to distinguish supplied facts from assumptions.',
      'Setting rules for answers when relevant information is unavailable.',
      'Defining source-based response requirements.',
      'Structuring context for different tasks.',
      'Supporting clear and relevant answers based on available information.',
    ],
    outro: [
      'Prompt engineering and context engineering work together. Better instructions cannot compensate for missing, outdated or unreliable source information, so the wider data and retrieval process also matters.',
    ],
  },
  {
    title: 'AI Agent Prompt Engineering',
    intro: [
      'AI agents may need to interpret requests, select tools and complete tasks through several steps. Their instructions must clearly define what they can do and when they should stop or request further input.',
    ],
    lead: 'We can help structure prompts for AI agent workflows, including:',
    items: [
      "Defining the agent's role and objectives.",
      'Setting task-specific instructions and constraints.',
      'Describing when tools or connected functions should be used.',
      'Establishing rules for handling incomplete information.',
      'Defining when human approval is required.',
      'Structuring responses and task handovers.',
    ],
    outro: [
      [
        'For more advanced requirements, this work can form part of a wider ',
        {
          text: 'AI agent development project',
          href: `${SITE}/artificial-intelligence-ai/ai-agents-development`,
        },
        ' for your business.',
      ],
    ],
  },
  {
    title: 'Structured Output and Response Validation',
    intro: [
      "Some AI applications need responses in a predictable format so that other parts of the software can process them. We design prompt instructions around the required output and the application's validation needs.",
    ],
    lead: 'This can include:',
    items: [
      'Structured responses such as JSON.',
      'Defined fields and expected data types.',
      'Formatting and content restrictions.',
      'Instructions for missing or uncertain values.',
      'Output checks before information is passed to another system.',
      'Error handling for responses that do not meet requirements.',
    ],
    outro: [
      'Prompt instructions can improve format consistency, but application-level validation is still important. Your software should check outputs before using them in business processes.',
    ],
  },
  {
    title: 'Prompt Evaluation and Testing',
    intro: [
      'A prompt that produces a good answer once may not perform consistently across different requests. Testing helps identify where instructions need improvement and whether changes affect existing behaviour.',
    ],
    lead: 'Our prompt evaluation work can include:',
    items: [
      'Creating representative test inputs.',
      'Defining expected response characteristics.',
      'Testing common requests and unusual cases.',
      'Comparing responses from different prompt versions.',
      'Checking instruction adherence and output formats.',
      'Reviewing incorrect, incomplete or irrelevant responses.',
      'Refining prompts based on evaluation findings.',
    ],
    outro: [
      'For applications where reliability matters, evaluation should continue as prompts, models, data and requirements change.',
    ],
  },
  {
    title: 'Prompt Security and Guardrails',
    intro: [
      'AI applications can receive misleading instructions through user input, uploaded documents, retrieved content or connected tools. Prompt engineering should therefore be considered alongside wider application security.',
    ],
    lead: 'We can help define prompt-level instructions and response boundaries as part of an agreed AI application, including:',
    items: [
      'Separating trusted application instructions from user-provided content.',
      'Defining how the model should handle untrusted information.',
      'Setting restrictions around sensitive tasks and responses.',
      'Establishing rules for tool use and human approval.',
      'Defining input and output validation requirements.',
      'Considering prompt injection risks during application design.',
    ],
    outro: [
      'Prompts alone cannot guarantee protection against prompt injection. Security also depends on application architecture, access permissions, data handling and controls around connected tools.',
    ],
  },
];

const reasons = [
  {
    title: 'Software Development Experience',
    text: 'Prompt engineering often needs to work alongside application logic, APIs, databases and existing business systems. Our software development experience helps us consider these connections when planning an AI solution.',
  },
  {
    title: 'A Focus on Your Business Requirements',
    text: 'We start with the task your AI application needs to perform. This helps keep prompt design relevant to your users, processes, information and expected outputs.',
  },
  {
    title: 'Testing Beyond the First Response',
    text: 'We consider different inputs and potential failure cases rather than judging a prompt from one successful example. Testing helps identify where instructions need refinement.',
  },
  {
    title: 'Clear Technical Decisions',
    text: 'We explain the purpose of the proposed prompt approach and how it fits the wider application. If a problem also requires better data, retrieval or software controls, we consider those requirements rather than relying on prompts alone.',
  },
  {
    title: 'Software Ownership',
    text: 'You own the software we build for you.',
  },
  {
    title: 'Direct Communication',
    text: 'We discuss requirements, technical decisions and project progress with you throughout the agreed work. You can understand what is being developed, how it is being tested and what is included in the delivery.',
  },
];

const processSteps = [
  {
    title: '1. Understand Your Requirements',
    text: 'We discuss the business task, intended users and problems with your current AI outputs. We identify what the model needs to do and what a useful response should look like. Discovery is a paid engagement; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Review the AI Model and Application',
    text: 'We consider the selected model, existing prompts, available data and application workflow. This helps identify whether the main issue is prompt design, missing context, output handling or another technical requirement.',
  },
  {
    title: '3. Design the Prompt Structure',
    text: 'We develop the relevant instructions, system prompts, examples, context requirements and response rules. The structure is based on the tasks your AI application needs to handle.',
  },
  {
    title: '4. Test and Evaluate Responses',
    text: 'We test prompts against representative inputs and different scenarios. We review instruction adherence, relevance, output format and how the application handles incomplete or unexpected information.',
  },
  {
    title: '5. Refine and Validate',
    text: 'We improve the prompt structure based on test findings. Where changes affect existing behaviour, we review the relevant test cases again to identify regressions.',
  },
  {
    title: '6. Deliver and Handover',
    text: 'We provide the agreed prompt and related development deliverables, along with relevant documentation and handover information. Any integration, deployment or ongoing maintenance requirements are agreed upon within the project scope.',
  },
];

const caseStudySolution = [
  'PDF ingestion and document information extraction.',
  'A retrieval-augmented generation (RAG) pipeline.',
  'Local embeddings and vector storage.',
  'Structured JSON outputs.',
  'Document-specific prompt templates.',
  'Confidence scores to identify uncertain results.',
  'Human review and approval for low-confidence outputs.',
  'Audit trails linking results to source documents and approvers.',
];

const caseStudyOutcomes = [
  'Document review time reduced from 3.2 hours to 42 minutes.',
  'Approximately 78% reduction in review time.',
  'Delivered in 12 weeks.',
  'Completed at £108,000 against a £120,000 budget.',
  "Zero client data left the firm's infrastructure.",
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

export default function AiPromptEngineersPage() {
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
              AI Prompt Engineering Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Get more useful and consistent results from your AI applications with professional AI prompt engineering
              from Clickmasters. We help businesses design, improve and test the instructions that guide large language
              models, generative AI applications and intelligent workflows.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Poorly designed prompts can lead to irrelevant answers, inconsistent responses, incorrect information and
              unnecessary manual work. We develop structured prompts around your business requirements, available data
              and intended outcomes. This helps your AI applications follow instructions more clearly, return
              information in the required format and support real business tasks.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you are developing a new AI application or improving an existing system, our AI prompt engineering
              services help you build a more controlled approach to AI interactions. We can also support projects
              involving{' '}
              <Link href={`${SITE}/artificial-intelligence-ai/generative-ai-solutions`} className={heroLinkClass}>
                generative AI development
              </Link>{' '}
              and{' '}
              <Link href={`${SITE}/artificial-intelligence-ai/llm-applications-development`} className={heroLinkClass}>
                LLM applications development
              </Link>{' '}
              for your business.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Need better results from your AI application? Contact Clickmasters at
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
              Our experience in software development helps us approach prompt engineering as part of a wider technical
              solution. We consider how prompts interact with the AI model, application logic, business data and user
              requirements, rather than treating them as standalone instructions.
            </P>
            <P>
              We work to understand what your AI application needs to achieve and how its responses will be used. This
              helps us develop prompt structures that fit the intended workflow and can be tested before they are used
              in practice.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Prompt Engineering Services</H2>
          <P className="max-w-5xl">
            We provide AI prompt engineering services for businesses that need more controlled and useful results from
            their AI systems. The work can cover prompt design, system instructions, contextual information, output
            requirements and testing, depending on your application.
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
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Prompt Engineering Process</H2>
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
            <h3 className="font-heading text-2xl font-bold text-primary">
              AI Document Intelligence for a UK Law Firm
            </h3>
            <p className={cardText}>
              A UK law firm needed to reduce the time spent reviewing property-related legal documents, including title
              registers, mortgage offers, planning consents and search results. It also required client document data
              to remain within the firm&apos;s infrastructure.
            </p>
            <p className={cardText}>
              Clickmasters delivered a self-hosted AI document intelligence solution designed around these requirements.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">The solution included:</strong>
            </p>
            <Bullets items={caseStudySolution} />
            <p className={cardText}>
              <strong className="font-semibold text-primary">Technologies used:</strong> Python, Ollama (Llama 3.1
              70B), Nomic Embed Text, Chroma DB, LangChain, PyMuPDF, FastAPI and React.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Reported project outcomes:</strong>
            </p>
            <Bullets items={caseStudyOutcomes} />
            <p className={cardText}>
              This project demonstrates our experience with prompt templates, contextual information, structured AI
              outputs and human review within a real business application. It was an AI document intelligence project,
              rather than a standalone prompt engineering engagement.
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
            {aiPromptEngineersFaqs.map((f, i) => (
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
