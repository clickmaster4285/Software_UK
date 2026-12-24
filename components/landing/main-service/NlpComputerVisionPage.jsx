// components/landing/main-service/NlpComputerVisionPage.jsx
// Dedicated content for /nlp-computer-vision (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const NLP_CV_META_TITLE = 'NLP & Computer Vision Development Services UK | ClickMasters';
export const NLP_CV_META_DESCRIPTION =
  'ClickMasters provides NLP and computer vision development services in the UK, including document processing, chatbots, image analysis and video analytics.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const nlpComputerVisionSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision',
      name: 'NLP & Computer Vision Development Services UK | ClickMasters',
      description:
        'ClickMasters provides NLP and computer vision development services in the UK, including document processing, chatbots, image analysis and video analytics.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision#service',
      name: 'NLP & Computer Vision Development Services',
      serviceType: 'NLP & Computer Vision Development Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision',
      description:
        'ClickMasters provides NLP and computer vision development services in the UK, including document processing, chatbots, image analysis and video analytics.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'NLP & Computer Vision Development Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Natural Language Processing (NLP) Development' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'NLP-Based Chatbot Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Document Processing and Intelligence' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Computer Vision Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Video Analytics and Visual Monitoring' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Combined NLP and Computer Vision Solutions' },
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision#breadcrumb',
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
          name: 'NLP & Computer Vision Development Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/nlp-computer-vision#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the difference between NLP and computer vision?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NLP helps software process written or spoken language. Computer vision helps software analyse images and video. NLP can classify text or extract information from documents, while computer vision can identify objects, analyse images or detect visual defects.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can NLP and computer vision work together?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. They can be combined when a process involves both text and images. For example, a document system can read a scanned page, extract its text and identify important information. The best design depends on the document types and the required results.',
          },
        },
        {
          '@type': 'Question',
          name: 'What types of businesses can use NLP development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NLP can support businesses that handle large volumes of text, including customer messages, documents, reports and internal knowledge. Possible applications include document processing, text classification, semantic search, summarisation and chatbots.',
          },
        },
        {
          '@type': 'Question',
          name: 'What data is needed for a computer vision project?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It depends on the task. A project may need labelled images or video showing the objects, conditions or defects the system must recognise. Image quality, variety, labelling accuracy and the availability of representative test examples all affect feasibility.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you measure AI model accuracy?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The evaluation method depends on the task. NLP projects may use precision, recall and F1 score. Computer vision projects may use measures such as detection accuracy, precision and recall. Testing should also examine false positives, missed results and performance on examples not used during development.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you integrate NLP or computer vision into existing software?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Integration requirements can be considered during solution design. Depending on the existing system, this may involve APIs, databases, application interfaces or business workflow connections. The available integration options depend on your software and technical environment.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do NLP and computer vision development services cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the problem, data quality, model approach, application features, integrations, testing and deployment requirements. A solution using an existing model may have different costs from one that needs custom model development and data annotation. We discuss the requirements during a paid discovery phase before defining the project scope and cost.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the software developed for my project?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You own the software we build for you, subject to the agreed project terms. Third-party software, libraries, pretrained models and external services may have separate licence terms.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

// Bullet items may be a plain string or { label, text } for "Label: text" bullets.
const services = [
  {
    title: 'Natural Language Processing (NLP) Development',
    intro: [
      'NLP helps software process and understand human language. It can turn large volumes of text into organised information that teams and business applications can use.',
    ],
    lead: 'Our NLP development work can include:',
    items: [
      {
        label: 'Text classification',
        text: 'Sort emails, messages, feedback and documents into relevant categories.',
      },
      {
        label: 'Named Entity Recognition (NER)',
        text: 'Identify details such as names, dates, organisations, locations and other important information in text.',
      },
      {
        label: 'Sentiment and intent analysis',
        text: 'Identify the tone or likely purpose of customer messages to support service and communication workflows.',
      },
      {
        label: 'Text summarisation',
        text: 'Create shorter summaries of longer documents, reports and conversations.',
      },
      {
        label: 'Semantic search',
        text: 'Help users find information by meaning and context rather than relying only on exact keyword matches.',
      },
      {
        label: 'Language processing',
        text: 'Support tasks such as language detection and multilingual text handling where required.',
      },
    ],
    outro: [
      'These capabilities can help reduce manual reading and sorting, make information easier to find and support more consistent business processes.',
    ],
  },
  {
    title: 'NLP-Based Chatbot Development',
    intro: [
      'NLP-based chatbots help users interact with business information through everyday language. They can support customer service, internal knowledge access and defined business workflows.',
    ],
    lead: 'A chatbot solution can include:',
    items: [
      'Understanding user questions and identifying intent.',
      'Finding relevant answers from approved business information.',
      'Connecting to selected business systems through APIs.',
      'Passing complex or uncertain requests to a human team member.',
      'Supporting conversation history and relevant context where appropriate.',
      'Providing a way to review and improve responses over time.',
    ],
    outro: [
      "The chatbot's knowledge, permissions and actions should be designed around its intended use. It should not provide information or perform actions that the user is not authorised to access.",
    ],
  },
  {
    title: 'Document Processing and Intelligence',
    intro: [
      'Businesses often receive information through contracts, forms, reports, scanned documents and other files. Document processing solutions can help extract and organise that information.',
    ],
    lead: 'Depending on the document types and requirements, a solution may use OCR, document image processing, NLP and language models to:',
    items: [
      'Read text from scanned documents and images.',
      'Identify document types and relevant sections.',
      'Extract fields such as dates, names, reference numbers and figures.',
      'Organise extracted information into structured data.',
      'Search across document collections.',
      'Flag missing, unclear or inconsistent information for review.',
    ],
    outro: [
      'The quality of the source documents affects the results. We consider scan quality, document layouts, data permissions and validation requirements when planning the solution.',
    ],
  },
  {
    title: 'Computer Vision Development',
    intro: [
      'Computer vision enables software to analyse images and identify useful visual information. It can support tasks that would otherwise require people to review large numbers of images or perform repeated visual checks.',
    ],
    lead: 'Our computer vision solutions can be designed around requirements such as:',
    items: [
      { label: 'Image classification', text: 'Assign images to defined categories.' },
      { label: 'Object detection', text: 'Identify and locate objects within an image.' },
      {
        label: 'Image segmentation',
        text: 'Separate an image into regions or objects for more detailed analysis.',
      },
      {
        label: 'Visual inspection',
        text: 'Help identify visible defects or differences in products and components.',
      },
      { label: 'Image recognition', text: 'Recognise selected objects, patterns or visual features.' },
      { label: 'OCR', text: 'Extract printed or handwritten text from suitable images and documents.' },
    ],
    outro: [
      'The model and evaluation method depend on the task. For example, identifying a defect may require a different approach from counting objects or classifying images.',
    ],
  },
  {
    title: 'Video Analytics and Visual Monitoring',
    intro: [
      'Computer vision can also process video and camera feeds to identify objects, events and movement. The solution needs to account for the camera setup, video quality, operating conditions and processing requirements.',
    ],
    lead: 'A video analytics application may include:',
    items: [
      'Object detection and tracking across video frames.',
      'Counting selected objects or events.',
      'Monitoring defined areas or activities.',
      'Processing recorded footage or supported live feeds.',
      'Sending relevant results to an application or dashboard.',
    ],
    outro: [
      'Real-world conditions such as poor lighting, camera movement, blocked views and changes in the environment can affect performance. These conditions should be included in testing wherever possible.',
    ],
  },
  {
    title: 'Combined NLP and Computer Vision Solutions',
    intro: [
      'Some business processes involve both written and visual information. NLP and computer vision can work together to process that information and produce structured results.',
      'For example, a document workflow may use computer vision and OCR to read a scanned page, then NLP to identify important details and organise them into fields. Validation rules and human review can help manage uncertain results.',
      'Combined solutions can support document intelligence, image and text search, visual document understanding and other workflows where information comes from more than one format.',
    ],
  },
];

const reasons = [
  {
    title: 'Solutions based on your business requirements',
    text: 'We start by understanding the task you want to improve. This helps determine whether NLP, computer vision, an existing AI service or a combination of technologies is appropriate.',
  },
  {
    title: 'Practical technical decisions',
    text: 'A custom model is not always necessary. An existing model or API may be suitable for some tasks, while others may need adaptation or custom development. We consider the available data, expected results, cost and deployment needs before recommending an approach.',
  },
  {
    title: 'Integration with your software',
    text: 'An AI model is more useful when its output can support a real business process. We consider how the solution will connect with your existing applications, databases and workflows.',
  },
  {
    title: 'Attention to data and testing',
    text: 'Data quality affects AI performance. We consider the examples available for development and testing, including different document formats, image conditions and less common cases. Testing should help show where the system works well and where further review is needed.',
  },
  {
    title: 'Support beyond development',
    text: 'AI applications may need updates as data, business requirements and operating conditions change. We can discuss testing, maintenance and support requirements as part of the project.',
  },
];

const processSteps = [
  {
    title: '1. Requirements and paid discovery',
    text: 'We discuss your business problem, users, current systems and expected outcomes during a paid discovery phase. We also review the available data and identify important technical questions.',
  },
  {
    title: '2. Data and feasibility review',
    text: 'We assess whether the available text, documents, images or video are suitable for the intended task. This may include reviewing data quality, permissions, labelling needs and possible technical approaches.',
  },
  {
    title: '3. Solution design',
    text: 'We define the proposed system, model approach, application requirements, integrations and deployment considerations. The scope is based on the agreed requirements.',
  },
  {
    title: '4. Development and integration',
    text: 'We build the required AI capabilities and connect them to the relevant application or workflow. Development may include data processing, model configuration or training where appropriate, APIs and user-facing features.',
  },
  {
    title: '5. Testing and review',
    text: 'We test the solution against agreed requirements and representative examples. Results are reviewed for errors, uncertain outputs and performance under relevant conditions. Any required changes are discussed with you.',
  },
  {
    title: '6. Deployment and ongoing support',
    text: 'After approval, we prepare the agreed solution for deployment. We can also discuss maintenance, monitoring, updates and further development based on your needs.',
  },
];

const faqs = [
  {
    question: '1. What is the difference between NLP and computer vision?',
    answer:
      'NLP helps software process written or spoken language. Computer vision helps software analyse images and video. NLP can classify text or extract information from documents, while computer vision can identify objects, analyse images or detect visual defects.',
  },
  {
    question: '2. Can NLP and computer vision work together?',
    answer:
      'Yes. They can be combined when a process involves both text and images. For example, a document system can read a scanned page, extract its text and identify important information. The best design depends on the document types and the required results.',
  },
  {
    question: '3. What types of businesses can use NLP development?',
    answer:
      'NLP can support businesses that handle large volumes of text, including customer messages, documents, reports and internal knowledge. Possible applications include document processing, text classification, semantic search, summarisation and chatbots.',
  },
  {
    question: '4. What data is needed for a computer vision project?',
    answer:
      'It depends on the task. A project may need labelled images or video showing the objects, conditions or defects the system must recognise. Image quality, variety, labelling accuracy and the availability of representative test examples all affect feasibility.',
  },
  {
    question: '5. How do you measure AI model accuracy?',
    answer:
      'The evaluation method depends on the task. NLP projects may use precision, recall and F1 score. Computer vision projects may use measures such as detection accuracy, precision and recall. Testing should also examine false positives, missed results and performance on examples not used during development.',
  },
  {
    question: '6. Can you integrate NLP or computer vision into existing software?',
    answer:
      'Yes. Integration requirements can be considered during solution design. Depending on the existing system, this may involve APIs, databases, application interfaces or business workflow connections. The available integration options depend on your software and technical environment.',
  },
  {
    question: '7. How much do NLP and computer vision development services cost?',
    answer:
      'The cost depends on the problem, data quality, model approach, application features, integrations, testing and deployment requirements. A solution using an existing model may have different costs from one that needs custom model development and data annotation. We discuss the requirements during a paid discovery phase before defining the project scope and cost.',
  },
  {
    question: '8. Who owns the software developed for my project?',
    answer:
      'You own the software we build for you, subject to the agreed project terms. Third-party software, libraries, pretrained models and external services may have separate licence terms.',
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
      {items.map((item) =>
        typeof item === 'string' ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.label}>
            <strong className="font-semibold text-primary">{item.label}:</strong> {item.text}
          </li>
        )
      )}
    </ul>
  );
}

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function NlpComputerVisionPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nlpComputerVisionSchema).replace(/</g, '\\u003c') }}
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
              NLP &amp; Computer Vision Development Services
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
              NLP and Computer Vision Solutions Built Around Your Business
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              Turn business text, documents, images and video into useful information with custom NLP and computer
              vision solutions. ClickMasters develops AI-powered software to help UK businesses process information,
              automate manual tasks and improve how their applications use data.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need to extract information from documents, understand customer messages, inspect images or
              analyse video, we can help plan and build a solution around your requirements. We also integrate AI
              capabilities into existing business applications and workflows.
            </p>
            <p className="mt-8 inline-block rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-body text-base md:text-lg text-white backdrop-blur-sm">
              Discuss your NLP or computer vision project with ClickMasters. Arrange a paid discovery call to discuss
              your requirements, data, technical options and next steps.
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
              ClickMasters is a London-based software development company working with businesses across the UK. We
              design, build and support custom software,{' '}
              <Link href="/artificial-intelligence-ai" className={linkClass}>
                AI-powered applications
              </Link>{' '}
              and system integrations.
            </P>
            <P>
              Our company-wide experience includes 10+ years in software development, 200+ projects delivered, 50+
              clients served and 12+ industries served. We use this experience to understand the business problem
              before recommending a technical solution.
            </P>
            <P>
              NLP and computer vision projects often involve more than selecting an AI model. They can require data
              preparation, model evaluation, application development, integration and ongoing support. We consider
              these parts together so the finished solution can fit into the way your business works.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our NLP and Computer Vision Development Services</H2>
            <P>
              We develop solutions that help software understand written language and visual information. The right
              approach depends on your data, business process, accuracy needs and operating environment.
            </P>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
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

      <ServiceHubLinks parentPath="/nlp-computer-vision" />

      {/* Why Choose ClickMasters */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose ClickMasters</H2>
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
          <H2>Our Process</H2>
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

      {/* Case studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                <Link href="/case-studies/medtech-ai-wound-assessment-community" className={linkClass}>
                  MedTech AI Wound Assessment
                </Link>
              </h3>
              <p className={cardText}>
                <strong className="text-primary">Challenge:</strong> The project required AI to analyse wound images and
                support the assessment of wound conditions and healing progress.
              </p>
              <p className={cardText}>
                <strong className="text-primary">Solution:</strong> The project used a MobileNetV3 machine learning
                model trained using 42,000 licensed annotated wound images and 8,000 additional images. On-device inference was
                implemented using Core ML and TensorFlow Lite.
              </p>
              <p className={`${cardText} font-semibold text-primary`}>Reported results:</p>
              <Bullets
                items={[
                  '89% agreement with expert nurses on healing trajectory.',
                  '94% sensitivity for pressure-ulcer detection.',
                  '97% automated SNOMED CT coding.',
                ]}
              />
              <p className={cardText}>
                This project demonstrates ClickMasters&apos; experience with image-based machine learning, computer
                vision and on-device inference.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                <Link href="/case-studies/ai-document-intelligence-law-firm" className={linkClass}>
                  AI-Powered Document Intelligence
                </Link>
              </h3>
              <p className={cardText}>
                <strong className="text-primary">Challenge:</strong> A law firm needed to reduce the time spent
                reviewing documents while keeping client data within its own infrastructure.
              </p>
              <p className={cardText}>
                <strong className="text-primary">Solution:</strong> The project used Llama 3.1 70B, Chroma DB and a
                retrieval-augmented generation (RAG) pipeline to support document search and review.
              </p>
              <p className={cardText}>
                <strong className="text-primary">Outcome:</strong> Document review time fell from 3.2 hours to 42
                minutes per transaction, a 78% reduction. The project was delivered in 12 weeks for £108,000, below the
                £120,000 budget. Zero client data left the firm&apos;s infrastructure.
              </p>
              <p className={cardText}>
                This is a related AI document-intelligence example. It demonstrates document processing and retrieval
                workflows, rather than custom NLP model training.
              </p>
            </article>
          </div>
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
            Discuss Your NLP or Computer Vision Project
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            If you want to automate document processing, analyse images or video, or add language understanding to an
            existing application, speak with ClickMasters about your requirements.
          </p>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Arrange a paid discovery call to discuss the problem, available data and a suitable development approach.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-heading text-base font-semibold text-primary shadow-lg transition hover:bg-white/90"
          >
            Contact ClickMasters
            <ChevronRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
