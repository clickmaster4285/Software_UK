// components/landing/main-service/MachineLearningPage.jsx
// Dedicated content for /machine-learning-ml (rendered by app/(landing)/[mainservice]/page.js).
// All copy, links, metadata and JSON-LD are used exactly as supplied — do not
// rewrite, add or remove text here without an updated content brief.
// Links: only the URLs from the brief, each on the text named in the brief.
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';

export const ML_META_TITLE = 'Machine Learning Development Services UK | ClickMasters';
export const ML_META_DESCRIPTION =
  'ClickMasters provides machine learning development services in UK, including custom ML models, predictive analytics, software integration and deployment.';

// JSON-LD schema, exactly as supplied (Organization / WebSite already come from the root layout).
export const machineLearningSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml#webpage',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml',
      name: 'Machine Learning Development Services UK | ClickMasters',
      description:
        'ClickMasters provides machine learning development services in UK, including custom ML models, predictive analytics, software integration and deployment.',
      isPartOf: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#website' },
      about: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml#service' },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml#service',
      name: 'Machine Learning Development Services',
      serviceType: 'Machine Learning Development Services',
      url: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml',
      description:
        'ClickMasters provides machine learning development services in UK, including custom ML models, predictive analytics, software integration and deployment.',
      provider: { '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Machine Learning Development Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Machine Learning Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Predictive Analytics and Forecasting' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Deep Learning Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Recommendation System Development' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Machine Learning Model Training and Optimisation' },
          },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Machine Learning MVP and Proof of Concept' } },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Machine Learning Integration and Deployment' },
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml#breadcrumb',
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
          name: 'Machine Learning Development Services',
          item: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://clickmasterssoftwaredevelopmentcompany.co.uk/machine-learning-ml#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What are machine learning development services?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Machine learning development services cover the planning, data preparation, model development, training, testing and integration of software that learns patterns from data. Depending on the project, they can also include deployment, performance monitoring and further improvements.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do machine learning development services cost in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cost depends on the business problem, data quality, model complexity, software connections and deployment needs. A proof of concept will have a different scope from a complete production system. ClickMasters can discuss your requirements and prepare a project proposal.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does it take to develop a machine learning solution?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The timeline depends on the available data, project complexity, testing needs and software integration. A feasibility assessment can help establish the work involved and create a realistic delivery plan.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much data is needed to train a machine learning model?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is no fixed amount for every project. The data needed depends on the problem, the model, the quality of the information and the results you expect. A data assessment can help show whether your existing information is suitable.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you integrate machine learning into our existing software?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Machine learning can often be added to existing applications through APIs, backend services or other integration methods. The options depend on your current software, data access, security needs and required features.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you measure machine learning model accuracy?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The right measure depends on the task. Classification models may use accuracy, precision, recall and F1 score. Forecasting models may use measures that show how far predictions are from actual results. Testing should also consider incorrect predictions, model limits and the effect of its results on your business.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is machine learning suitable for businesses with limited data?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It depends on the problem and the information available. Some projects can start with a smaller dataset or a focused proof of concept. Others need more historical examples. An assessment can identify gaps in your data and help decide whether another approach would work better.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the machine learning model and source code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You own the software we build for you. This includes the agreed project deliverables, subject to any applicable third-party licence terms. Third-party software, libraries, pretrained models and services may have separate licence terms that affect how they can be used.',
          },
        },
      ],
    },
  ],
};

// Same content width as the other service pages.
const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';

const linkClass = 'text-primary underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors';

const services = [
  {
    title: 'Custom Machine Learning Development',
    intro: [
      'We build machine learning models for specific business needs. These models use data to find patterns and make predictions or group information into useful categories.',
    ],
    lead: 'This service can include:',
    items: [
      'Reviewing your business problem and checking whether machine learning is suitable.',
      'Checking the quality and usefulness of your data.',
      'Choosing an appropriate model and planning how it will work.',
      'Selecting the data points that help the model make better predictions.',
      'Training, testing and improving the model.',
      'Connecting the model to your business software.',
    ],
    outro: [
      'Custom development can be useful when off-the-shelf software does not meet your needs or give you enough control.',
    ],
  },
  {
    title: 'Predictive Analytics and Forecasting',
    intro: [
      'Predictive analytics uses past data to estimate what may happen next. It can help businesses make better decisions about sales, customers, operations and resources.',
    ],
    lead: 'Our development work can cover:',
    items: [
      'Demand and sales forecasting.',
      'Customer behaviour and churn prediction.',
      'Trend and performance analysis.',
      'Risk indicators and unusual activity detection.',
      'Operational and resource forecasting.',
      'Predictions shown in dashboards and business applications.',
    ],
    outro: ['The model and the way we measure its results depend on your data and the decisions it needs to support.'],
  },
  {
    title: 'Deep Learning Development',
    intro: [
      'Deep learning is a type of machine learning that uses connected layers of artificial neurons to find complex patterns in data. It can be useful for projects involving images, language and other information that is difficult to analyse with simpler methods.',
    ],
    lead: 'Depending on the project, development can include:',
    items: [
      'Choosing a suitable neural network design.',
      'Preparing the data used to train the model.',
      'Training and improving the model.',
      'Adapting an existing trained model where suitable, rather than starting from scratch.',
      'Testing the model and checking its results.',
      'Connecting it to an application or system.',
    ],
    outro: [
      <>
        Deep learning is not needed for every machine learning problem. We consider your business goal and available
        data before choosing an approach. Explore our{' '}
        <Link href="/machine-learning-ml/deep-learning-solutions" className={linkClass}>
          Deep Learning Development Services
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Recommendation System Development',
    intro: [
      'Recommendation systems use information about users, products or content to suggest relevant items or actions. They can help create more useful and personal digital experiences.',
    ],
    lead: 'Development can include:',
    items: [
      'Product and content recommendations.',
      'Analysis of user and product activity.',
      'Recommendations based on similar users or item features.',
      'Personalised feeds and suggested actions.',
      'Recommendation APIs and software integration.',
      'Testing and improving the suggestions.',
    ],
    outro: [
      'The design depends on the information available, the experience you want to provide and how users will receive recommendations.',
    ],
  },
  {
    title: 'Machine Learning Model Training and Optimisation',
    intro: [
      'A model needs to be trained and tested with suitable data before it is ready for business use. We carry out the work needed to check its performance and improve it for its intended purpose.',
    ],
    lead: 'This can involve:',
    items: [
      'Preparing data and choosing useful information for the model.',
      'Separating data for training and testing.',
      'Choosing and setting up a suitable algorithm.',
      "Adjusting the model's settings to improve its results.",
      'Testing it with different parts of the available data.',
      'Improving its speed and performance.',
    ],
    outro: [
      <>
        We use measures that suit the task. These may include precision, recall, F1 score, accuracy or forecasting
        error. A high score alone does not prove that a model will be useful in your business. See our{' '}
        Model Training and Optimisation Services.
      </>,
    ],
  },
  {
    title: 'Machine Learning MVP and Proof of Concept',
    intro: [
      'A machine learning proof of concept (PoC) tests whether an idea is technically possible before you invest in a larger project. A machine learning MVP goes a step further. It combines an early version of the model with the main software features needed to test a product or business process.',
    ],
    lead: 'A project may include:',
    items: [
      'Agreeing the business requirements and success measures.',
      'Reviewing the available data.',
      'Building an initial model.',
      'Testing its early results.',
      'Connecting it to a basic API or application.',
      'Sharing findings and recommendations for the next stage.',
    ],
    outro: ['This work helps test key assumptions and decide whether further investment makes sense.'],
  },
  {
    title: 'Machine Learning Integration and Deployment',
    intro: [
      'A model is useful when the right people and software can access its results. We connect machine learning features to applications and prepare them for the agreed operating environment.',
    ],
    lead: 'Integration and deployment work can include:',
    items: [
      'Connecting models to software through APIs.',
      'Integration with web, mobile and business applications.',
      'Setting up data-processing steps.',
      'Managing model versions and updates.',
      'Recording activity, monitoring performance and handling errors.',
      'Preparing deployment and technical handover.',
    ],
    outro: [
      'Where included in the project, MLOps practices help manage a model after launch. This can include tracking model versions, checking its performance over time, spotting changes in data that may affect its results and planning updates or retraining.',
    ],
  },
];

const reasons = [
  {
    title: 'Software and Machine Learning Considered Together',
    text: 'Machine learning needs to work as part of your wider software system. We consider the model, data flow, APIs and application requirements together. This helps the solution fit the way your business works.',
  },
  {
    title: 'A Business-Led Development Approach',
    text: 'We start by understanding the problem and the result you want. This helps us assess whether machine learning is a suitable option and which approach is worth exploring.',
  },
  {
    title: 'Testing Beyond Headline Accuracy',
    text: 'Different machine learning tasks need different ways to measure performance. We look at the types of errors a model makes, its limits and the results your business needs. This gives a clearer picture than relying on one accuracy figure.',
  },
  {
    title: 'Integration with Existing Systems',
    text: 'You may not need to replace your current software to use machine learning. Where your system allows it, we can connect ML features through APIs, backend services and other agreed integration points.',
  },
  {
    title: 'Clear Scope and Project Communication',
    text: 'We agree the requirements, deliverables, technical approach and project stages before development moves forward. You can review the work at agreed points and discuss changes as your needs become clearer.',
  },
  {
    title: 'Practical Data Protection Considerations',
    text: 'Projects that use personal or sensitive information need careful planning. We consider data access, security and privacy requirements as part of the agreed solution. Relevant obligations may include UK GDPR and the Data Protection Act 2018.',
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: 'We discuss your business problem, users, existing systems and expected results. We agree on what the project needs to achieve and how its results should be measured.',
  },
  {
    title: '2. ML Feasibility Assessment',
    text: 'We check whether machine learning is a suitable way to solve the problem. This includes looking at available data, other possible approaches, technical limits and whether a proof of concept would be useful.',
  },
  {
    title: '3. Data Assessment and Preparation',
    text: 'We check whether your data is relevant, accessible and good enough to use. Where needed, we can clean it, correct its format, label examples and select the information that may help the model.',
  },
  {
    title: '4. Model Selection and Development',
    text: 'We choose an approach that suits the problem and develop an initial model using the prepared data. The choice depends on the task, the information available and how the model will be used.',
  },
  {
    title: '5. Testing and Evaluation',
    text: 'We test the model using suitable methods and performance measures. We check its errors, limits and results against the agreed requirements. If needed, we improve the model before moving forward.',
  },
  {
    title: '6. Integration and Deployment',
    text: 'Once the model meets the agreed acceptance criteria, we connect it to the required application or system. We then prepare it for deployment within the agreed project scope.',
  },
  {
    title: '7. Handover and Further Improvement',
    text: 'We provide the agreed technical documents and handover information. Monitoring, retraining, maintenance and further development can also be arranged where required.',
  },
];

const faqs = [
  {
    question: '1. What are machine learning development services?',
    answer:
      'Machine learning development services cover the planning, data preparation, model development, training, testing and integration of software that learns patterns from data. Depending on the project, they can also include deployment, performance monitoring and further improvements.',
  },
  {
    question: '2. How much do machine learning development services cost in the UK?',
    answer:
      'The cost depends on the business problem, data quality, model complexity, software connections and deployment needs. A proof of concept will have a different scope from a complete production system. ClickMasters can discuss your requirements and prepare a project proposal.',
  },
  {
    question: '3. How long does it take to develop a machine learning solution?',
    answer:
      'The timeline depends on the available data, project complexity, testing needs and software integration. A feasibility assessment can help establish the work involved and create a realistic delivery plan.',
  },
  {
    question: '4. How much data is needed to train a machine learning model?',
    answer:
      'There is no fixed amount for every project. The data needed depends on the problem, the model, the quality of the information and the results you expect. A data assessment can help show whether your existing information is suitable.',
  },
  {
    question: '5. Can you integrate machine learning into our existing software?',
    answer:
      'Machine learning can often be added to existing applications through APIs, backend services or other integration methods. The options depend on your current software, data access, security needs and required features.',
  },
  {
    question: '6. How do you measure machine learning model accuracy?',
    answer:
      'The right measure depends on the task. Classification models may use accuracy, precision, recall and F1 score. Forecasting models may use measures that show how far predictions are from actual results. Testing should also consider incorrect predictions, model limits and the effect of its results on your business.',
  },
  {
    question: '7. Is machine learning suitable for businesses with limited data?',
    answer:
      'It depends on the problem and the information available. Some projects can start with a smaller dataset or a focused proof of concept. Others need more historical examples. An assessment can identify gaps in your data and help decide whether another approach would work better.',
  },
  {
    question: '8. Who owns the machine learning model and source code?',
    answer:
      'You own the software we build for you. This includes the agreed project deliverables, subject to any applicable third-party licence terms. Third-party software, libraries, pretrained models and services may have separate licence terms that affect how they can be used.',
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
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const cardText = 'mt-4 font-body text-base md:text-lg leading-7 text-slate-600';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function MachineLearningPage() {
  return (
    <main className="min-h-screen bg-background pt-18 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(machineLearningSchema).replace(/</g, '\\u003c') }}
      />

      {/* Breadcrumb (matches the BreadcrumbList schema) */}
      <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className={`${WIDE} py-4`}>
          <nav className="flex items-center space-x-2 text-sm font-medium" aria-label="Breadcrumb">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-body">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-border" aria-hidden />
            <span className="text-foreground font-heading font-semibold">Machine Learning Development Services</span>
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
              Machine Learning Development That Turns Business Data into Action
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl leading-8 text-white/85">
              Build machine learning software that helps your business get more value from its data. ClickMasters
              provides machine learning development services for UK businesses. We help with data preparation, model
              training, predictions, software integration and deployment.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              You may want to forecast demand, spot unusual activity, improve product recommendations or add
              intelligent features to an existing application. We help turn your business needs into practical
              software.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              A successful machine learning project needs more than a trained model. It needs a clear goal, suitable
              data, careful testing and software that works with your existing systems.
            </p>
            <p className="mt-8 inline-block rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-body text-base md:text-lg text-white backdrop-blur-sm">
              Looking for a machine learning development company in the UK? Contact ClickMasters to discuss your
              project.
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
              ClickMasters is a London-based software development company helping UK businesses plan, build and
              improve custom digital solutions. Our work covers software development, artificial intelligence and
              machine learning. You can also explore our{' '}
              <Link href="/artificial-intelligence-ai" className={linkClass}>
                AI Development Services
              </Link>
              .
            </P>
            <P>
              With 10+ years of experience, 200+ projects delivered, 50+ clients served and 12+ industries served, we
              understand the importance of building software around real business needs.
            </P>
            <P>
              We look at machine learning as part of the complete software solution. This means considering the data,
              model, application and connections to other systems together. The aim is to build something that works
              in practice, not just a model that performs well in a test.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Our Machine Learning Development Services</H2>
            <P>
              We develop machine learning features around the problem your business needs to solve. The right approach
              depends on your data, goals, existing software and project requirements.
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
                {s.outro?.map((text, i) => (
                  <p key={i} className={cardText}>
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServiceHubLinks parentPath="/machine-learning-ml" />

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
          <H2>Our Machine Learning Development Process</H2>
          <P className="max-w-4xl">
            Each project has its own requirements. A clear process helps keep the technical work focused on the
            business goal.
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

      {/* Case studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Machine Learning Development Case Studies</H2>
          <P className="max-w-5xl">
            These projects show two different ways AI and machine learning can be used. The MedTech project involved a
            trained machine learning model. The law firm project used an AI document-processing system with
            retrieval-augmented generation (RAG), rather than a custom machine learning model-training project.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                AI-Powered Document Intelligence – Law Firm
              </h3>
              <p className={cardText}>
                This AI project helps process and work with legal documents. It uses Llama 3.1 70B, embeddings, Chroma
                DB and a retrieval-augmented generation (RAG) pipeline to find relevant information and provide
                responses based on document content.
              </p>
              <p className={cardText}>
                <strong className="text-primary">Outcome:</strong> Document review time reduced from 3.2 hours to 42
                minutes per transaction (78% reduction). Delivered in 12 weeks for £108,000 (under the £120,000
                budget). Zero client data left the firm&apos;s infrastructure.
              </p>
              <p className="mt-6 font-body text-base md:text-lg leading-7 text-slate-600">
                Case study:{' '}
                <Link href="/case-studies/ai-document-intelligence-law-firm" className={`${linkClass} font-semibold`}>
                  View AI Document Intelligence
                </Link>
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">
                Machine Learning for AI Wound Assessment – MedTech
              </h3>
              <p className={cardText}>
                This healthcare project used a MobileNetV3 machine learning model to support wound assessment. The model
                was developed using 42,000 licensed, annotated wound images and 8,000 additional images.
              </p>
              <p className={cardText}>
                The solution supports on-device processing, using Core ML and TensorFlow Lite. This allows the model to
                run on a device rather than requiring every image to be sent to a remote server.
              </p>
              <p className={`${cardText} font-semibold text-primary`}>Reported project results include:</p>
              <Bullets
                items={[
                  '89% agreement with expert nurses on wound healing trajectory.',
                  '94% sensitivity for pressure-ulcer detection.',
                  '97% automated SNOMED CT coding.',
                ]}
              />
              <p className="mt-6 font-body text-base md:text-lg leading-7 text-slate-600">
                Case study:{' '}
                <Link
                  href="/case-studies/medtech-ai-wound-assessment-community"
                  className={`${linkClass} font-semibold`}
                >
                  View MedTech AI Wound Assessment
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">Discuss Your Machine Learning Project</h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            Have a business problem that could benefit from predictions, recommendations or another machine learning
            feature?
          </p>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-8 text-white/85">
            <Link
              href="/contact"
              className="font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white transition-colors"
            >
              Contact ClickMasters
            </Link>{' '}
            to arrange a paid discovery call. We will discuss your requirements and the work needed to assess your
            project.
          </p>
        </div>
      </section>
    </main>
  );
}
