// components/landing/sub-services/AiModelDevelopmentPage.jsx
// Dedicated content for /artificial-intelligence-ai/ai-model-development
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const AI_MODEL_DEVELOPMENT_SLUG = 'ai-model-development';
export const AI_MODEL_DEVELOPMENT_META_TITLE = 'Custom AI Model Development UK | Clickmasters';
export const AI_MODEL_DEVELOPMENT_META_DESCRIPTION =
  'Clickmasters develops custom AI models for UK businesses, including machine learning, deep learning, predictive analytics and model deployment.';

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
export const aiModelDevelopmentFaqs = [
  {
    number: '1.',
    question: 'How much does custom AI model development cost?',
    answer: [
      'The cost depends on the problem, data readiness, model complexity, training requirements, integrations and deployment environment. A project using an existing model may require less development than one involving extensive data preparation and custom training. We scope the work before providing a project estimate.',
    ],
  },
  {
    number: '2.',
    question: 'How long does it take to develop a custom AI model?',
    answer: [
      'Timelines depend on the data, technical complexity, evaluation requirements and integrations. A focused proof of concept will usually involve less work than a production system. We establish a realistic delivery plan after reviewing the project requirements.',
    ],
  },
  {
    number: '3.',
    question: 'Do we need to train an AI model from scratch?',
    answer: [
      'No. Many business projects can use an existing model, transfer learning or fine-tuning. Training from scratch is considered when the requirements justify it and suitable data and resources are available.',
    ],
  },
  {
    number: '4.',
    question: 'Can you develop an AI model using our existing business data?',
    answer: [
      'Yes, where the data is suitable and can be used for the intended purpose. We assess its quality, format, volume, relevance and any preparation or labelling requirements before recommending a model approach.',
    ],
  },
  {
    number: '5.',
    question: 'Which technologies and frameworks can be used?',
    answer: [
      'The choice depends on the model and application. Relevant technologies may include Python, PyTorch, TensorFlow, scikit-learn and pre-trained model frameworks. We select the tools according to the project rather than using one fixed technology stack.',
    ],
  },
  {
    number: '6.',
    question: 'How do you measure the performance of a custom AI model?',
    answer: [
      'We choose evaluation measures based on the task. Classification models may use precision, recall and F1 score, while prediction models may use MAE or RMSE. We also review errors and test the model on data not used during training.',
    ],
  },
  {
    number: '7.',
    question: 'Can a custom AI model be integrated with our existing software?',
    answer: [
      'Yes. Depending on the requirements, a model can be exposed through an API and connected to business applications, databases or other systems. Integration needs are assessed during planning.',
    ],
  },
  {
    number: '8.',
    question: 'Do you provide support after the model is deployed?',
    answer: [
      'Post-deployment support can be included in the project scope. Depending on the model, this may cover monitoring, maintenance, performance reviews, troubleshooting and retraining when data or business requirements change.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const aiModelDevelopmentFaqSchemaItems = aiModelDevelopmentFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'Custom Machine Learning Model Development',
    intro: [
      'We develop machine learning models for business problems that involve finding patterns, making predictions or classifying information. The model and learning method are selected according to the task and the quality of the available data.',
    ],
    lead: 'This work can include:',
    items: [
      'Reviewing the business problem and defining measurable objectives.',
      'Assessing historical data, data quality and available features.',
      'Selecting suitable algorithms and model approaches.',
      'Preparing datasets for training, validation and testing.',
      'Developing and evaluating models against agreed performance measures.',
      'Reviewing errors and refining the model where required.',
    ],
    outro: [
      'Applications may include demand forecasting, risk assessment, customer segmentation, anomaly detection and classification. The appropriate solution depends on the available evidence and the business decision the model needs to support.',
    ],
  },
  {
    title: 'Deep Learning Model Development',
    intro: [
      'For problems involving complex patterns, images, language or large volumes of data, deep learning may be appropriate. We assess whether a neural-network approach is justified before selecting a suitable architecture.',
    ],
    lead: 'Depending on the requirements, development may involve:',
    items: [
      'Convolutional Neural Networks (CNNs) for image-related tasks.',
      'Transformer-based architectures for suitable language and sequence tasks.',
      'Transfer learning using relevant pre-trained models.',
      'Training and validation using prepared datasets.',
      'Performance testing and error analysis.',
      'Model optimisation for the intended deployment environment.',
    ],
    outro: [
      'Deep learning is not necessary for every AI project. We consider data availability, model complexity, performance needs and operating costs when choosing an approach.',
    ],
  },
  {
    title: 'Natural Language Processing and Computer Vision Models',
    intro: [
      'AI models can help software understand written information and visual content. We develop solutions for suitable language and image-processing requirements, based on the task and available data.',
    ],
    lead: 'Potential capabilities include:',
    items: [
      'Text classification and document categorisation.',
      'Named entity recognition and information extraction.',
      'Image classification and object detection.',
      'Visual inspection and image analysis.',
      'Text and document processing.',
      'Feature extraction and pattern recognition.',
    ],
    outro: [
      'These capabilities can support document workflows, information processing and image-based applications. The model must be evaluated against representative examples before it is used in important business processes.',
    ],
  },
  {
    title: 'Predictive Analytics and Forecasting Models',
    intro: [
      'Predictive models use historical data to estimate likely outcomes. They can help businesses identify trends, assess risks and make more informed operational decisions.',
    ],
    lead: 'Our development work can include:',
    items: [
      'Reviewing historical data and identifying relevant patterns.',
      'Selecting suitable forecasting or prediction methods.',
      'Developing regression, classification or time-series models.',
      'Measuring prediction errors against suitable baselines.',
      'Testing how the model performs on unseen data.',
      'Preparing outputs for use in business applications and reporting systems.',
    ],
    outro: [
      'Possible applications include demand forecasting, customer behaviour analysis, operational planning and risk estimation. Predictions should support informed decisions, not be treated as guaranteed outcomes.',
    ],
  },
  {
    title: 'Custom AI Model Adaptation and Fine-Tuning',
    intro: [
      'Training a model from scratch is not always necessary. A suitable pre-trained model may provide a stronger starting point, reducing the amount of training and development required.',
    ],
    lead: 'Where the use case supports it, model adaptation can involve:',
    items: [
      'Assessing suitable pre-trained or foundation models.',
      'Reviewing the task-specific examples and data available.',
      'Selecting an appropriate fine-tuning or transfer-learning approach.',
      'Testing model behaviour against defined requirements.',
      'Comparing results with the original model or an agreed baseline.',
      'Reviewing deployment and infrastructure requirements.',
    ],
    outro: [
      [
        'Fine-tuning changes a model through additional training. Retrieval-Augmented Generation (RAG), by contrast, supplies relevant information to a model at query time. We consider these different approaches according to the problem rather than assuming that every project needs a newly trained model. For projects requiring ',
        {
          text: 'generative AI development',
          href: `${SITE}/artificial-intelligence-ai/generative-ai-solutions`,
        },
        ' we also consider suitable foundation models and adaptation approaches.',
      ],
    ],
  },
  {
    title: 'AI Model Evaluation and Deployment',
    intro: [
      'A model that performs well during development still needs to be tested for its intended working environment. We assess its results, limitations and operational requirements before production use.',
    ],
    lead: 'This can include:',
    items: [
      'Evaluating the model using separate validation and test datasets, where appropriate.',
      'Measuring suitable metrics, such as precision, recall, F1 score, MAE or RMSE.',
      'Reviewing incorrect predictions and potential data bias.',
      'Preparing model-serving interfaces or APIs where required.',
      'Integrating the model with relevant software systems.',
      'Documenting model behaviour, limitations and deployment requirements.',
    ],
    outro: [
      [
        "Deployment may use cloud or private infrastructure, depending on the project's security, performance and operational needs. Monitoring and retraining arrangements can also be scoped where ongoing model performance needs to be managed. Where a project requires connections between AI capabilities and existing applications, our ",
        {
          text: 'AI integration services',
          href: `${SITE}/artificial-intelligence-ai/ai-integration-services`,
        },
        ' can support the wider software integration requirements.',
      ],
      [
        'For specialist training, tuning and optimisation work, see our ',
        {
          text: 'AI Model Training & Optimisation Services',
          href: `${SITE}/machine-learning-ml/model-training-optimization`,
        },
        ' for more details.',
      ],
    ],
  },
];

// Each reason may have more than one paragraph.
const reasons = [
  {
    title: 'A Solution Based on Your Actual Requirements',
    text: [
      'We start with the business problem rather than assuming a particular algorithm or model is needed. You receive an approach based on the task, data, expected outcomes and technical constraints.',
    ],
  },
  {
    title: 'The Right Model Development Approach',
    text: [
      'A custom model, pre-trained model, fine-tuning or another AI approach may be suitable depending on the project. We assess the options so you can make an informed decision about development effort, performance and operating costs.',
    ],
  },
  {
    title: 'Testing Beyond a Headline Accuracy Score',
    text: [
      'A single accuracy figure does not explain how a model behaves in real situations. We consider relevant performance measures, test data, error patterns and limitations so results can be assessed against the intended use.',
    ],
  },
  {
    title: 'Software Integration in Mind',
    text: [
      'An AI model often needs to exchange information with existing applications, databases or business systems. We consider these requirements during planning to help avoid treating the model as an isolated component.',
    ],
  },
  {
    title: 'Clear Communication and Project Ownership',
    text: ['You own the software we build for you.'],
  },
  {
    title: 'Consideration for Data and Security',
    text: [
      'We assess how project data needs to be accessed, processed and stored. Where personal data is involved, the solution must account for relevant obligations under UK GDPR and the Data Protection Act 2018. Specific controls depend on the data and deployment requirements.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Business Requirements and Discovery',
    text: 'We discuss the problem, intended users, business objectives and expected model outputs. We also identify performance requirements, constraints and how success should be assessed. Discovery is a paid engagement; if you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Data Readiness Assessment',
    text: 'We review the available data, its quality, format, volume and suitability for the intended task. This helps identify missing information, preparation work, labelling needs and potential limitations before model development.',
  },
  {
    title: '3. Model Selection and Solution Design',
    text: 'We compare suitable approaches, which may include traditional machine learning, deep learning, transfer learning or adapting a pre-trained model. The proposed design considers performance needs, data requirements, infrastructure and integration.',
  },
  {
    title: '4. Data Preparation and Model Development',
    text: 'We prepare the agreed datasets and develop the selected model. Depending on the project, this may involve feature engineering, training, fine-tuning, validation and iterative improvements.',
  },
  {
    title: '5. Testing and Performance Evaluation',
    text: 'We test the model using data separate from its training examples. We review suitable performance metrics, errors and limitations, then refine the solution where the results show a need for improvement.',
  },
  {
    title: '6. Integration and Deployment',
    text: 'Once the model meets the agreed requirements, we prepare it for the intended environment. This may include API development, application integration, deployment configuration and technical documentation.',
  },
  {
    title: '7. Handover and Ongoing Support',
    text: "We provide the agreed deliverables and handover information. Monitoring, maintenance, performance reviews and retraining can be scoped according to the model's purpose and the support your business requires.",
  },
];

const documentIntelligenceResults = [
  'Reduced document processing time from 3.2 hours to 42 minutes, a reduction of approximately 78%.',
  'Delivered the project in 12 weeks.',
  'Project cost was £108,000 against a £120,000 budget.',
  "Kept client data within the client's infrastructure.",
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

export default function AiModelDevelopmentPage() {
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
              Custom AI Model Development for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Build AI models around your business data, requirements and goals with Clickmasters. We provide custom AI
              model development services for UK businesses that need more than the standard capabilities of
              off-the-shelf tools.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you want to predict business outcomes, identify patterns, classify information or develop a model
              for a specialist task, we help you choose a suitable approach and build a solution around it. This may
              involve developing a machine learning model, adapting a pre-trained model or using an existing foundation
              model where that is the better option.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our work covers requirements, data assessment, model development, testing and deployment. We focus on
              practical performance, reliable integration and a solution that can support your business as its needs
              change.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning a custom AI project? Contact Clickmasters at sales@clickmasterssoftwaredevelopmentcompany.co.uk
              or call +44 7988 576086 to discuss your requirements.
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
              We bring software engineering and applied AI experience to projects that need to work beyond a proof of
              concept. Our team considers the wider system around a model, including its data sources, application
              requirements, integrations and deployment environment.
            </P>
            <P>
              This helps businesses plan AI development as part of a working software solution. We discuss technical
              options, project scope and practical requirements before development begins, so you understand the
              proposed approach and what it is expected to deliver.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Custom AI Model Development Services</H2>
          <P className="max-w-5xl">
            Custom AI model development involves designing or adapting an AI model to perform a defined task using
            suitable data and technical methods. Unlike a general-purpose AI tool, a custom model is developed around
            the requirements, information and operating conditions of a particular business.
          </P>
          <P className="max-w-5xl">
            The right approach depends on what you want the model to do. Some projects need a model trained for a
            specific prediction task. Others can use a pre-trained model with further adaptation. We assess the use
            case, available data, performance requirements and deployment environment before recommending a
            development approach.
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
          <H2>Our Custom AI Model Development Process</H2>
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
          <H2>AI Project Experience</H2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">AI Document Intelligence for a Law Firm</h3>
              <p className={cardText}>
                A law firm needed a way to process documents more efficiently while keeping client information within
                its own infrastructure. Clickmasters developed a self-hosted AI document intelligence solution designed
                around that requirement.
              </p>
              <p className={cardText}>
                The solution used Python, Ollama, Llama 3.1 70B, Nomic Embed Text, Chroma DB, LangChain, PyMuPDF,
                FastAPI and React.
              </p>
              <p className={cardText}>Reported project outcomes included:</p>
              <Bullets items={documentIntelligenceResults} />
              <p className={cardText}>
                Read the full{' '}
                <Link href={`${SITE}/case-studies/ai-document-intelligence-law-firm`} className={linkClass}>
                  AI Document Intelligence case study
                </Link>{' '}
                for the complete project details.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                AI Wound Assessment for a Community Medtech Solution
              </h3>
              <p className={cardText}>
                Clickmasters worked on an AI-supported wound assessment solution designed for a community healthcare
                setting. The project combined mobile software, AI-based image assessment and healthcare data
                integration.
              </p>
              <p className={cardText}>The technology included React Native, FastAPI, MobileNetV3 and FHIR R4.</p>
              <p className={cardText}>
                The project supported a workflow designed for a community serving 84,000 patients. Reported
                documentation time changed from 8.4 minutes to 3.1 minutes.
              </p>
              <p className={cardText}>
                Read the full{' '}
                <Link href={`${SITE}/case-studies/medtech-ai-wound-assessment-community`} className={linkClass}>
                  AI Wound Assessment case study
                </Link>{' '}
                for the complete project details.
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
            {aiModelDevelopmentFaqs.map((f, i) => (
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
