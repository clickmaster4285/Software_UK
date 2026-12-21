// components/landing/sub-services/VideoAnalyticsPage.jsx
// Dedicated content for /nlp-computer-vision/video-analytics
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const VIDEO_ANALYTICS_SLUG = 'video-analytics';
export const VIDEO_ANALYTICS_META_TITLE = 'Video Analytics Services UK | Clickmasters';
export const VIDEO_ANALYTICS_META_DESCRIPTION =
  'Clickmasters builds custom video analytics software for UK businesses, analysing live and recorded video to detect events, track objects and connect insights to business systems.';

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
export const videoAnalyticsFaqs = [
  {
    number: '1.',
    question: 'What are video analytics services?',
    answer: [
      'Video analytics services involve developing software that analyses live or recorded video to identify objects, track movement, detect defined events and generate structured information. Businesses can use the results for monitoring, reporting, searching footage and connecting video events with other applications.',
    ],
  },
  {
    number: '2.',
    question: 'Can AI video analytics software work with existing CCTV cameras?',
    answer: [
      'It may be possible where existing cameras, recorders or video management systems provide compatible streams or interfaces. Compatibility depends on the equipment, stream format, access permissions, network and project requirements. A technical assessment is needed before confirming integration.',
    ],
  },
  {
    number: '3.',
    question: 'What can a video analytics system detect?',
    answer: [
      'Depending on the models and project requirements, a system can detect people, vehicles, equipment, objects, movement, line crossings, occupancy and defined visual events. More advanced activity recognition requires suitable footage, clear event definitions and testing.',
    ],
  },
  {
    number: '4.',
    question: 'How accurate is AI video analytics, and how can false alerts be reduced?',
    answer: [
      'Accuracy depends on the model, video quality, lighting, camera position, object visibility and the event being detected. Testing with representative footage helps measure false positives and missed events. Detection thresholds, defined zones and event rules can also help reduce unnecessary alerts.',
    ],
  },
  {
    number: '5.',
    question: 'What is the difference between real-time and recorded video analytics?',
    answer: [
      'Real-time video analytics processes incoming video streams to identify events while footage is being received. Recorded video analytics processes stored footage, which is useful for historical analysis, event searches and generating metadata from existing recordings.',
    ],
  },
  {
    number: '6.',
    question: 'Can video analytics run on-premises or at the edge instead of in the cloud?',
    answer: [
      'Yes, depending on the processing requirements and available hardware. Edge or on-premises processing can keep video closer to its source, while cloud processing can support centralised infrastructure. A hybrid design may also be suitable. The right option depends on latency, bandwidth, capacity, security and operating costs.',
    ],
  },
  {
    number: '7.',
    question: 'How much does custom video analytics software development cost?',
    answer: [
      'The cost depends on the number of video streams, resolution, model complexity, training data, event requirements, integrations and deployment architecture. A system analysing one recorded video source will usually have a different scope from a real-time platform processing multiple camera feeds. We use a paid discovery process to assess requirements and define the project scope. If the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    number: '8.',
    question: 'How do you protect privacy and personal data in video analytics systems?',
    answer: [
      'Privacy requirements can include data minimisation, access controls, secure processing, defined retention periods and limiting the footage or metadata collected. UK businesses should assess their responsibilities under applicable data protection law. Depending on the purpose and level of risk, a DPIA may be required. Facial recognition and other biometric processing need particular care and a separate assessment.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const videoAnalyticsFaqSchemaItems = videoAnalyticsFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// Each service is a list of blocks rendered in order:
// { p } paragraph (rich text allowed) or { list } bullet list.
// List items may be { label, text } for "Label: text" entries.
const services = [
  {
    title: '1. Custom Video Analytics Software Development',
    blocks: [
      {
        p: 'We build custom video analytics software for applications that need to interpret video and produce structured information. The system is designed around the events and outputs your business needs.',
      },
      { p: 'Development can include:' },
      {
        list: [
          'Live and recorded video processing.',
          'Custom object detection and classification.',
          'Object tracking across video frames.',
          'Defined event and activity detection.',
          'Video metadata generation and indexing.',
          'Searchable events and video references.',
          'Automated notifications and application workflows.',
          'Integration with existing business software.',
        ],
      },
      {
        p: 'This approach is useful when standard video analytics products do not provide the functionality or integration your application requires.',
      },
    ],
  },
  {
    title: '2. AI Video Analytics and Event Detection',
    blocks: [
      {
        p: 'AI video analytics uses computer vision and machine learning to identify objects, movement and defined events in video footage. Models can be selected, adapted or developed according to the available data and intended use.',
      },
      {
        p: [
          'Development can include capabilities such as ',
          { text: 'computer vision development', href: `${SITE}/nlp-computer-vision/computer-vision` },
          ' and:',
        ],
      },
      {
        list: [
          'Person, vehicle, equipment and object detection.',
          'Object classification and movement analysis.',
          'Entry, exit and line-crossing detection.',
          'Restricted-area and zone monitoring.',
          'Occupancy and crowd-density estimation.',
          'Defined activity and anomaly detection.',
          'Event classification and alert generation.',
        ],
      },
      {
        p: 'Detection results depend on factors such as video quality, camera position, lighting, object visibility and the model being used. We assess these conditions rather than promise a fixed level of accuracy for every environment.',
      },
    ],
  },
  {
    title: '3. CCTV Video Analytics and Camera Integration',
    blocks: [
      {
        p: 'CCTV video analytics can add software-based analysis to available camera footage. Where existing equipment provides compatible video streams or interfaces, a custom analytics system may be able to use it without replacing the entire camera setup.',
      },
      { p: 'Integration can be assessed for:' },
      {
        list: [
          'IP camera and CCTV video streams.',
          'Available RTSP feeds and other supported interfaces.',
          'Network video recorders (NVRs).',
          'Video Management Systems (VMS).',
          'Camera identifiers and timestamps.',
          'Access permissions and stream authentication.',
          'Existing recording and storage workflows.',
        ],
      },
      {
        p: 'Compatibility depends on the camera, recorder, network and available interfaces. We assess the existing setup before confirming the integration approach.',
      },
    ],
  },
  {
    title: '4. Real-Time and Recorded Video Processing',
    blocks: [
      {
        p: 'Some applications need to identify events while a video stream is running. Others need to analyse stored footage, search historical recordings or process large video collections.',
      },
      { p: 'We develop processing workflows for both requirements.' },
      { p: 'Real-time video analytics can include:' },
      {
        list: [
          'Live stream ingestion and frame processing.',
          'Object detection and tracking.',
          'Event rules and alert conditions.',
          'Processing latency and stream monitoring.',
          'Event data sent to dashboards or applications.',
        ],
      },
      { p: 'Recorded video analytics can include:' },
      {
        list: [
          'Batch processing of stored footage.',
          'Historical event detection.',
          'Video indexing and metadata creation.',
          'Timestamp-based search.',
          'Retrieval of relevant video segments.',
        ],
      },
      {
        p: [
          'Video preparation and enhancement requirements can also be addressed through ',
          { text: 'image processing services', href: `${SITE}/nlp-computer-vision/image-processing` },
          ', where suitable for the project.',
        ],
      },
      {
        p: 'The processing architecture is planned around the required response time, video volume, available infrastructure and operating budget.',
      },
    ],
  },
  {
    title: '5. Object Detection, Tracking and Behaviour Analysis',
    blocks: [
      {
        p: 'Object detection identifies items within individual video frames. Object tracking connects detections across frames, allowing software to analyse movement and maintain a track over time.',
      },
      { p: 'Depending on the use case, this can support:' },
      {
        list: [
          'People and vehicle counting.',
          'Object movement and direction analysis.',
          'Entry, exit and line-crossing events.',
          'Zone occupancy and dwell-time measurement.',
          'Equipment and asset movement.',
          'Defined activity recognition.',
          'Video-based event and anomaly analysis.',
        ],
      },
      {
        p: 'More complex behaviour analysis requires clear event definitions and suitable training or evaluation data. Unusual activity should be treated as an event for review, not automatic proof of intent or wrongdoing.',
      },
    ],
  },
  {
    title: '6. Retail, Construction and Operational Video Analytics',
    blocks: [
      {
        p: 'Video analytics can help businesses turn camera footage into operational information. The relevant features depend on the environment, camera coverage and business objectives.',
      },
      { p: 'Potential applications include:' },
      {
        list: [
          {
            label: 'Retail',
            text: 'Footfall counting, queue estimation, occupancy, customer movement and area-based dwell-time analysis.',
          },
          {
            label: 'Construction',
            text: 'Defined-site monitoring, vehicle movement, restricted-zone events and visible safety-equipment checks.',
          },
          {
            label: 'Manufacturing',
            text: 'Equipment movement, production activity and defined process-event monitoring.',
          },
          {
            label: 'Warehousing and logistics',
            text: 'Vehicle tracking, movement patterns, loading-area monitoring and operational event detection.',
          },
          {
            label: 'Commercial facilities',
            text: 'Occupancy measurement, perimeter events and monitoring of selected areas.',
          },
        ],
      },
      {
        p: 'These capabilities need to be validated against representative footage. They should support operational decisions rather than replace appropriate human checks.',
      },
    ],
  },
  {
    title: '7. Video Analytics API Development and Integration',
    blocks: [
      {
        p: 'Video analytics becomes more useful when its results can be accessed by the applications and teams that need them. We can develop API and integration layers to connect analytics outputs with wider software systems.',
      },
      { p: 'Depending on the agreed scope, outputs can include:' },
      {
        list: [
          'Detected object classes and positions.',
          'Tracking information and movement data.',
          'Event types and timestamps.',
          'Confidence values and video references.',
          'Structured metadata and analytics results.',
          'Notifications and application events.',
        ],
      },
      {
        p: 'These outputs can support web applications, mobile apps, dashboards, reporting tools and internal business workflows.',
      },
    ],
  },
];

const reasons = [
  {
    title: 'Software Built Around Your Use Case',
    text: [
      'Every video analytics project has different requirements. We define the objects, events, outputs and user workflows before selecting an appropriate technical approach. This helps keep development focused on the problem your business needs to solve.',
    ],
  },
  {
    title: 'A Complete Software Development Approach',
    text: [
      [
        'Video analytics involves more than selecting an AI model. We consider video processing, data handling, application logic, APIs, user interfaces and deployment requirements as connected parts of the solution. Our wider ',
        { text: 'machine learning services', href: `${SITE}/machine-learning-ml` },
        ' support projects that require models to be developed or adapted for specific tasks.',
      ],
    ],
  },
  {
    title: 'Testing Against Realistic Video Conditions',
    text: [
      'A model that performs well on sample footage may behave differently in a working environment. We consider lighting, camera angles, image quality, movement, occlusion and background activity when planning evaluation and testing.',
    ],
  },
  {
    title: 'Flexible Deployment Planning',
    text: [
      'Depending on the project, video processing may run at the edge, on local infrastructure, in the cloud or through a hybrid architecture. We consider latency, bandwidth, compute capacity, scalability and data-handling requirements when assessing the options.',
    ],
  },
  {
    title: 'Privacy and Data Protection Considerations',
    text: [
      'Video footage may contain personal information. We consider data minimisation, access controls, retention, secure processing and deployment requirements as part of the technical design. Where applicable, the project should also account for UK GDPR, the Data Protection Act 2018 and the need for a Data Protection Impact Assessment (DPIA).',
    ],
  },
  {
    title: 'Clear Ownership and Project Communication',
    text: [
      'You own the software we build for you.',
      'We explain the project scope, technical decisions, deliverables and development stages so you can understand what is being built and how it fits your requirements.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Requirements and Use-Case Discovery',
    text: [
      'We discuss your business objectives, video sources, expected events and intended users. We also identify what the system needs to detect, how results should be presented and which applications need to receive them.',
      'Discovery is paid. If the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Video and Infrastructure Assessment',
    text: [
      'We review available footage, camera conditions, stream access, recording systems and infrastructure requirements. This helps identify potential issues with image quality, compatibility, data availability and processing capacity.',
    ],
  },
  {
    title: '3. Technical Planning and Proof of Concept',
    text: [
      'We define the proposed architecture, model requirements and processing workflow. Where feasibility is uncertain, a proof of concept can test the required detection or tracking behaviour using representative footage before full development.',
    ],
  },
  {
    title: '4. Model and Video Pipeline Development',
    text: [
      'We develop or adapt the required computer vision models and build the video-processing pipeline. This may include frame processing, object detection, tracking, event rules and metadata generation.',
    ],
  },
  {
    title: '5. Application and System Integration',
    text: [
      'We connect the analytics functionality with the required APIs, dashboards, applications, notifications or existing video infrastructure. The integration is tested against the interfaces available in the agreed environment.',
    ],
  },
  {
    title: '6. Testing and Performance Evaluation',
    text: [
      'We test the system against relevant footage and project requirements. Evaluation may include detection quality, false positives, missed events, tracking performance, processing latency and stream reliability.',
    ],
  },
  {
    title: '7. Deployment and Handover',
    text: [
      'We prepare the agreed deployment environment, documentation and handover. Ongoing monitoring, maintenance, model updates and optimisation can be included where they form part of the project agreement.',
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
      {items.map((item) =>
        typeof item === 'string' ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.label}>
            <strong className="text-primary">{item.label}:</strong> {item.text}
          </li>
        )
      )}
    </ul>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function VideoAnalyticsPage() {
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
              Video Analytics Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Turn live and recorded video into useful information with custom Video Analytics Services from
              Clickmasters. We develop software that uses computer vision and machine learning to detect objects, track
              movement, identify defined events and connect video insights with your business applications.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Manually reviewing hours of CCTV footage can take time and make important events difficult to find.
              Standard motion detection can also generate alerts that do not require action. Custom video analytics
              software helps address these problems by processing video according to your requirements.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need CCTV video analytics, real-time event detection, retail footfall measurement or
              searchable video records, we can help define and develop a solution around your data, systems and
              operational needs.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your video analytics project with Clickmasters.
            </p>
            <p className="mt-3 font-body text-lg leading-8 text-white/90">
              Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk
              <br />
              Phone: +44 7988 576086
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
              Clickmasters is a software development company providing custom software and AI development services to
              businesses. We have 10+ years of experience, delivered 200+ projects, served 50+ clients and worked
              across 12+ industries.
            </P>
            <P>
              Our work combines software engineering with practical AI capabilities. For video analytics projects, this
              means considering more than the detection model. We look at how video enters the system, how events are
              identified, where results are stored and how teams will use the information.
            </P>
            <P>
              We can help with requirements, video-data assessment, model development, processing pipelines, APIs,
              application integration and deployment planning.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Video Analytics Services</H2>
          <P className="max-w-5xl">
            We develop video analytics software around specific business requirements, video sources and operational
            workflows. Each solution is scoped according to the type of footage, expected results, processing needs and
            existing technology.
          </P>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-heading text-2xl font-bold text-primary">{s.title}</h3>
                {s.blocks.map((b, i) =>
                  b.list ? (
                    <Bullets key={i} items={b.list} />
                  ) : (
                    <p key={i} className={cardText}>
                      <Rich parts={b.p} />
                    </p>
                  )
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Why Choose Clickmasters for Video Analytics Services?</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="block h-1 w-10 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">{r.title}</h3>
                {r.text.map((text, i) => (
                  <p key={i} className="mt-3 font-body text-base leading-7 text-slate-600">
                    <Rich parts={text} />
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
          <H2>Our Video Analytics Development Process</H2>
          <P className="max-w-5xl">
            We use a structured process to understand your requirements, assess technical feasibility and develop
            software that can be evaluated against your intended use.
          </P>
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

      {/* Project experience */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Video Analytics Project Experience</H2>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <p className="font-body text-base md:text-lg leading-7 text-slate-600">
              We only publish case studies when the project details and outcomes can be supported by verified
              information. We do not currently have a verified, directly relevant video analytics case study approved
              for publication.
            </p>
            <p className={cardText}>
              For this reason, we have not presented an unrelated software or AI project as a completed video analytics
              deployment. If you are planning a project, we can discuss the requirements, available video data,
              technical feasibility and the evidence needed to evaluate a proposed solution.
            </p>
          </article>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions About Video Analytics Services</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {videoAnalyticsFaqs.map((f, i) => (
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
