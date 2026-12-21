// components/landing/sub-services/NlpPage.jsx
// Dedicated content for /nlp-computer-vision/nlp
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const NLP_SLUG = 'nlp';
export const NLP_META_TITLE = 'Natural Language Processing Services UK | Clickmasters';
export const NLP_META_DESCRIPTION =
  'Clickmasters provides natural language processing services for UK businesses, including text classification, information extraction, semantic search and NLP software integration.';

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
export const nlpFaqs = [
  {
    number: '1.',
    question: 'What are natural language processing services?',
    answer: [
      'Natural Language Processing services help software analyse and work with human language. Businesses use NLP to classify text, identify intent, extract information, analyse sentiment, summarise documents and search information by meaning.',
    ],
  },
  {
    number: '2.',
    question: 'How can NLP help customer service teams?',
    answer: [
      'NLP can classify incoming messages, recognise customer intent, identify common complaints and route support requests to the right team. It can also analyse feedback to help businesses understand recurring customer concerns.',
    ],
  },
  {
    number: '3.',
    question: 'Can you build custom NLP solutions for industry-specific language?',
    answer: [
      'Yes. A custom solution can be designed around your terminology, document formats, categories and business rules. The approach depends on the available data, the language involved and the level of accuracy required.',
    ],
  },
  {
    number: '4.',
    question: 'Can NLP process PDFs and scanned documents?',
    answer: [
      'Yes. Text-based PDFs can be processed using suitable document and NLP pipelines. Scanned PDFs and image-based documents may first require OCR to extract readable text before NLP can classify or interpret the content.',
    ],
  },
  {
    number: '5.',
    question: 'How do you measure the accuracy of an NLP solution?',
    answer: [
      'The evaluation method depends on the task. Text classification can be measured using precision, recall and F1 score. Entity extraction can be assessed by checking correctly identified entities, while semantic search can be tested for the relevance of retrieved results. Human review may also be needed for sensitive or complex outputs.',
    ],
  },
  {
    number: '6.',
    question: 'Can NLP integrate with our existing business software?',
    answer: [
      'Yes. NLP functionality can be connected through APIs to suitable CRM, ERP, support, document management and other business applications. The integration approach depends on your existing systems and technical requirements.',
    ],
  },
  {
    number: '7.',
    question: 'How much do natural language processing services cost?',
    answer: [
      'The cost depends on data readiness, project scope, model requirements, annotation, integrations, infrastructure and deployment needs. A focused classification solution will usually have a different scope from a larger document-processing or semantic-search platform. We assess your requirements before providing a project estimate.',
    ],
  },
  {
    number: '8.',
    question: 'How long does NLP development take?',
    answer: [
      'Timelines depend on the complexity of the language task, data preparation, model development, testing and integration. A focused proof of concept may require less work than a production system connected to several business applications. We define the expected stages and delivery plan during discovery.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const nlpFaqSchemaItems = nlpFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'Custom NLP Development',
    intro: [
      'We develop NLP software around your business terminology, data and operational requirements. This is useful when general-purpose tools cannot handle the language or tasks your organisation needs.',
    ],
    lead: 'Our custom NLP development can include:',
    items: [
      'Selecting suitable NLP models and processing methods.',
      'Preparing and cleaning text datasets.',
      'Developing classification and information-extraction pipelines.',
      'Adapting models to industry-specific language.',
      'Testing outputs against representative business data.',
      'Connecting NLP functionality to your applications and workflows.',
    ],
  },
  {
    title: 'Text Classification and Intent Detection',
    intro: [
      'Text classification automatically assigns messages or documents to relevant categories. Intent detection goes further by identifying what someone is trying to communicate or request.',
    ],
    lead: 'We can develop systems to:',
    items: [
      'Classify incoming emails, enquiries and support tickets.',
      'Identify customer requests, complaints and feedback.',
      'Detect message intent and assign priority categories.',
      'Sort documents by type, subject or department.',
      'Route messages to the appropriate team or workflow.',
    ],
    outro: ['This can reduce manual sorting and help staff focus on requests that need their attention.'],
  },
  {
    title: 'Named Entity Recognition and Information Extraction',
    intro: [
      'Named Entity Recognition (NER) identifies important details within written language. Custom information extraction can also identify business-specific terms and relationships that standard models may miss.',
    ],
    lead: 'Depending on your data, a solution can extract:',
    items: [
      'Names of people, companies and organisations.',
      'Dates, locations, amounts and reference numbers.',
      'Product names, contract terms and identifiers.',
      'Relevant details from emails, reports and documents.',
      'Custom entities defined by your business requirements.',
    ],
    outro: [
      'Extracted information can be returned in structured formats for validation, storage, reporting or use in another application.',
    ],
  },
  {
    title: 'NLP Document Processing and Summarisation',
    intro: [
      'Large volumes of documents can make it difficult to find important information quickly. NLP helps software classify, interpret and summarise text so teams can work with documents more efficiently.',
    ],
    lead: 'Our document-processing capabilities can include:',
    items: [
      'Document classification and automated tagging.',
      'Key information and entity extraction.',
      'Text summarisation for reports and longer documents.',
      'Identification of relevant clauses, dates and references.',
      'Document routing and structured data output.',
    ],
    outro: [
      'For scanned or image-based documents, Optical Character Recognition (OCR) may be needed to extract the text before NLP processing begins. OCR and NLP perform different tasks, but they can work together in one document workflow.',
    ],
  },
  {
    title: 'Semantic Search and Knowledge Retrieval',
    intro: [
      'Traditional search often relies on matching the exact words entered by a user. Semantic search considers the meaning of a query, helping users find relevant information even when the wording differs.',
    ],
    lead: 'We can develop semantic search for:',
    items: [
      'Internal documents and knowledge bases.',
      'Product and service information.',
      'Policies, reports and technical records.',
      'Help centres and support content.',
      'Large business document collections.',
    ],
    outro: [
      'Depending on the requirements, the solution may use text embeddings, vector search and relevance ranking. Access permissions and source-data controls can also be considered when connecting search to internal information.',
    ],
  },
  {
    title: 'Sentiment Analysis and Topic Modelling',
    intro: [
      'Customer reviews, surveys, messages and support conversations can reveal recurring concerns and opinions. NLP can help organise this feedback into information that teams can review and act on.',
    ],
    lead: 'Our solutions can identify:',
    items: [
      'Positive, negative and neutral sentiment.',
      'Common customer concerns and recurring themes.',
      'Frequently discussed products or services.',
      'Changes in feedback across channels or periods.',
      'Topics that need further investigation.',
    ],
    outro: [
      'Sentiment results depend on context, language and the quality of the source data. We test the system against relevant examples rather than treating automated sentiment labels as perfect measures of customer opinion.',
    ],
  },
  {
    title: 'Multilingual NLP and Language Processing',
    intro: [
      'Businesses working with customers or documents in different languages may need more than a single-language processing system.',
    ],
    lead: 'Depending on the languages, data and use case, we can assess and develop capabilities such as:',
    items: [
      'Language detection.',
      'Multilingual text classification.',
      'Entity extraction across supported languages.',
      'Text analysis and sentiment detection.',
      'Translation-related processing and multilingual search.',
    ],
    outro: [
      'Language coverage and performance are assessed against the actual requirements. Results can vary between languages, especially where training data or domain-specific examples are limited.',
    ],
  },
  {
    title: 'NLP API Development and Software Integration',
    intro: [
      'NLP is most useful when its output reaches the systems where work happens. We develop API-based integrations that allow applications to submit text and receive structured results.',
    ],
    lead: 'Integration can connect NLP functionality with:',
    items: [
      'CRM and ERP platforms.',
      'Customer support and ticketing systems.',
      'Web and mobile applications.',
      'Document management platforms.',
      'Databases and internal knowledge bases.',
      'Existing business workflows and reporting tools.',
    ],
    outro: [
      'Solutions can support real-time requests or scheduled batch processing, depending on data volumes, response requirements and infrastructure.',
    ],
  },
];

const reasons = [
  {
    title: '10+ Years of Software Development Experience',
    text: [
      'Clickmasters brings more than 10 years of software development experience, with 200+ projects delivered, 50+ clients served and experience across 12+ industries. This wider engineering experience helps us consider how an NLP solution fits into the software and processes around it.',
    ],
  },
  {
    title: 'Solutions Based on Your Actual Requirements',
    text: [
      'Not every language-processing task needs a large language model or a custom-trained system. We assess the problem, available data, expected output and operating requirements before selecting an approach.',
    ],
  },
  {
    title: 'Testing That Reflects Real Business Data',
    text: [
      'NLP performance depends on the task and the language it needs to process. We can evaluate classification using precision, recall and F1 score, assess entity extraction at entity level, and test search relevance against representative queries and documents.',
      'Testing also considers ambiguous wording, missed information, incorrect classifications and low-confidence results.',
    ],
  },
  {
    title: 'Software Integration and Practical Delivery',
    text: [
      'We develop NLP functionality with its intended application and workflow in mind. This helps avoid isolated models that produce results but cannot be used effectively by the business.',
    ],
  },
  {
    title: 'Clear Communication and Project Ownership',
    text: ['You own the software we build for you.'],
  },
];

const processSteps = [
  {
    title: '1. Discovery and Use-Case Assessment',
    text: "We discuss your business challenge, the language data available and what the software needs to achieve. Discovery helps establish whether NLP is suitable and defines the project's scope and requirements. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.",
  },
  {
    title: '2. Data Review and Preparation',
    text: 'We review representative text samples, data quality, formats and labelling needs. Where required, preparation may include cleaning, normalisation, annotation and dataset organisation.',
  },
  {
    title: '3. Solution and Model Selection',
    text: 'We select an appropriate approach based on the task, data, performance requirements and operating environment. Options may include rules, traditional machine learning, transformer models, fine-tuned models or LLM-based methods.',
  },
  {
    title: '4. Development and Integration',
    text: 'We build the NLP pipeline and required application components. This may include classification, extraction, search, APIs, workflow connections and supporting interfaces.',
  },
  {
    title: '5. Testing and Evaluation',
    text: 'We test the solution using representative data and agreed evaluation criteria. We review errors, missed entities, incorrect results and edge cases, then refine the system where needed.',
  },
  {
    title: '6. Deployment and Ongoing Improvement',
    text: 'After approval, we deploy the solution to the agreed environment and provide the relevant documentation and handover. Ongoing support can include monitoring, troubleshooting, performance reviews and model updates as business needs change.',
  },
];

const project = {
  title: 'AI Document Intelligence for a UK Law Firm',
  challenge:
    'A law firm needed to reduce the time spent processing large volumes of documents while keeping confidential client data within its own infrastructure.',
  solution:
    "Clickmasters delivered an AI document intelligence solution designed around the firm's processing requirements and infrastructure constraints.",
  outcomes: [
    'Processing time reduced from 3.2 hours to 42 minutes.',
    'A 78% reduction in processing time.',
    'Delivered over a 12-week project.',
    "No client data left the firm's infrastructure during processing.",
  ],
};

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

const heroText = 'mt-5 font-body text-lg leading-8 text-white/80';

export default function NlpPage() {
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
              Natural Language Processing Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Turn unstructured business text into useful information with custom Natural Language Processing (NLP)
              services from Clickmasters. We develop NLP solutions that help businesses classify messages, extract
              information, analyse customer feedback, process documents and find relevant information across large text
              collections.
            </p>
            <p className={heroText}>
              Whether you need to improve customer service, reduce manual document handling or make business data easier
              to search, we build language-processing software around your data, systems and workflows.
            </p>
            <p className={heroText}>
              Our approach covers use-case assessment, data preparation, NLP model development, testing, software
              integration and deployment. We help you choose a suitable solution based on your requirements, not simply
              the latest AI trend.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">Discuss your NLP project with Clickmasters.</p>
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
              clients served and experience across 12+ industries. We build custom software and AI solutions around
              business requirements, helping organisations turn complex technical needs into practical applications.
            </P>
            <P>
              Our experience in software engineering, data and AI helps us consider how an NLP solution fits into the
              wider systems and processes around it.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Natural Language Processing Services and Solutions</H2>
          <P className="max-w-5xl">
            Clickmasters provides natural language processing services for UK businesses that need to work more
            effectively with emails, documents, customer messages, reviews and other text-based information.
          </P>
          <P className="max-w-5xl">
            Our solutions help software recognise patterns in language and turn unstructured text into information that
            business applications can use. Depending on the task, this may involve traditional machine learning,
            transformer models, large language models (LLMs) or a combination of approaches. For broader predictive and
            data-driven applications, explore our{' '}
            <Link href={`${SITE}/machine-learning-ml`} className={linkClass}>
              machine learning services
            </Link>
            . Where a wider AI project also requires visual analysis or spoken-language processing, we provide related{' '}
            <Link href={`${SITE}/nlp-computer-vision/computer-vision`} className={linkClass}>
              computer vision services
            </Link>{' '}
            and{' '}
            <Link href={`${SITE}/nlp-computer-vision/speech-recognition`} className={linkClass}>
              Speech Recognition services
            </Link>
            .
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
          <H2>Why Choose Clickmasters for NLP Development?</H2>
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
          <H2>Our Natural Language Processing Development Process</H2>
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

      {/* Project experience */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Relevant AI Project Experience</H2>
          <P className="max-w-5xl">
            Our verified project experience includes AI and data-intensive software development. The following example
            demonstrates related document-processing experience; it is not presented as a completed NLP case study.
          </P>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">{project.title}</h3>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Challenge:</strong> {project.challenge}
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Solution:</strong> {project.solution}
            </p>
            <p className={cardText}>
              <strong className="font-semibold text-primary">Verified outcomes:</strong>
            </p>
            <Bullets items={project.outcomes} />
          </article>
          <P className="max-w-5xl">
            This project demonstrates our experience building AI solutions for document-heavy workflows where processing
            time and data handling matter. It should not be taken as a claim that the project used the specific NLP
            services described on this page.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {nlpFaqs.map((f, i) => (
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
