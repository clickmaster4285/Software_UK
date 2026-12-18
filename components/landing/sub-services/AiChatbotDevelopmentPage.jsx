// components/landing/sub-services/AiChatbotDevelopmentPage.jsx
// Dedicated content for /artificial-intelligence-ai/ai-chatbot-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const AI_CHATBOT_DEVELOPMENT_SLUG = 'ai-chatbot-development';
export const AI_CHATBOT_DEVELOPMENT_META_TITLE = 'AI Chatbot Development Services UK | Clickmasters';
export const AI_CHATBOT_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters provides AI chatbot development services for UK businesses, building custom AI chatbots for customer support, internal knowledge and business workflows.';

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
export const aiChatbotDevelopmentFaqs = [
  {
    number: '1.',
    question: 'What are AI chatbot development services?',
    answer: [
      'AI chatbot development services involve designing and building conversational software that uses artificial intelligence to understand questions and generate relevant responses. A custom business chatbot can use approved company information and, where required, connect with existing applications and workflows.',
    ],
  },
  {
    number: '2.',
    question: 'What types of AI chatbots can you develop?',
    answer: [
      'Depending on project requirements, solutions can include customer support chatbots, website enquiry assistants, internal knowledge chatbots, document-based RAG chatbots and lead qualification assistants. The features and channels are agreed during project discovery.',
    ],
  },
  {
    number: '3.',
    question: "Can an AI chatbot use our company's documents and information?",
    answer: [
      'Yes, a chatbot can be designed to retrieve information from approved business documents and knowledge sources. A RAG approach can help provide relevant information to the language model when answering questions. Document quality, retrieval accuracy and access permissions need to be considered.',
    ],
  },
  {
    number: '4.',
    question: 'Can you integrate an AI chatbot with our website, CRM or helpdesk?',
    answer: [
      'Integrations can be developed where the required platform provides suitable APIs or other supported connection methods. The project scope defines what information the chatbot can access, what data it can submit and which actions require approval.',
    ],
  },
  {
    number: '5.',
    question: 'Can an AI chatbot transfer customers to a human?',
    answer: [
      'Yes, human handover can be included where it is part of the agreed solution. For example, a chatbot can direct a user to a support team when a question is outside its scope, requires human judgement or cannot be answered reliably. The available handover method depends on the connected support system.',
    ],
  },
  {
    number: '6.',
    question: 'How do you protect information used by an AI chatbot?',
    answer: [
      'Security measures depend on the data and deployment requirements. Relevant considerations include access controls, data minimisation, retention rules, secure API access and validation of chatbot actions. UK GDPR and the Data Protection Act 2018 should also be considered when personal data is processed. No single chatbot configuration guarantees compliance.',
    ],
  },
  {
    number: '7.',
    question: 'How much does AI chatbot development cost in the UK, and how long does it take?',
    answer: [
      "The cost and delivery time depend on the chatbot's complexity, AI model, knowledge sources, required integrations, security needs and testing scope. A simple website chatbot will have different requirements from an enterprise solution connected to internal systems. We discuss the scope and commercial arrangements during paid discovery.",
    ],
  },
  {
    number: '8.',
    question: 'Does an AI chatbot need maintenance after launch?',
    answer: [
      'It may need updates as business information, connected systems, security requirements and AI models change. Knowledge sources may need refreshing, and chatbot responses should be reviewed against real usage and changing requirements. Any ongoing maintenance or support arrangements should be agreed as part of the project scope.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const aiChatbotDevelopmentFaqSchemaItems = aiChatbotDevelopmentFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: '1. Custom AI Chatbot Development',
    intro: [
      "We build AI chatbots around your business processes, customer requirements and preferred communication style. The chatbot's purpose and boundaries are defined before development begins.",
    ],
    lead: 'Depending on the agreed scope, development can include:',
    items: [
      'Custom conversation flows and response behaviour.',
      'Integration with suitable large language models (LLMs).',
      'Business-specific instructions, rules and fallback responses.',
      'Context handling for follow-up questions.',
      'A conversational interface aligned with your website or application.',
      'Testing against expected questions and real business scenarios.',
    ],
    outro: ['The result is a chatbot designed around a defined business purpose rather than a generic template.'],
  },
  {
    title: '2. AI Customer Support Chatbot Development',
    intro: [
      'An AI customer service chatbot can help users find answers to common questions without waiting for a member of your team. It can also help organise enquiries before they reach your support staff.',
    ],
    lead: 'Depending on your requirements, features may include:',
    items: [
      'Answers based on approved FAQs, product information and support content.',
      'Responses to common service and account enquiries.',
      'Context-aware handling of follow-up questions.',
      'Collection of relevant information before support escalation.',
      'Human handover for complex, sensitive or unsupported requests.',
      'Integration with suitable customer support systems where required.',
    ],
    outro: [
      'The chatbot should recognise when it cannot provide a reliable answer instead of keeping customers in an unhelpful conversation.',
    ],
  },
  {
    title: '3. Internal Business Knowledge Chatbots',
    intro: [
      'Employees often spend time searching through policies, procedures, documents and internal resources. An internal AI chatbot can provide a conversational way to find relevant information.',
    ],
    lead: 'Possible capabilities include:',
    items: [
      'Searching approved internal documents and knowledge sources.',
      'Answering questions about company procedures and guidance.',
      'Retrieving relevant information from selected business content.',
      'Supporting follow-up questions within a conversation.',
      'Applying access permissions where the underlying systems support them.',
      'Referring employees to source information for further review.',
    ],
    outro: [
      "This can make internal information easier to access while keeping the chatbot's knowledge within its agreed scope.",
    ],
  },
  {
    title: '4. RAG-Based AI Chatbot Development',
    intro: [
      'Retrieval-augmented generation (RAG) allows an AI chatbot to retrieve relevant information from approved business sources before generating an answer. It is useful when a chatbot needs to work with company documents rather than rely only on general model knowledge.',
    ],
    lead: 'A RAG-based solution may include:',
    items: [
      'Document ingestion and text extraction.',
      'Preparation and organisation of business knowledge.',
      'Embeddings and vector database storage.',
      'Semantic search to retrieve relevant content.',
      'Context supplied to the language model when generating responses.',
      'Source references where supported by the implementation.',
      'Testing for missing, conflicting or outdated information.',
    ],
    outro: [
      'RAG does not guarantee that every answer will be correct. Source quality, retrieval relevance and response testing all affect the result.',
    ],
  },
  {
    title: '5. AI Sales and Lead Qualification Chatbots',
    intro: [
      'A website chatbot can help visitors understand your services and submit relevant enquiries. It can also collect information that helps your team decide how to respond.',
    ],
    lead: 'Depending on the agreed requirements, this may include:',
    items: [
      'Answering questions about products or services.',
      'Asking relevant qualification questions.',
      'Collecting contact and enquiry details.',
      'Directing users towards suitable information or next steps.',
      'Passing submitted information to an agreed system.',
      'Supporting appointment or sales enquiry workflows where integrations allow.',
    ],
    outro: [
      'The conversation should help visitors move forward without asking unnecessary questions or making unsupported promises.',
    ],
  },
  {
    title: '6. AI Chatbot Integration and Workflow Connections',
    intro: [
      'A chatbot becomes more useful when it can work with the systems that support your business. Integrations must be designed around available APIs, access permissions and the actions the chatbot is allowed to perform.',
    ],
    lead: 'Potential integration areas include:',
    items: [
      'Customer relationship management (CRM) systems.',
      'Helpdesk and ticketing platforms.',
      'Ecommerce and product information systems.',
      'Booking and enquiry applications.',
      'Internal databases and business software.',
      'Existing websites and applications through suitable APIs.',
    ],
    outro: [
      'Integration scope is assessed individually. We define which information the chatbot can retrieve, what information it can submit and which actions require additional checks or human approval.',
      [
        'For businesses exploring wider ',
        {
          text: 'AI integration services',
          href: `${SITE}/artificial-intelligence-ai/ai-integration-services`,
        },
        ' we can also consider how chatbot functionality fits into existing applications and workflows.',
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Software Development Experience',
    text: 'With 10+ years of software development experience and 200+ delivered projects, we understand that a chatbot must fit into a wider application and business environment. We consider the systems, data and workflows around the conversational interface.',
  },
  {
    title: 'Built Around Your Requirements',
    text: "Every business has different customers, information and processes. We define the chatbot's purpose, supported questions, response boundaries and required features around your actual needs.",
  },
  {
    title: 'Clear Knowledge and Response Boundaries',
    text: 'A chatbot should not pretend to know something it cannot verify. We consider approved information sources, fallback responses and escalation requirements so its expected behaviour is clear.',
  },
  {
    title: 'Attention to Security and Data Handling',
    text: 'Chatbot projects may involve personal information or confidential business documents. Security considerations include access permissions, data minimisation, appropriate retention and controls around connected systems. The right measures depend on the information processed and the project environment.',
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
    text: 'We discuss the business problem, intended users and expected outcomes. We identify the questions the chatbot should handle, the information it needs and the tasks that may require integration. Discovery is a paid engagement; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Knowledge and Technical Planning',
    text: 'We consider the available information sources, data quality, access requirements and existing systems. We then define a suitable architecture, AI model approach and integration scope.',
  },
  {
    title: '3. Conversation and Solution Design',
    text: 'We plan how users will interact with the chatbot, how it handles follow-up questions and what happens when information is missing. We also define response boundaries and human handover requirements.',
  },
  {
    title: '4. Development and Integration',
    text: 'Our team develops the agreed chatbot features, connects approved knowledge sources and implements the required application integrations. Access permissions and business rules are considered as part of the implementation.',
  },
  {
    title: '5. Testing and Review',
    text: 'We test the chatbot against expected questions, follow-up conversations, missing information and relevant edge cases. Where integrations are involved, we also check data flow, permissions and error handling. Issues identified during review are addressed before handover.',
  },
  {
    title: '6. Deployment and Handover',
    text: 'Once the agreed solution has been reviewed and accepted, it can be prepared for deployment in the target environment. Handover covers the agreed software deliverables and relevant technical information.',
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

export default function AiChatbotDevelopmentPage() {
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
              AI Chatbot Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Give customers and employees a more useful way to find information and get help. Clickmasters provides AI
              chatbot development services for UK businesses that want to handle enquiries, access business knowledge
              and improve everyday workflows.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              A generic chatbot may answer simple questions but struggle with your products, policies, systems and
              customer needs. We develop custom AI chatbots around your business requirements, using suitable AI models,
              approved information sources and agreed application integrations.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need a customer support chatbot, an internal knowledge assistant or a chatbot connected to
              existing business systems, we can help define the right solution.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              An effective business chatbot needs more than a conversational interface. It needs to understand the
              purpose of each interaction, use relevant information, follow business rules and recognise when a question
              requires human attention.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach focuses on the practical requirements behind the chatbot: what it should answer, which
              information it can access, what actions it may perform and how its responses will be tested.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              We work towards solutions that fit your existing processes rather than forcing your team to change how
              everything operates.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning an AI chatbot? Contact Clickmasters at sales@clickmasterssoftwaredevelopmentcompany.co.uk or call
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
              Our experience in software development and AI engineering helps us approach chatbot projects as complete
              software solutions. This includes understanding business requirements, working with data, developing
              application features and considering how different systems need to communicate.
            </P>
            <P>
              We focus on clear project scope, practical communication and software that addresses a defined business
              need.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Chatbot Development Services</H2>
          <P className="max-w-5xl">
            We develop custom chatbot solutions based on the users, information and workflows involved in each project.
            The exact features, integrations and technical approach are agreed during discovery.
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
          <H2>Our AI Chatbot Development Process</H2>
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
            Our AI engineering experience includes document intelligence for a UK law firm. Although this was not a
            chatbot project, it demonstrates relevant experience in building AI systems that work with business
            documents and require careful handling of sensitive information.
          </P>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">AI Document Intelligence for a Law Firm</h3>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Challenge:</strong> A law firm needed to review
              property-related documents, including Land Registry title registers, mortgage offers, planning consents
              and search results. The client required document data to remain within its own infrastructure.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Solution:</strong> Clickmasters developed a self-hosted AI
              document intelligence solution. The system used document extraction, local embeddings and
              retrieval-augmented generation to identify and structure relevant information. Low-confidence outputs
              were flagged for fee-earner review, with human approval and source-linked audit records.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Technologies:</strong> Python, Ollama, Llama 3.1 70B,
              Nomic Embed Text, Chroma DB, LangChain, PyMuPDF, FastAPI and React.
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Reported results:</strong>
            </p>
            <Bullets items={caseStudyResults} />
            <p className={cardText}>
              This project demonstrates relevant AI, document-processing and RAG engineering experience. It should not
              be interpreted as a completed chatbot implementation.
            </p>
            <p className={cardText}>
              Read the full{' '}
              <Link href={`${SITE}/case-studies/ai-document-intelligence-law-firm`} className={linkClass}>
                AI Document Intelligence case study
              </Link>{' '}
              for the complete project details.
            </p>
          </article>
          <P className="max-w-5xl">
            Our chatbot work may also relate to wider{' '}
            <Link href={`${SITE}/artificial-intelligence-ai/generative-ai-solutions`} className={linkClass}>
              generative AI development
            </Link>{' '}
            or{' '}
            <Link href={`${SITE}/artificial-intelligence-ai/ai-agents-development`} className={linkClass}>
              AI agent development
            </Link>{' '}
            depending on the requirements of the project.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {aiChatbotDevelopmentFaqs.map((f, i) => (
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
              Discuss your AI chatbot development requirements. Tell us what you want the chatbot to do, who will use it
              and which business systems or information it needs to work with.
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
