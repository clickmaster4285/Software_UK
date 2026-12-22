// components/landing/sub-services/ModelTrainingOptimizationPage.jsx
// Dedicated content for /machine-learning-ml/model-training-optimization
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const MODEL_TRAINING_OPTIMIZATION_SLUG = 'model-training-optimization';
export const MODEL_TRAINING_OPTIMIZATION_META_TITLE = 'AI Model Training Services UK | Clickmasters';
export const MODEL_TRAINING_OPTIMIZATION_META_DESCRIPTION =
  'Clickmasters provides AI model training and optimisation services for UK businesses, including custom training, fine-tuning, evaluation and production optimisation.';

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
export const modelTrainingOptimizationFaqs = [
  {
    number: '1.',
    question: 'How much do AI model training services cost?',
    answer: [
      'The cost depends on the dataset, model type, data preparation, training method, evaluation requirements, computing resources and deployment scope. A focused fine-tuning project will have different requirements from a new training pipeline with production integration. We define the scope and provide a project estimate after paid discovery.',
    ],
  },
  {
    number: '2.',
    question: 'How long does AI model training take?',
    answer: [
      'The timeline depends on data readiness, model complexity, training experiments and validation requirements. Data preparation and integration can take as much time as the training itself. We establish a realistic delivery plan after assessing the project.',
    ],
  },
  {
    number: '3.',
    question: 'How much data is needed to train an AI model?',
    answer: [
      'There is no fixed minimum. Requirements depend on the task, model architecture, data quality, number of classes and complexity of the examples. A suitable pre-trained model may also reduce the amount of data required for some applications.',
    ],
  },
  {
    number: '4.',
    question: 'What is the difference between model training and fine-tuning?',
    answer: [
      'Training develops a model through a defined learning process using a dataset. Fine-tuning starts with a pre-trained model and adapts it to a more specific task. The right choice depends on your data, objectives, available models and performance requirements.',
    ],
  },
  {
    number: '5.',
    question: 'Can you improve an AI model that we already use?',
    answer: [
      "Yes. We can assess an existing model's data, configuration, evaluation results and production performance. Depending on the cause of the problem, improvements may involve data preparation, feature selection, hyperparameter tuning, fine-tuning or inference optimisation.",
    ],
  },
  {
    number: '6.',
    question: 'How do you measure AI model performance?',
    answer: [
      "We select evaluation measures based on the model's purpose. These may include precision, recall, F1 score, ROC-AUC, PR-AUC, MAE or RMSE. We can also review false predictions, calibration, edge cases and performance against a baseline using independent test data.",
    ],
  },
  {
    number: '7.',
    question: 'Can you integrate a trained model with our existing software?',
    answer: [
      'Yes. Depending on the project, a trained model can be connected to existing applications through APIs and suitable model-serving components. Integration requirements may include databases, backend services, cloud infrastructure and user-facing software.',
    ],
  },
  {
    number: '8.',
    question: 'How do you protect our data during model training?',
    answer: [
      'Data handling requirements are assessed before training begins. Depending on the project, safeguards may include controlled access, data minimisation, secure storage, encryption, access logging and defined retention arrangements. We consider relevant requirements under UK GDPR and the Data Protection Act 2018, based on the data and intended use.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const modelTrainingOptimizationFaqSchemaItems = modelTrainingOptimizationFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'Custom AI Model Training',
    intro: [
      'We train machine learning models around specific business tasks, using suitable data, algorithms and evaluation methods. The aim is to build a model that performs reliably on relevant examples, rather than simply producing a high training score.',
    ],
    lead: 'This can include:',
    items: [
      "Reviewing the business problem and defining the model's intended output.",
      'Selecting suitable machine learning algorithms or neural network architectures.',
      'Preparing training configurations, loss functions and learning parameters.',
      'Running training experiments and reviewing model behaviour.',
      'Comparing results against a baseline model.',
      'Refining the model based on validation results and error analysis.',
    ],
    outro: [
      'Depending on the task, the approach may involve supervised or unsupervised learning, transfer learning or deep learning.',
    ],
  },
  {
    title: 'Training Data Preparation and Annotation',
    intro: [
      'The quality of training data has a direct effect on what a model can learn. We assess and prepare available datasets so they are suitable for the intended training process.',
    ],
    lead: 'Our data preparation work can include:',
    items: [
      'Cleaning incomplete, inconsistent or duplicated records.',
      'Handling missing values and imbalanced classes.',
      'Structuring datasets and preparing relevant features.',
      'Labelling and annotating examples where supervised learning requires them.',
      'Reviewing data quality, relevance and historical coverage.',
      'Checking for data leakage that could produce misleading evaluation results.',
      'Creating appropriate training, validation and test datasets.',
    ],
    outro: [
      'Where data contains personal or confidential information, its access, use, storage and retention requirements are considered as part of the project.',
    ],
  },
  {
    title: 'AI Model Fine-Tuning and Transfer Learning',
    intro: [
      'Fine-tuning adapts an existing trained model to a more specific task or business requirement. It can be a practical alternative to training a model from scratch when a suitable pre-trained model is available.',
    ],
    lead: 'We assess whether fine-tuning is appropriate and can work on:',
    items: [
      'Reviewing the existing model and its suitability for your use case.',
      'Preparing relevant examples and training data.',
      'Selecting suitable fine-tuning methods and training configurations.',
      'Applying transfer learning where appropriate.',
      'Comparing the adapted model with the original version.',
      'Testing whether the model performs reliably on unseen examples.',
    ],
    outro: [
      'For language models, the right approach depends on whether the requirement concerns model behaviour, task performance or access to changing business information. Fine-tuning is not automatically the best solution for every AI application.',
    ],
  },
  {
    title: 'Hyperparameter Tuning and Model Optimisation',
    intro: [
      'Hyperparameters control aspects of the training process, such as learning rate, batch size, model depth and regularisation. Choosing suitable values can affect model performance, training time and generalisation.',
    ],
    lead: 'Our optimisation work can include:',
    items: [
      'Defining and testing suitable hyperparameter search spaces.',
      'Using Optuna for structured optimisation experiments.',
      'Comparing grid search, random search and Bayesian optimisation where appropriate.',
      'Adjusting learning rates, batch sizes and regularisation settings.',
      'Reviewing feature importance and selecting useful inputs.',
      'Diagnosing overfitting and underfitting.',
      'Comparing model versions using consistent evaluation methods.',
    ],
    outro: [
      "The objective is to find a configuration that meets the project's performance requirements without unnecessary training or computing costs.",
    ],
  },
  {
    title: 'AI Model Evaluation and Validation',
    intro: [
      'A model should be tested on data that was not used to train it. This helps show whether it can generalise to new examples rather than simply memorising its training data.',
    ],
    lead: 'We can evaluate models using:',
    items: [
      'Training, validation and independent test datasets.',
      'Cross-validation methods suited to the dataset and task.',
      'Precision, recall and F1 score for classification tasks.',
      'ROC-AUC and PR-AUC are suitable for classification evaluation.',
      'MAE, RMSE and R² for relevant regression tasks.',
      'Calibration and threshold assessment where prediction confidence matters.',
      'Baseline comparisons and business-specific performance measures.',
    ],
    outro: [
      'We also review false positives, false negatives and difficult examples. The most useful metrics depend on the real cost of different types of errors in your application.',
    ],
  },
  {
    title: 'Model Error Analysis and Performance Improvement',
    intro: [
      'A single accuracy score does not explain why a model makes incorrect predictions. Error analysis helps identify weaknesses that may otherwise remain hidden.',
    ],
    lead: 'We investigate issues such as:',
    items: [
      'Poor performance on particular classes or data segments.',
      'Overfitting, underfitting and weak generalisation.',
      'Data imbalance, inconsistent labels and missing information.',
      'Incorrect predictions and recurring edge cases.',
      'Unreliable confidence scores or unsuitable decision thresholds.',
      'Differences between validation results and real-world performance.',
    ],
    outro: [
      'Based on the findings, we can recommend changes to the data, features, training configuration or model architecture. Each change is assessed against the same agreed evaluation criteria.',
    ],
  },
  {
    title: 'Model Compression and Inference Optimisation',
    intro: [
      'A model may need to run faster, use less memory or operate within limited computing resources. Model compression and inference optimisation help address these production requirements.',
    ],
    lead: 'Depending on the model, work can include:',
    items: [
      'Quantisation to reduce numerical precision and memory requirements.',
      'Pruning to remove selected model weights or structures.',
      'Knowledge distillation to train a smaller model using a larger model as a teacher.',
      'ONNX export where it supports the required deployment environment.',
      'Inference benchmarking for response time and throughput.',
      'Testing resource use and output quality after optimisation.',
    ],
    outro: [
      'These techniques involve trade-offs. We compare the resulting model with the original to check whether efficiency improvements maintain acceptable output quality.',
    ],
  },
  {
    title: 'Model Deployment, Monitoring and Retraining',
    intro: [
      'A trained model needs to work within the software and infrastructure that will use it. We help prepare models for deployment and establish a process for checking their performance over time.',
    ],
    lead: 'This can include:',
    items: [
      'Packaging models for suitable cloud, on-premises or edge environments.',
      'Connecting model-serving components through APIs.',
      'Preparing model versions and deployment configurations.',
      'Monitoring response times, resource use and prediction behaviour.',
      'Tracking data drift and changes in model performance.',
      'Defining evaluation checks before a new model version is released.',
      'Planning retraining and rollback procedures where required.',
    ],
    outro: [
      'This helps businesses manage models as maintained software components rather than one-time training outputs.',
    ],
  },
];

const reasons = [
  {
    title: 'Experience across software and AI projects',
    text: 'Clickmasters brings 10+ years of experience, 200+ projects delivered, 50+ clients served and work across 12+ industries. This wider software engineering experience helps connect model training with the applications and systems that depend on it.',
  },
  {
    title: 'Decisions based on measured performance',
    text: 'We focus on defined objectives, baseline comparisons and appropriate evaluation methods. This helps you understand what has changed between model versions and whether an optimisation is useful for the intended application.',
  },
  {
    title: 'A practical approach to existing models',
    text: 'You may not need to replace your current model or rebuild the training process. We can assess its data, configuration, evaluation and production limitations before recommending the next steps.',
  },
  {
    title: 'Software integration in mind',
    text: 'Model performance is only one part of a working AI application. We consider how the model will connect with APIs, databases, user-facing applications and existing business systems.',
  },
  {
    title: 'Clear project communication',
    text: 'You can expect agreed requirements, defined deliverables and reviews at relevant stages. We explain technical findings in practical terms so your team can understand the work and make informed decisions.',
  },
  {
    title: 'Ownership and project handover',
    text: 'You own the software we build for you.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and requirements assessment',
    text: 'We begin by understanding the task, intended users, existing systems and expected outcomes. Discovery is a paid stage. If you proceed with the project, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Data and model assessment',
    text: 'We review available datasets, data quality, labels, access requirements and any existing model. We also assess whether custom training, fine-tuning or another approach is the most suitable option.',
  },
  {
    title: '3. Training strategy and baseline',
    text: 'We define the proposed model approach, training configuration and evaluation measures. Where appropriate, we establish a baseline so later results can be compared against an initial reference.',
  },
  {
    title: '4. Training and optimisation',
    text: 'We prepare the data, run training or fine-tuning experiments and adjust relevant model settings. We review performance, investigate errors and refine the model based on the findings.',
  },
  {
    title: '5. Validation and performance review',
    text: 'We test the selected model against independent data and agreed measures. The review considers prediction quality, reliability and relevant production requirements, rather than relying on training accuracy alone.',
  },
  {
    title: '6. Integration and deployment',
    text: 'Once the model meets the agreed requirements, we prepare it for the intended environment and integrate it with the required software components. Testing covers relevant functionality, performance and deployment behaviour.',
  },
  {
    title: '7. Monitoring and ongoing improvement',
    text: 'Where included in the project, we help establish monitoring, version control and retraining procedures. New model versions can be evaluated against the existing production model before release.',
  },
];

const projects = [
  {
    title: 'AI Document Intelligence for a UK Law Firm',
    challenge:
      "Legal teams needed to reduce the time spent processing documents while keeping confidential client information within the firm's infrastructure.",
    solution:
      "Clickmasters delivered an AI document intelligence solution designed around the firm's document-processing requirements.",
    outcomes: [
      'Processing time reduced from 3.2 hours to 42 minutes.',
      'A 78% reduction in processing time.',
      'Delivered over 12 weeks.',
      'Final project cost of £108,000 against an initial £120,000 budget.',
      "No client data left the firm's infrastructure during processing.",
    ],
  },
  {
    title: 'AI Wound Assessment Application',
    challenge: 'Clinical teams needed a more efficient way to record and assess wound information.',
    solution: 'Clickmasters delivered a mobile AI application using React Native, FastAPI, MobileNetV3 and FHIR R4.',
    outcomes: [
      'Documentation time reduced from 8.4 minutes to 3.1 minutes.',
      'The solution supported a patient population of 84,000.',
    ],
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

const heroText = 'mt-5 font-body text-lg leading-8 text-white/80';
const heroLink = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

export default function ModelTrainingOptimizationPage() {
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
              AI Model Training Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides AI model training services to help businesses build, improve and deploy machine
              learning models around their data and operational needs. We prepare training datasets, train and
              fine-tune models, assess performance and optimise them for real-world applications.
            </p>
            <p className={heroText}>
              A model that performs well during development may still struggle with new data, slow response times or
              high computing costs. Our approach focuses on more than training a model. We assess its performance,
              identify weaknesses and help prepare it for the software environment where it will be used.
            </p>
            <p className={heroText}>
              Whether you need a model trained for a new application or want to improve an existing one, we can help
              you identify the right approach.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your requirements with Clickmasters: Contact our team at{' '}
              <Link href={`${SITE}/contact`} className={heroLink}>
                {`${SITE}/contact`}
              </Link>
              , email sales@clickmasterssoftwaredevelopmentcompany.co.uk or call +44 7988 576086.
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
              Clickmasters is a software development company with experience delivering software and AI solutions for
              businesses across different industries. Our team brings 10+ years of experience, 200+ projects delivered,
              50+ clients served and experience across 12+ industries.
            </P>
            <P>
              This wider software engineering experience helps us connect AI model training with the applications and
              systems that depend on it. We consider the complete project, from data preparation and model evaluation to
              integration and ongoing performance.
            </P>
            <P>
              Our focus is on practical solutions that address business requirements, with clear communication and a
              structured delivery process.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our AI Model Training and Optimisation Services</H2>
          <P className="max-w-5xl">
            Our AI model training and optimisation services cover the work needed to prepare data, train models,
            measure results and improve production performance. The scope depends on your model type, available data,
            business objectives and technical requirements.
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
          <P className="max-w-5xl">
            For wider machine learning capabilities, explore our{' '}
            <Link href={`${SITE}/machine-learning-ml`} className={linkClass}>
              machine learning services
            </Link>
          </P>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters for AI Model Training?</H2>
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
          <H2>Our AI Model Training Process</H2>
          <P className="max-w-5xl">
            We use a structured process that connects your business requirements with measurable model performance and
            production needs.
          </P>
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
            The following examples demonstrate Clickmasters&apos; wider AI and software delivery experience. They are
            relevant examples of AI application engineering but are not presented as verified standalone model-training
            engagements.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
                <h3 className="font-heading text-2xl font-bold text-primary">{p.title}</h3>
                <p className={cardText}>
                  <strong className="font-semibold text-primary">Challenge:</strong> {p.challenge}
                </p>
                <p className={cardText}>
                  <strong className="font-semibold text-primary">Solution:</strong> {p.solution}
                </p>
                <p className={cardText}>
                  <strong className="font-semibold text-primary">Verified outcome:</strong>
                </p>
                <Bullets items={p.outcomes} />
              </article>
            ))}
          </div>
          <P className="max-w-5xl">
            These examples show how AI systems can be connected with practical business and operational requirements.
            Your model-training project will be assessed separately against its own data, technical needs and success
            measures.
          </P>
          <P className="max-w-5xl">
            Related capabilities include{' '}
            <Link href={`${SITE}/machine-learning-ml/predictive-analytics`} className={linkClass}>
              predictive analytics services
            </Link>{' '}
            for data-driven forecasting and{' '}
            <Link href={`${SITE}/machine-learning-ml/recommendation-systems`} className={linkClass}>
              recommendation system development
            </Link>{' '}
            for personalised suggestions and ranking applications.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {modelTrainingOptimizationFaqs.map((f, i) => (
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
