// components/landing/sub-services/ImageProcessingPage.jsx
// Dedicated content for /nlp-computer-vision/image-processing
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const IMAGE_PROCESSING_SLUG = 'image-processing';
export const IMAGE_PROCESSING_META_TITLE = 'Image Processing Services UK | Clickmasters';
export const IMAGE_PROCESSING_META_DESCRIPTION =
  'Clickmasters provides image processing services for UK businesses, including AI image processing, image enhancement, bulk processing, OCR preparation and custom image-processing software.';

const SITE = 'https://clickmasterssoftwaredevelopmentcompany.co.uk';
const CONTACT_URL = `${SITE}/contact`;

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
export const imageProcessingFaqs = [
  {
    number: '1.',
    question: 'What are image processing services?',
    answer: [
      'Image processing services involve developing or implementing software that transforms, enhances, validates or analyses digital images. Business applications can include image enhancement, format conversion, bulk processing, document preprocessing and image-processing APIs.',
    ],
  },
  {
    number: '2.',
    question: 'What is the difference between image processing and computer vision?',
    answer: [
      'Image processing changes or prepares image data, for example by adjusting contrast, reducing noise or resizing an image. Computer vision interprets visual content, such as identifying objects or classifying images. Applications can combine both.',
    ],
  },
  {
    number: '3.',
    question: 'Can AI automate image processing?',
    answer: [
      'Yes. AI can support tasks such as image enhancement, background removal and learned visual analysis. However, many operations can be handled by conventional algorithms. The right approach depends on the image, task and required result.',
    ],
  },
  {
    number: '4.',
    question: 'Can image-processing software process images in bulk?',
    answer: [
      'Yes. Custom software can process image collections through batch jobs or automated pipelines. The design can include file validation, processing queues, output storage, job tracking and error handling. Capacity depends on workload and infrastructure.',
    ],
  },
  {
    number: '5.',
    question: 'Can custom image-processing software integrate with our existing applications?',
    answer: [
      'Yes, where the systems provide suitable integration options. Image-processing functionality can be connected through APIs or backend services to web applications, mobile apps, databases and other business systems.',
    ],
  },
  {
    number: '6.',
    question: 'How do you handle poor-quality images and processing errors?',
    answer: [
      'We assess issues such as blur, noise, low contrast, poor lighting and incorrect orientation. Suitable processing may improve some images, but results depend on the original data. Images that remain unsuitable can be flagged for review rather than treated as successfully corrected.',
    ],
  },
  {
    number: '7.',
    question: 'How much does custom image-processing software development cost?',
    answer: [
      'The cost depends on image volume, processing complexity, required features, integrations, performance needs and deployment environment. We review these factors during paid discovery before preparing a project proposal. If the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '8.',
    question: 'How long does image-processing software development take?',
    answer: [
      'The timeline depends on data readiness, processing requirements, application features, integrations and testing. A defined scope and representative image samples help establish a realistic delivery plan.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const imageProcessingFaqSchemaItems = imageProcessingFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: '1. Custom Image Processing Software Development',
    intro: [
      'We build image-processing software for businesses that need functionality beyond standard image-editing tools or ready-made services. The application can be designed around your image sources, processing rules and existing systems.',
    ],
    lead: 'Development can include:',
    items: [
      'Custom image-processing applications and backend services.',
      'Image upload, validation and format handling.',
      'Image resizing, cropping and transformation.',
      'Automated image enhancement and filtering.',
      'Processing workflows and output management.',
      'User interfaces for reviewing images and results.',
      'Integration with databases and business applications.',
    ],
    outro: [
      'The aim is to provide image-processing functionality that fits your operations rather than making your team work around a disconnected tool.',
    ],
  },
  {
    title: '2. AI Image Processing and Image Enhancement',
    intro: [
      'AI image processing combines image-processing techniques with machine-learning methods where a task needs more than fixed transformations. Depending on the image and intended result, processing can improve visual consistency or help prepare images for further use.',
    ],
    lead: 'A solution may include:',
    items: [
      'Brightness and contrast adjustment.',
      'Image denoising and noise reduction.',
      'Sharpening and colour correction.',
      'Image restoration for selected forms of degradation.',
      'Image resizing and resolution enhancement.',
      'Background removal where suitable.',
      'Image normalisation for consistent visual inputs.',
    ],
    outro: [
      'Not every task needs AI. Traditional algorithms can be more suitable for predictable operations such as resizing, filtering and format conversion. We consider the required result before choosing an approach. Image enhancement also has limits: missing detail cannot always be recovered, and aggressive processing can remove useful information.',
    ],
  },
  {
    title: '3. Bulk and Batch Image Processing',
    intro: [
      'Businesses handling large image collections may need to apply the same operations repeatedly. Bulk image processing automates these tasks, while batch processing allows groups of images to be handled through scheduled or queued jobs.',
    ],
    lead: 'A batch image-processing workflow can include:',
    items: [
      'Processing multiple images using defined rules.',
      'Resizing, cropping and format conversion.',
      'Applying consistent enhancement settings.',
      'Validating image files before processing.',
      'Storing processed images and related metadata.',
      'Tracking job status and reporting failed items.',
      'Retrying suitable failed jobs without repeating completed work.',
    ],
    outro: [
      'This approach can support product image collections, document archives, uploaded media and other image-heavy business workflows. Processing capacity depends on image size, workload, infrastructure and performance requirements.',
    ],
  },
  {
    title: '4. Image Processing API Development and Integration',
    intro: [
      'An image-processing API allows other applications to use image-processing functionality without rebuilding the same operations in each system.',
    ],
    lead: 'We can develop API-based processing services that support workflows such as:',
    items: [
      'Receiving uploaded images or supported image references.',
      'Checking file types, dimensions and image integrity.',
      'Applying the required transformations.',
      'Returning processed images or structured metadata.',
      'Connecting with web and mobile applications.',
      'Passing results to storage systems or business databases.',
      'Reporting processing status and errors.',
    ],
    outro: [
      'APIs can make image-processing functionality reusable across different applications. The design depends on security, file sizes, expected traffic and whether processing needs to happen immediately or in the background.',
    ],
  },
  {
    title: '5. Image Preprocessing for OCR and Document Processing',
    intro: [
      'Scanned documents and photographs can contain skewed pages, uneven lighting, noise or low contrast. These issues can make text extraction more difficult.',
      'Image preprocessing prepares document images before they are passed to OCR or document-processing software.',
    ],
    lead: 'Depending on the source material, this can include:',
    items: [
      'Page orientation correction and deskewing.',
      'Cropping and page-region detection.',
      'Noise reduction and background cleanup.',
      'Brightness and contrast adjustment.',
      'Thresholding and binarisation.',
      'Image resizing and format conversion.',
      'Preparing images for text extraction and validation.',
    ],
    outro: [
      'A typical workflow is document image, preprocessing, OCR, extracted text and structured information. Processing can improve input quality, but it cannot guarantee correct text extraction from every scan or photograph.',
      [
        'For workflows that need to interpret extracted text, we can also consider integration with ',
        { text: 'Natural Language Processing', href: `${SITE}/nlp-computer-vision/nlp` },
      ],
    ],
  },
  {
    title: '6. Image Quality Assessment and Analysis',
    intro: [
      'Not every uploaded image is suitable for its intended purpose. A quality assessment process can identify images that may need correction, further review or rejection before they enter another workflow.',
    ],
    lead: 'Depending on the application, image analysis can assess:',
    items: [
      'Blur and focus.',
      'Brightness and exposure.',
      'Contrast and visual noise.',
      'Resolution and image dimensions.',
      'Compression artefacts.',
      'Orientation and file integrity.',
      'Differences between images.',
      'Selected visual measurements or features.',
    ],
    outro: [
      'The system can apply defined quality checks and return results for automatic handling or human review. This can help businesses manage image quality more consistently without assuming that every image can be corrected automatically.',
    ],
  },
  {
    title: '7. Image Processing for Computer Vision and Machine Learning',
    intro: [
      'Image processing often prepares visual data before it is used by an AI model. Consistent image dimensions, colour representation and input quality can help make model inputs more suitable for evaluation and deployment.',
    ],
    lead: 'Depending on the project, preprocessing can include:',
    items: [
      'Resizing and normalising images.',
      'Removing unwanted noise.',
      'Adjusting contrast and colour.',
      'Cropping relevant image regions.',
      'Validating and organising datasets.',
      'Preparing images for model inference.',
    ],
    outro: [
      [
        'Image processing focuses on transforming or preparing visual data. ',
        {
          text: 'Computer Vision Development Services',
          href: `${SITE}/nlp-computer-vision/computer-vision`,
        },
        ' focus on interpreting image content, such as identifying objects or classifying visual information. Some applications use both. Where a project also requires model development or training, explore our ',
        { text: 'Machine Learning Development Services', href: `${SITE}/machine-learning-ml` },
      ],
    ],
  },
];

const reasons = [
  {
    title: 'Software built around your workflow',
    text: [
      'We consider how images are captured, uploaded, processed, stored and used. This helps shape a solution around your actual business operations rather than providing isolated image transformations.',
    ],
  },
  {
    title: 'Practical technology choices',
    text: [
      'AI is not always necessary for image processing. We consider whether conventional algorithms, machine-learning methods or a combination of approaches is suitable for the task, data and expected output.',
    ],
  },
  {
    title: 'Testing beyond ideal images',
    text: [
      'Real image collections contain different sizes, formats, lighting conditions and levels of quality. We consider these variations during testing, including corrupted files, unusual dimensions and processing failures.',
    ],
  },
  {
    title: 'Integration with existing applications',
    text: [
      'Image-processing functionality can be connected to suitable web applications, mobile apps, APIs, databases and business workflows. This helps your team use processed images where they are needed.',
    ],
  },
  {
    title: 'Clear scope and communication',
    text: [
      'Paid discovery gives us time to review your requirements, available images, integrations and technical options before defining the project. Deliverables, responsibilities and costs are then set out in the project proposal.',
    ],
  },
  {
    title: 'Software ownership and ongoing support',
    text: [
      'You own the software we build for you.',
      'We can also discuss maintenance, monitoring, updates and further development as part of the agreed project requirements.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Paid Discovery',
    text: 'We discuss your business objective, image sources, processing requirements and expected outputs. Discovery is paid; if the project proceeds, the discovery fee is adjusted against the project cost.',
  },
  {
    title: '2. Image Data and Feasibility Assessment',
    text: 'We review representative images, file formats, quality variations and processing volumes. We identify potential limitations and assess whether the proposed approach is suitable.',
  },
  {
    title: '3. Solution Design',
    text: 'We define the processing workflow, software components, API requirements, storage approach and deployment options. We also agree how the results will be tested.',
  },
  {
    title: '4. Development and Integration',
    text: 'We develop the image-processing functionality and build the required application or backend components. Where included in the agreed scope, we connect the solution to existing software and data systems.',
  },
  {
    title: '5. Testing and Quality Review',
    text: 'We test representative images and processing conditions. This can include file validation, output quality, error handling, processing performance and integration checks.',
  },
  {
    title: '6. Deployment and Handover',
    text: 'Once the agreed requirements are met, we prepare the software for deployment and provide relevant technical documentation and handover information.',
  },
  {
    title: '7. Maintenance and Improvement',
    text: 'If required, we can discuss ongoing support, monitoring, software updates and changes to processing workflows as business needs develop.',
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

const heroLinkClass = 'text-white underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

export default function ImageProcessingPage() {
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
              Image Processing Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides image processing services for UK businesses that need to enhance, transform,
              validate and process digital images through software. We develop custom image-processing solutions that
              help businesses handle visual data, automate repetitive tasks and prepare images for applications,
              documents and AI workflows.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need to process large image collections, improve inconsistent image quality, prepare scanned
              documents for text extraction or add image-processing functionality to an existing application, we can
              develop a solution around your requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our work covers the complete software workflow, from image assessment and processing design to
              development, testing, integration and deployment. Image processing uses software and algorithms to
              change, enhance or prepare digital images. For businesses, the value often comes from making these
              operations repeatable. Instead of handling every image manually, a software system can apply defined
              processing rules and return consistent outputs.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Planning an image-processing project?{' '}
              <Link href={CONTACT_URL} className={heroLinkClass}>
                Contact Clickmasters
              </Link>{' '}
              to discuss your requirements and arrange a paid discovery phase.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>About Us</H2>
            <P>
              Clickmasters develops custom software, AI-powered applications and business system integrations for UK
              businesses.
            </P>
            <P>
              Our company-wide experience includes 10+ years in software development, 200+ projects delivered, 50+
              clients served and 12+ industries served. We use this experience to understand the business requirement
              before deciding how the software should work.
            </P>
            <P>
              Image-processing projects often involve more than applying filters or improving image quality. They can
              require reliable file handling, automated workflows, APIs, storage, application integration and testing
              with different image conditions. We consider these requirements together when planning a solution.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Image Processing Services</H2>
          <P className="max-w-5xl">
            We develop image-processing software around the images, processing tasks and business workflows involved
            in each project. Depending on your requirements, this can include the following services.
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
          <H2>Our Image Processing Development Process</H2>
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
          <H2>Relevant Project Experience</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">AI-Assisted Wound Assessment Platform</h3>
            <p className={cardText}>
              <strong className="text-primary">Challenge:</strong> A UK community nursing service needed a mobile
              application to support wound assessment using photographs and AI-assisted image analysis.
            </p>
            <p className={cardText}>
              <strong className="text-primary">Solution:</strong> Clickmasters developed a mobile platform using React
              Native, Python/FastAPI and PostgreSQL. Its image-analysis component used a MobileNetV3 model, with
              on-device inference and healthcare data integration.
            </p>
            <p className={cardText}>
              <strong className="text-primary">Reported outcome:</strong> The project reduced wound documentation time
              from 8.4 minutes to 3.1 minutes. The platform supported nurses in recording and reviewing wound
              information within their care workflow.
            </p>
            <p className={cardText}>
              This project demonstrates relevant experience with image-based machine learning and mobile AI
              applications. It is not a dedicated image-processing software deployment, and we do not present it as
              one.
            </p>
            <p className={cardText}>
              <Link href={`${SITE}/case-studies/medtech-ai-wound-assessment-community`} className={linkClass}>
                View the MedTech AI Wound Assessment case study
              </Link>
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {imageProcessingFaqs.map((f, i) => (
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
          <div className="mt-12 max-w-5xl rounded-3xl p-7 md:p-9 shadow-sm" style={heroGradient}>
            <p className="font-body text-lg leading-8 text-white">
              Discuss your image-processing requirements with Clickmasters. Tell us what your images need to do, how
              they enter your current systems and what you want to automate.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white">
              <Link href={CONTACT_URL} className={heroLinkClass}>
                Contact Clickmasters
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
