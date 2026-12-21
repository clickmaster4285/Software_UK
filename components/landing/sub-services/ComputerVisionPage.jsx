// components/landing/sub-services/ComputerVisionPage.jsx
// Dedicated content for /nlp-computer-vision/computer-vision
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const COMPUTER_VISION_SLUG = 'computer-vision';
export const COMPUTER_VISION_META_TITLE = 'Computer Vision Development Services UK | Clickmasters';
export const COMPUTER_VISION_META_DESCRIPTION =
  'Clickmasters provides computer vision development services for UK businesses, including object detection, image classification, visual inspection, video analytics and OCR.';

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
export const computerVisionFaqs = [
  {
    number: '1.',
    question: 'What are computer vision development services?',
    answer: [
      'Computer vision development services involve building software that analyses images and video. They can include object detection, image classification, segmentation, visual inspection, OCR, video analytics, model development and software integration.',
    ],
  },
  {
    number: '2.',
    question: 'How much does custom computer vision development cost?',
    answer: [
      'The cost depends on data availability, model complexity, annotation requirements, application features, integrations, testing and deployment. We discuss these factors during a paid discovery phase before defining the project scope and cost. If the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '3.',
    question: 'How long does it take to develop a computer vision solution?',
    answer: [
      'Timelines depend on the visual task, data readiness, model development, testing and integration requirements. A feasibility review helps identify the work involved and establish a realistic project plan.',
    ],
  },
  {
    number: '4.',
    question: 'How much image or video data is needed?',
    answer: [
      'There is no fixed amount for every project. Requirements depend on the task, number of object categories, visual variation and model approach. Data quality and representative examples are important when preparing and testing a model.',
    ],
  },
  {
    number: '5.',
    question: 'Can computer vision work with our existing cameras and software?',
    answer: [
      'Potentially, yes. The available options depend on camera compatibility, image or video quality, system architecture and integration requirements. We review these factors before confirming the proposed approach.',
    ],
  },
  {
    number: '6.',
    question: 'Can computer vision software run in the cloud or on edge devices?',
    answer: [
      'Yes, depending on the application. Cloud processing can suit centralised workloads, while edge processing can be useful when data needs to be analysed close to the camera or device. The choice depends on latency, connectivity, infrastructure and data-handling requirements.',
    ],
  },
  {
    number: '7.',
    question: 'How do you test computer vision accuracy?',
    answer: [
      'We use evaluation methods suited to the visual task. These may include precision, recall, F1 score, Intersection over Union and mean Average Precision. We also review false positives, missed detections and performance on representative examples.',
    ],
  },
  {
    number: '8.',
    question: 'How do you protect image and video data?',
    answer: [
      'Data handling requirements are considered during project planning. Depending on the application, safeguards may include access controls, encryption, data minimisation and suitable retention rules. Projects involving personal data should consider applicable obligations under UK GDPR and the Data Protection Act 2018.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const computerVisionFaqSchemaItems = computerVisionFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; `groups` are { lead, items } bullet lists;
// `outro` follows them. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: '1. Custom Computer Vision Software Development',
    intro: [
      'We build custom computer vision applications for businesses that need visual analysis as part of their products or internal operations. The software is designed around the required tasks, users and technical environment.',
    ],
    groups: [
      {
        lead: 'Our development work can include:',
        items: [
          'Custom applications for image and video analysis.',
          'Visual data processing and model integration.',
          'User interfaces for reviewing images and results.',
          'Automated workflows based on model predictions.',
          'APIs that connect computer vision with other applications.',
          'Reporting, dashboards and structured visual outputs.',
        ],
      },
    ],
  },
  {
    title: '2. Computer Vision Model Development',
    intro: [
      'Computer vision model development focuses on teaching software to identify patterns and information within images or video. We consider the visual task, available data and operating conditions when selecting an appropriate approach.',
    ],
    groups: [
      {
        lead: 'Model development can involve:',
        items: [
          'Reviewing and preparing image or video datasets.',
          'Image annotation and labelling requirements.',
          'Selecting an appropriate model architecture.',
          'Training or fine-tuning models using suitable data.',
          'Testing with separate validation and test examples.',
          'Reviewing errors and improving model performance.',
        ],
      },
    ],
    outro: [
      'The aim is to develop a model that performs against agreed requirements, rather than relying on a headline accuracy figure that may not reflect real operating conditions.',
    ],
  },
  {
    title: '3. Object Detection and Image Recognition',
    intro: [
      'Object detection identifies and locates selected objects within an image or video frame. Image recognition helps software identify what an object or visual feature represents.',
      'These capabilities can support applications that need to recognise products, components, equipment or other defined objects.',
    ],
    groups: [
      {
        lead: 'Depending on the project, development can include:',
        items: [
          'Detecting objects and returning their locations.',
          'Recognising selected products, parts or components.',
          'Counting objects within images or video.',
          'Identifying multiple object categories.',
          'Returning labels, coordinates and confidence information.',
          'Sending detection results to another application or workflow.',
        ],
      },
    ],
  },
  {
    title: '4. Image Classification and Segmentation',
    intro: [
      'Image classification assigns images to defined categories, while image segmentation identifies specific regions or objects within an image. The right method depends on how much visual detail the application needs.',
    ],
    groups: [
      {
        lead: 'Our work can include:',
        items: [
          'Classifying products, components or image categories.',
          'Identifying images that require further inspection.',
          'Semantic segmentation to classify image regions.',
          'Instance segmentation to separate individual objects.',
          'Producing segmentation masks for detailed visual analysis.',
          'Evaluating results using suitable measures such as precision, recall, F1 score and Intersection over Union.',
        ],
      },
    ],
    outro: [
      [
        'These methods can help organise large image collections and support applications that need more detailed visual information. Where image enhancement or transformation is required, ',
        { text: 'Image Processing', href: `${SITE}/nlp-computer-vision/image-processing` },
        ' techniques may also form part of the solution.',
      ],
    ],
  },
  {
    title: '5. Visual Inspection and Defect Detection',
    intro: [
      'Computer vision can support quality inspection by analysing product images and identifying visible defects or differences. This can help businesses review products more consistently and reduce the need for repeated manual checks.',
    ],
    groups: [
      {
        lead: 'A visual inspection solution may include:',
        items: [
          'Detecting visible damage, marks or surface irregularities.',
          'Classifying defined defect types.',
          'Comparing products against agreed visual criteria.',
          'Identifying unusual patterns for further review.',
          'Connecting inspection results with quality-control workflows.',
          'Recording results for reporting and traceability.',
        ],
      },
    ],
    outro: [
      'Lighting, camera position, product variation and image quality can affect detection. These conditions should be considered when assessing feasibility and testing the system.',
    ],
  },
  {
    title: '6. Computer Vision Solutions for Retail and Manufacturing',
    intro: [
      'Retail and manufacturing businesses can use computer vision to analyse products, stock, equipment and production processes. The system should be designed around the actual environment and the decisions staff need to make.',
    ],
    groups: [
      {
        lead: 'Potential retail applications include:',
        items: [
          'Product and packaging recognition.',
          'Shelf availability and stock visibility.',
          'Product counting and category identification.',
          'Planogram and merchandising checks.',
          'Image-based inventory review.',
        ],
      },
      {
        lead: 'Potential manufacturing applications include:',
        items: [
          'Automated visual quality checks.',
          'Component and assembly recognition.',
          'Product counting and classification.',
          'Defect identification and inspection records.',
          'Visual traceability across production workflows.',
        ],
      },
    ],
    outro: [
      'The value depends on the task, available images, camera setup and how the results connect with existing retail or manufacturing systems.',
    ],
  },
  {
    title: '7. Video Analytics and Object Tracking',
    intro: [
      [
        'Video analytics applies computer vision to recorded footage or supported live camera feeds. It can identify objects, follow movement and detect selected visual events over time. Our ',
        { text: 'Video Analytics', href: `${SITE}/nlp-computer-vision/video-analytics` },
        ' capabilities can support applications that need to interpret activity across video footage.',
      ],
    ],
    groups: [
      {
        lead: 'A video-based solution can include:',
        items: [
          'Object detection across video frames.',
          'Tracking selected objects as they move.',
          'Counting objects or defined events.',
          'Analysing activity within selected areas.',
          'Processing recorded video or supported live feeds.',
          'Sending relevant results to dashboards or connected software.',
        ],
      },
    ],
    outro: [
      'Performance depends on factors such as frame rate, resolution, lighting, camera movement and objects being blocked from view. These factors need to be considered when planning the application.',
    ],
  },
  {
    title: '8. OCR and Image-Based Document Processing',
    intro: [
      'Optical Character Recognition (OCR) extracts text from suitable images and scanned documents. Computer vision can also help identify document regions and visual layouts before the extracted information is processed by other software.',
    ],
    groups: [
      {
        lead: 'A document-image workflow can include:',
        items: [
          'Reading printed text from images and scans.',
          'Identifying document regions and page layouts.',
          'Extracting selected fields and information.',
          'Processing forms, labels and image-based records.',
          'Passing extracted text into an application or database.',
          'Flagging unclear results for validation or human review.',
        ],
      },
    ],
    outro: [
      [
        'For more advanced document workflows, visual processing can be combined with ',
        { text: 'Natural Language Processing', href: `${SITE}/nlp-computer-vision/nlp` },
        ' to organise and interpret extracted information.',
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Business requirements come first',
    text: [
      'We start with the task your business needs to improve. This helps establish whether computer vision is suitable and what the software needs to recognise, measure or process.',
    ],
  },
  {
    title: 'Practical model and technology choices',
    text: [
      'A custom-trained model is not always necessary. Some projects may use an existing model or service, while others need adaptation or custom development. We consider data, complexity, performance needs and deployment requirements before defining the approach.',
    ],
  },
  {
    title: 'Testing with realistic visual data',
    text: [
      'A model can perform differently when lighting, camera angles, backgrounds or objects change. We consider these conditions during evaluation and review false detections, missed objects and other errors that could affect the intended workflow.',
    ],
  },
  {
    title: 'Software integration, not isolated models',
    text: [
      'Computer vision results are more useful when they can support business operations. Depending on the project, we can consider integration with APIs, databases, web and mobile applications, dashboards, ERP, MES or warehouse systems.',
    ],
  },
  {
    title: 'Clear project scope and communication',
    text: [
      'Paid discovery gives both sides an opportunity to review the problem, data and technical requirements before agreeing on the development scope. Deliverables, project stages and costs are defined through the project proposal.',
    ],
  },
  {
    title: 'Ownership and ongoing support',
    text: [
      'You own the software we build for you.',
      'We can also discuss maintenance, monitoring, updates and further development as part of the agreed project requirements.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Paid Discovery',
    text: [
      'We discuss the business problem, intended users, visual tasks and expected outcomes. We also review existing systems and identify the main technical questions.',
    ],
  },
  {
    title: '2. Visual Data and Feasibility Review',
    text: [
      'We assess the available images, video or camera inputs. This may include reviewing image quality, lighting, variation, labelling needs and whether the data represents the intended operating environment.',
    ],
  },
  {
    title: '3. Solution Design',
    text: [
      'We define the proposed computer vision approach, application requirements, integrations and deployment options. The plan also considers how results will be evaluated.',
    ],
  },
  {
    title: '4. Model and Software Development',
    text: [
      'We prepare the required visual data and develop or adapt the model. We then build the application features and integration components included in the agreed scope.',
    ],
  },
  {
    title: '5. Testing and Performance Review',
    text: [
      'We test the solution against agreed requirements and representative examples. This includes reviewing false positives, missed detections, classification errors and performance under relevant conditions.',
    ],
  },
  {
    title: '6. Deployment and Handover',
    text: [
      'Once the agreed requirements are met, we prepare the software for deployment. We provide the agreed documentation and handover information.',
    ],
  },
  {
    title: '7. Maintenance and Further Improvement',
    text: [
      'Where required, we can discuss ongoing monitoring, software updates, model evaluation and retraining. This helps address changes in images, cameras, products and operating conditions.',
    ],
  },
];

const caseStudy = {
  title: 'AI-Assisted Wound Assessment Platform',
  details: [
    [
      'Challenge:',
      'A UK community nursing service needed a mobile application to support wound assessment using photographs and AI-assisted image analysis.',
    ],
    [
      'Solution:',
      'Clickmasters developed a mobile platform using React Native, Python/FastAPI and PostgreSQL. The image-analysis component used a MobileNetV3 model, with on-device inference and healthcare data integration.',
    ],
    [
      'Reported outcome:',
      'The project reduced wound documentation time from 8.4 minutes to 3.1 minutes. The platform was designed to help nurses record and review wound information within their existing care workflow.',
    ],
  ],
  note: 'This project demonstrates relevant experience with image-based machine learning and mobile AI applications. It is an AI-assisted assessment tool, not an industrial visual-inspection deployment.',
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

export default function ComputerVisionPage() {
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
              Computer Vision Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides custom computer vision development services for businesses that need software to
              analyse images, understand video and automate visual tasks. We build computer vision solutions that can
              identify objects, classify images, detect visual differences and turn image data into useful information
              for business applications.
            </p>
            <p className={heroText}>
              Whether you want to improve product inspection, recognise retail products, analyse camera feeds or process
              image-based documents, we can develop a solution around your data, requirements and existing systems.
            </p>
            <p className={heroText}>
              Our approach considers the complete application, not just the AI model. This includes visual data
              preparation, model development, testing, software integration and deployment.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your computer vision project with Clickmasters. Arrange a paid discovery phase to review your
              requirements, available data and suitable development approach.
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
              Clickmasters is a software development company that builds custom applications, AI-powered software and
              business system integrations for UK businesses.
            </P>
            <P>
              Our company-wide experience includes 10+ years in software development, 200+ projects delivered, 50+
              clients served and 12+ industries served. We use this experience to understand the business requirement
              before deciding how technology should be applied, including where{' '}
              <Link href={`${SITE}/machine-learning-ml`} className={linkClass}>
                Machine Learning
              </Link>{' '}
              can support a computer vision application.
            </P>
            <P>
              Computer vision projects often involve challenges beyond model development. Images may vary in quality,
              lighting, angle and background. The solution may also need to work with existing cameras, applications and
              operational systems. We consider these requirements during planning so the resulting software supports
              the intended business process.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Computer Vision Development Services</H2>
          <P className="max-w-5xl">
            We develop computer vision software around the visual tasks your business needs to perform. The right
            solution depends on the images or video available, the required results and where the software will be
            used.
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
                {s.groups.map((g) => (
                  <div key={g.lead}>
                    <p className={cardText}>{g.lead}</p>
                    <Bullets items={g.items} />
                  </div>
                ))}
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
          <H2>Our Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                {step.text.map((text, i) => (
                  <p key={i} className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Case Studies</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">{caseStudy.title}</h3>
            {caseStudy.details.map(([label, value]) => (
              <p key={label} className={cardText}>
                <strong className="font-semibold text-primary">{label}</strong> {value}
              </p>
            ))}
            <p className={cardText}>{caseStudy.note}</p>
            <p className={cardText}>
              <Link
                href={`${SITE}/case-studies/medtech-ai-wound-assessment-community`}
                className={`${linkClass} font-semibold`}
              >
                View the MedTech AI Wound Assessment case study
              </Link>
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {computerVisionFaqs.map((f, i) => (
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
              Discuss your computer vision project with Clickmasters. Tell us what you need to identify, inspect or
              analyse, and we can discuss the available data, technical requirements and next steps.
            </p>
            <p className="mt-6">
              <Link
                href={`${SITE}/contact`}
                className="inline-flex items-center rounded-full bg-white px-6 py-3 font-heading text-base font-semibold text-primary shadow-sm transition hover:bg-accent hover:text-white"
              >
                Contact Clickmasters
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
