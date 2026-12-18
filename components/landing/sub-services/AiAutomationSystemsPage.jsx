// components/landing/sub-services/AiAutomationSystemsPage.jsx
// Dedicated content for /artificial-intelligence-ai/ai-automation-systems
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const AI_AUTOMATION_SYSTEMS_SLUG = 'ai-automation-systems';
export const AI_AUTOMATION_SYSTEMS_META_TITLE = 'AI Automation Services UK | Clickmasters';
export const AI_AUTOMATION_SYSTEMS_META_DESCRIPTION =
  'Clickmasters provides AI automation services for UK businesses, helping automate document processing, business workflows and repetitive tasks with custom AI solutions.';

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
export const aiAutomationSystemsFaqs = [
  {
    number: '1.',
    question: 'What do AI automation services include?',
    answer: [
      'AI automation services can include workflow automation, document processing, email classification, information extraction, decision support and integration with business applications. The exact scope depends on the processes and requirements being addressed.',
    ],
  },
  {
    number: '2.',
    question: 'How much do AI automation services cost in the UK?',
    answer: [
      'The cost depends on workflow complexity, data sources, integrations, AI requirements, testing and deployment needs. A straightforward process will usually require less development than a system involving several applications and review stages. We discuss the scope and commercial arrangements before development begins.',
    ],
  },
  {
    number: '3.',
    question: 'How long does it take to develop an AI automation system?',
    answer: [
      'Timelines depend on the number of workflows, integration requirements, data quality and testing needs. A focused automation project will generally involve less work than a system covering several departments. The expected delivery plan is discussed after requirements and scope have been assessed.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between AI automation and RPA?',
    answer: [
      'RPA follows defined instructions to perform repetitive tasks, such as copying information between applications. AI automation can also interpret documents, messages and other information that may not follow a fixed format. Some solutions combine both approaches.',
    ],
  },
  {
    number: '5.',
    question: 'Can AI automation integrate with our existing business software?',
    answer: [
      'Integration may be possible through APIs, webhooks, database connections or other supported methods. It depends on the software, available access and technical limitations. We assess these requirements before confirming the proposed solution.',
    ],
  },
  {
    number: '6.',
    question: 'Is AI automation secure for confidential business information?',
    answer: [
      'Security depends on the system design, data handling, hosting, access controls and third-party services involved. Requirements should be assessed before development, including how information is stored, processed and accessed. No system should be described as automatically compliant or completely risk-free.',
    ],
  },
  {
    number: '7.',
    question: 'Can employees review AI-generated results before actions are taken?',
    answer: [
      'Yes. Workflows can include human review and approval steps for uncertain, sensitive or important outputs. The level of oversight is defined according to the process, business rules and potential impact of an incorrect result.',
    ],
  },
  {
    number: '8.',
    question: 'Do AI automation systems need ongoing maintenance?',
    answer: [
      'They may need updates when connected applications, business rules, data sources or AI models change. Monitoring, testing and maintenance requirements depend on the system and should be agreed as part of the project or a separate support arrangement.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const aiAutomationSystemsFaqSchemaItems = aiAutomationSystemsFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

const heroItems = [
  'Automating repetitive administrative and back-office tasks.',
  'Extracting information from documents and transferring it into business systems.',
  'Classifying and routing emails, enquiries and records.',
  'Supporting decisions with AI analysis and defined business rules.',
  'Connecting automated workflows with existing applications.',
  'Keeping people involved in reviews, approvals and exceptions.',
];

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'AI Workflow Automation',
    intro: [
      'AI workflow automation connects tasks and information across a business process. It can help reduce repeated manual work when employees need to review messages, move information between applications or complete several steps to process a request.',
    ],
    lead: 'Depending on the workflow, this can include:',
    items: [
      'Identifying events that start an automated process.',
      'Classifying incoming information and selecting the next action.',
      'Applying business rules and routing tasks to the right team.',
      'Sending notifications and preparing follow-up actions.',
      'Recording workflow activity and handling exceptions.',
    ],
    outro: [
      'For predictable steps, we can use defined rules. AI can support tasks that require language understanding or interpretation. This helps avoid adding unnecessary complexity to simple processes.',
    ],
  },
  {
    title: 'Intelligent Document Processing',
    intro: [
      'Intelligent document processing (IDP) helps businesses extract and organise information from documents that would otherwise need manual review. It can support processes involving invoices, purchase orders, forms, contracts and other business records.',
    ],
    lead: 'A document processing workflow may include:',
    items: [
      'Receiving documents from agreed sources, such as uploads or email attachments.',
      'Using optical character recognition (OCR) to read scanned documents and images.',
      'Applying AI to identify and extract relevant information.',
      'Checking extracted fields against required formats and business rules.',
      'Flagging incomplete or uncertain results for human review.',
      'Sending validated information to an agreed application or database.',
    ],
    outro: [
      'Validation is important because document layouts and data quality can vary. The system should not treat every extracted value as correct. Review steps can help teams check uncertain information before it affects business records.',
    ],
  },
  {
    title: 'Email and Enquiry Automation',
    intro: [
      'Businesses often receive large volumes of emails and requests that need to be reviewed, categorised and passed to the right person. AI can help organise this information and support the next step in the process.',
    ],
    lead: 'Depending on the requirements, an email automation workflow can:',
    items: [
      'Classify messages by subject, intent or request type.',
      'Identify key information from incoming messages.',
      'Route enquiries to the relevant team or department.',
      'Summarise longer conversations for staff.',
      'Prepare suggested responses using approved business information.',
      'Escalate unclear, sensitive or unusual requests for human attention.',
    ],
    outro: [
      [
        'AI-generated responses can be prepared for review rather than sent automatically. This gives staff control over customer communication where accuracy or context matters. For conversational customer interactions, see our ',
        {
          text: 'AI chatbot development services',
          href: `${SITE}/artificial-intelligence-ai/ai-chatbot-development`,
        },
        ' for your business.',
      ],
    ],
  },
  {
    title: 'AI Decision Support and Business Rules',
    intro: [
      'Some business processes involve reviewing several pieces of information before deciding what should happen next. AI can help organise information, identify patterns and support decisions alongside defined business rules.',
    ],
    lead: 'Possible applications include:',
    items: [
      'Categorising requests against established criteria.',
      'Identifying missing or inconsistent information.',
      'Scoring leads against agreed business requirements.',
      'Flagging records that may need further checks.',
      'Referring uncertain cases to an appropriate employee.',
    ],
    outro: [
      'The level of automation depends on the risks involved. Important financial, legal or other high-impact decisions may require human assessment and approval. AI should support accountable business processes rather than remove necessary oversight.',
    ],
  },
  {
    title: 'RAG and Knowledge-Based Automation',
    intro: [
      'Businesses often hold useful information across policies, procedures, internal documents and knowledge bases. Retrieval-augmented generation (RAG) allows an AI system to retrieve relevant information from an approved knowledge source before generating a response.',
    ],
    lead: 'This can support workflows such as:',
    items: [
      'Finding relevant information in internal documentation.',
      'Summarising procedures and business records.',
      'Helping employees locate answers from approved knowledge sources.',
      'Supporting customer service teams with relevant guidance.',
      'Identifying contract terms or information that needs further review.',
    ],
    outro: [
      'The quality of these systems depends on the information available, how it is organised and how responses are checked. Access permissions and suitable review controls should also be considered when working with internal or confidential information.',
    ],
  },
  {
    title: 'AI Agent-Based Workflow Automation',
    intro: [
      'Some workflows require more than predefined rules and fixed automation steps. AI agents can interpret instructions, retrieve approved information, use connected tools and complete defined tasks across multiple applications. We develop agent-based automation where flexible task handling provides a practical benefit, with permissions, action limits and human approval where required.',
      [
        'For projects focused on building custom AI agents, explore our ',
        {
          text: 'AI agent development services',
          href: `${SITE}/artificial-intelligence-ai/ai-agents-development`,
        },
        ' for your business.',
      ],
    ],
  },
  {
    title: 'AI-Powered System Integration',
    intro: [
      'Automation is more useful when it can work with the applications and data your business already uses. We assess the available integration options and requirements for connecting workflows with relevant software and systems.',
      [
        'For projects where connecting AI capabilities with existing applications is the main requirement, see our ',
        {
          text: 'AI integration services',
          href: `${SITE}/artificial-intelligence-ai/ai-integration-services`,
        },
        ' for your business.',
      ],
    ],
  },
];

// Each reason may have more than one paragraph.
const reasons = [
  {
    title: 'Automation Based on Your Business Process',
    text: [
      'We consider how work is currently completed before recommending a solution. This helps identify which tasks are suitable for AI, which need standard automation and which should remain under human control.',
    ],
  },
  {
    title: 'Custom Software for Your Requirements',
    text: [
      'Every organisation has different processes and systems. We develop automation around the agreed requirements rather than assuming one standard workflow will suit every business.',
    ],
  },
  {
    title: 'Validation and Human Review',
    text: [
      'AI outputs can be incomplete or incorrect. We consider validation rules, review steps and exception handling so uncertain results can be checked before important actions are taken.',
    ],
  },
  {
    title: 'Integration with Existing Systems',
    text: [
      'Automation is more useful when it fits into the way your business already operates. We assess the available integration options and requirements for connecting workflows with relevant applications and data.',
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
    title: '1. Process Discovery',
    text: 'We discuss your business requirements and examine the workflow you want to improve. This helps identify repetitive tasks, existing systems, data sources and areas where automation may be suitable. Discovery is a paid engagement; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Requirements and Solution Design',
    text: 'We define the workflow, system requirements and proposed approach. This includes deciding where AI is useful, which steps should follow fixed rules and where human review is required.',
  },
  {
    title: '3. Development and Integration',
    text: 'We build the agreed automation components and connect them with the relevant applications or data sources. Development is based on the approved scope and system requirements.',
  },
  {
    title: '4. Testing and Validation',
    text: 'We test the workflow using relevant examples and expected outcomes. Checks can cover data extraction, business rules, integration behaviour, error handling and cases that need human review.',
  },
  {
    title: '5. Deployment and Handover',
    text: 'Once the agreed solution has been tested, we prepare it for deployment. The handover covers the completed functionality and relevant project documentation.',
  },
  {
    title: '6. Ongoing Improvements',
    text: 'Business processes and connected systems can change over time. Further support or improvements can be discussed according to the agreed project and support arrangements.',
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

export default function AiAutomationSystemsPage() {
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
              AI Automation Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Reduce repetitive work and improve business processes with AI automation services from Clickmasters. We
              help businesses identify tasks that can be automated, build AI-powered workflows and connect them with
              existing systems.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              From processing documents and sorting emails to handling information across business applications, AI
              automation can reduce manual effort and help teams work more efficiently. We design solutions around your
              processes, with validation and human review where they are needed.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Business processes often involve repeated data entry, document checks, email handling and updates across
              different systems. These tasks take time and can lead to delays or avoidable errors.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              AI automation combines artificial intelligence with software workflows and business rules to handle
              suitable tasks with less manual effort. It can interpret information in documents and messages, classify
              data, prepare responses and move information between connected applications.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Clickmasters develops custom AI automation systems around your business requirements. We first assess the
              process to understand where AI can add value and where standard software automation may be more suitable.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">Our work can include:</p>
            <Bullets items={heroItems} className="text-white/80 marker:text-accent" />
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Not every process needs AI. If a task follows simple, predictable rules, traditional workflow automation
              or robotic process automation (RPA) may be a more practical option. We consider the process before
              recommending an approach.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Looking to automate a business process? Contact Clickmasters at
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
              We bring software development and AI capabilities together to build solutions around real business
              requirements. This includes understanding existing processes, planning the system, developing the
              required functionality and testing how it works with business data and applications.
            </P>
            <P>
              Our approach focuses on practical outcomes, clear communication and solutions that fit the way your
              organisation works.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Automation Services</H2>
          <P className="max-w-5xl">
            We develop AI-powered automation for business processes where interpreting information, handling
            unstructured data or coordinating tasks can benefit from intelligent software.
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
          <H2>Our AI Automation Development Process</H2>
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
            Our AI project experience includes document intelligence work for a law firm. This was an AI document
            intelligence project, rather than a dedicated business workflow automation implementation.
          </P>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">AI Document Intelligence for a Law Firm</h3>
            <p className={cardText}>
              <strong className="font-semibold text-primary">The challenge:</strong> The law firm needed to process large
              volumes of legal documents while keeping confidential client information within its own infrastructure.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">The solution:</strong> Clickmasters developed a self-hosted
              document intelligence solution using Python, Ollama, Llama 3.1 70B, Nomic Embed Text, Chroma DB,
              LangChain, PyMuPDF, FastAPI and React.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">The outcome:</strong> The project reduced the documented
              processing time from 3.2 hours to 42 minutes, a reduction of approximately 78%. It was delivered in 12
              weeks for £108,000 against a £120,000 budget. No client data left the firm&apos;s infrastructure.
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
            {aiAutomationSystemsFaqs.map((f, i) => (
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
