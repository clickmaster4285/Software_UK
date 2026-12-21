// components/landing/sub-services/SpeechRecognitionPage.jsx
// Dedicated content for /nlp-computer-vision/speech-recognition
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const SPEECH_RECOGNITION_SLUG = 'speech-recognition';
export const SPEECH_RECOGNITION_META_TITLE = 'Speech Recognition Development UK | Clickmasters';
export const SPEECH_RECOGNITION_META_DESCRIPTION =
  'Clickmasters develops custom speech recognition software for UK businesses, including speech-to-text, real-time transcription, voice applications and software integration.';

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
export const speechRecognitionFaqs = [
  {
    number: '1.',
    question: 'What is speech recognition software development?',
    answer: [
      'Speech recognition software development involves building applications that convert spoken audio into text or use speech as an input for software functions. It can include recorded transcription, real-time speech-to-text, voice commands, speaker diarisation and integrations with business systems.',
    ],
  },
  {
    number: '2.',
    question: 'Can speech recognition software understand different UK accents?',
    answer: [
      'Speech recognition performance can vary across regional accents, dialects, speaking styles and recording conditions. We can assess representative audio samples and test the selected recognition approach against the intended users. Accuracy should be evaluated rather than assumed for every accent.',
    ],
  },
  {
    number: '3.',
    question: 'Can you develop custom speech-to-text software for businesses?',
    answer: [
      'Yes. We can develop custom speech-to-text applications around your business workflows, including recorded audio transcription, live transcription, specialist vocabulary, searchable transcripts and integrations with existing software. The technical approach depends on your requirements and available audio data.',
    ],
  },
  {
    number: '4.',
    question: 'Can speech recognition software work in real time?',
    answer: [
      'Yes. Real-time speech recognition can process audio as someone speaks and display partial or completed transcription results. The achievable response time depends on the recognition technology, network conditions, audio processing and application architecture.',
    ],
  },
  {
    number: '5.',
    question: 'Can speech recognition integrate with existing business software?',
    answer: [
      'Yes. Speech recognition can connect with web applications, mobile apps, CRM platforms, contact-centre systems, databases and other business software. Integration methods may include APIs, SDKs, WebSockets and webhooks, depending on the systems involved.',
    ],
  },
  {
    number: '6.',
    question: 'How do you measure speech recognition accuracy?',
    answer: [
      "One common measure is Word Error Rate (WER), which evaluates word substitutions, deletions and insertions against a reference transcript. Testing can also consider specialist terminology, accents, speaker diarisation, background noise and processing latency. The appropriate measures depend on the application's intended use.",
    ],
  },
  {
    number: '7.',
    question: 'Can speech recognition software run on-premises or on a private cloud?',
    answer: [
      'Yes, depending on the selected recognition technology and infrastructure requirements. Cloud APIs, self-hosted models, private-cloud deployments and on-device processing each have different costs, performance and maintenance needs. We assess these options during solution design.',
    ],
  },
  {
    number: '8.',
    question: 'How much does speech recognition software development cost?',
    answer: [
      "The cost depends on the application's features, audio volume, recognition technology, integrations, deployment environment and testing requirements. A basic transcription feature has different development needs from a real-time, multi-speaker enterprise application. Clickmasters begins with a paid discovery process to assess requirements and define the project scope. If you proceed with development, the discovery fee is adjusted against the project cost.",
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const speechRecognitionFaqSchemaItems = speechRecognitionFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'Custom Speech Recognition Software Development',
    intro: [
      'We build speech-enabled applications around specific business requirements, from individual product features to larger software systems. The solution can use an existing recognition engine, a customised approach or a combination of technologies, depending on the project.',
    ],
    lead: 'Our development can include:',
    items: [
      'Custom speech recognition applications for web and mobile platforms.',
      'Speech input for business software and internal tools.',
      'Audio capture, processing and transcription workflows.',
      'Custom vocabulary for industry terms, names and abbreviations.',
      'User interfaces for reviewing and correcting recognised speech.',
      'Integration with databases and existing business applications.',
    ],
  },
  {
    title: 'Speech-to-Text and Transcription Software',
    intro: [
      'Speech-to-text software converts spoken audio into written text. We develop transcription workflows for both recorded audio and live speech, helping businesses make spoken information easier to review and search.',
    ],
    lead: 'Capabilities can include:',
    items: [
      'Transcription of recorded audio and video.',
      'Automatic speech recognition (ASR) for spoken language.',
      'Batch processing of uploaded audio files.',
      'Transcript formatting, punctuation and timestamps.',
      'Searchable transcripts and structured text outputs.',
      'Custom terminology for legal, medical and business vocabulary.',
    ],
    outro: [
      'The recognition approach is selected according to audio quality, language requirements, processing volume and the level of accuracy needed for the intended use.',
    ],
  },
  {
    title: 'Real-Time Speech Recognition Development',
    intro: [
      'Real-time speech recognition processes audio while someone is speaking. It can support live transcription, voice-enabled applications and systems that need to respond to spoken input without waiting for a complete recording.',
    ],
    lead: 'We can develop features such as:',
    items: [
      'Streaming speech-to-text processing.',
      'Live transcription interfaces.',
      'Partial and final transcript handling.',
      'Speech detection and endpointing.',
      'Low-latency audio processing workflows.',
      'Error handling for interrupted or incomplete audio streams.',
    ],
    outro: [
      'Performance depends on the recognition technology, audio conditions, network connection and application architecture. We assess these factors when designing the solution.',
    ],
  },
  {
    title: 'AI-Powered Voice Applications',
    intro: [
      'Speech recognition can become part of a wider application that lets people interact with software using their voice. We develop voice-enabled features that connect spoken input with useful application actions.',
    ],
    lead: 'These can include:',
    items: [
      'Voice commands for web and mobile applications.',
      'Spoken input for forms, reports and business records.',
      'Voice-enabled search and navigation.',
      'Speech interfaces for internal business tools.',
      'Voice-driven customer and employee workflows.',
      'Connections between recognised speech and other application functions.',
    ],
    outro: [
      [
        'Where a workflow needs to understand the meaning of recognised text, speech recognition can work alongside ',
        { text: 'Natural Language Processing (NLP)', href: `${SITE}/nlp-computer-vision/nlp` },
        ' and other AI capabilities. For applications that combine spoken input with visual information, ',
        { text: 'computer vision', href: `${SITE}/nlp-computer-vision/computer-vision` },
        ' may also form part of the wider solution.',
      ],
    ],
  },
  {
    title: 'Speaker Diarisation and Audio Processing',
    intro: [
      'When a recording contains several speakers, a transcript may need to show who spoke during each part of the conversation. Speaker diarisation separates speech into speaker-labelled segments without necessarily identifying the speakers by their real-world identities.',
    ],
    lead: 'Depending on the project, we can incorporate:',
    items: [
      'Speaker diarisation for multi-speaker recordings.',
      'Voice Activity Detection (VAD) to identify sections containing speech.',
      'Audio preprocessing and noise reduction.',
      'Timestamp alignment for transcript segments.',
      'Handling of pauses, interruptions and overlapping speech.',
      'Structured transcript outputs for further processing.',
    ],
    outro: [
      'Speaker diarisation is different from biometric voice identification. If a system needs to identify or authenticate someone using their voice, additional technical and data-protection requirements must be considered.',
    ],
  },
  {
    title: 'Speech Recognition Integration Services',
    intro: [
      'A speech recognition feature should fit into the software your business already uses. We develop integrations that connect recognition services with applications, databases and operational workflows.',
    ],
    lead: 'Integration work can include:',
    items: [
      'REST API and SDK integration.',
      'WebSocket connections for live audio streams.',
      'CRM and contact-centre system integrations.',
      'Mobile and web application connections.',
      'Document management and business workflow integration.',
      'Structured transcript delivery through APIs and webhooks.',
    ],
    outro: [
      "For healthcare applications, integration requirements may include Electronic Patient Record (EPR) or Electronic Health Record (EHR) systems and relevant interoperability standards. These requirements depend on the organisation's systems and intended use.",
    ],
  },
  {
    title: 'Speech Recognition Testing and Optimisation',
    intro: [
      'A speech recognition system needs to be tested using audio that reflects its intended users and operating environment. A successful demonstration with clear speech does not guarantee the same results with regional accents, specialist terminology or noisy recordings.',
    ],
    lead: 'Our testing approach can cover:',
    items: [
      'Recognition performance across representative accents and speech patterns.',
      'Background noise, microphone quality and telephone audio.',
      'Specialist vocabulary, names, numbers and abbreviations.',
      'Multi-speaker transcription and diarisation.',
      'Word Error Rate (WER) and other suitable evaluation measures.',
      'Processing latency, reliability and error handling.',
    ],
    outro: [
      'We can use the results to identify weaknesses, improve the application and assess whether the solution meets the agreed project requirements.',
    ],
  },
];

const reasons = [
  {
    title: 'Software Built Around Your Requirements',
    text: [
      'Every organisation has different users, workflows and audio requirements. We develop software around the intended application instead of assuming that one standard transcription product will meet every need.',
    ],
  },
  {
    title: 'Practical Technical Decisions',
    text: [
      [
        'The right recognition approach depends on accuracy requirements, audio volume, latency, privacy and infrastructure. We assess these factors before selecting an appropriate model, API or deployment approach. Where machine learning is needed beyond the speech recognition component, we can also consider relevant ',
        { text: 'Machine Learning (ML) solutions', href: `${SITE}/machine-learning-ml` },
      ],
    ],
  },
  {
    title: 'Integration With Existing Systems',
    text: [
      'Your business may already use CRM software, internal applications, mobile platforms or document management tools. We consider these systems during development so speech recognition can become part of a wider workflow.',
    ],
  },
  {
    title: 'Testing Beyond Ideal Audio Conditions',
    text: [
      'Regional accents, fast speech, overlapping conversations and background noise can affect recognition quality. We consider representative audio conditions and agreed evaluation criteria rather than relying only on demonstrations.',
    ],
  },
  {
    title: 'Security and Data Handling',
    text: [
      'Audio recordings and transcripts can contain personal, confidential or commercially sensitive information. We consider access controls, encryption, processing arrangements, data retention and deletion requirements as part of the solution design.',
      "Cloud APIs, private infrastructure and on-device processing have different trade-offs. We discuss these options according to the project's requirements.",
    ],
  },
  {
    title: 'Ownership and Ongoing Support',
    text: [
      'You own the software we build for you.',
      'Speech recognition software may need changes as user requirements, recognition technologies and business processes evolve. We can support further development, maintenance, integrations and improvements after deployment.',
    ],
  },
];

const processSteps = [
  {
    title: '1. Discovery and Requirements',
    text: [
      'We discuss your business objectives, intended users, audio sources and required outputs. We also identify integration needs, performance expectations, privacy considerations and deployment constraints.',
      'Discovery is paid. If the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
  },
  {
    title: '2. Audio and Technical Assessment',
    text: [
      'Where suitable recordings are available, we assess their quality, accents, terminology, speaker characteristics and operating conditions. This helps identify potential recognition challenges before development begins.',
    ],
  },
  {
    title: '3. Solution Design and Technology Selection',
    text: [
      'We assess suitable speech recognition models, APIs and processing approaches. The proposed architecture considers transcription requirements, real-time performance, infrastructure, integration and data handling.',
    ],
  },
  {
    title: '4. Prototype and Evaluation',
    text: [
      'We can develop a proof of concept to test the proposed approach against representative audio. Evaluation criteria are agreed upon according to the intended use, including transcription quality, latency and handling of specialist vocabulary.',
    ],
  },
  {
    title: '5. Software Development and Integration',
    text: [
      'We develop the required application, audio-processing workflows, APIs and user interfaces. We also connect the solution to relevant business systems and implement the required data-handling processes.',
    ],
  },
  {
    title: '6. Testing and Quality Assurance',
    text: [
      'We test the application across relevant audio conditions and usage scenarios. This can include accent variation, background noise, multiple speakers, security, performance, error handling and integration behaviour.',
    ],
  },
  {
    title: '7. Deployment and Ongoing Support',
    text: [
      'We prepare the application for the agreed deployment environment, assist with release and provide further development or maintenance as required. Monitoring can help identify performance changes and areas that need improvement.',
    ],
  },
];

const project = {
  title: 'AI Document Intelligence for a UK Law Firm',
  paragraphs: [
    'A UK law firm needed to reduce the time spent processing documents while keeping sensitive information within its own infrastructure.',
    "Clickmasters developed an AI document intelligence solution designed around the firm's document-processing workflow.",
  ],
  lead: 'Project details:',
  details: [
    ['Challenge:', 'Document processing was taking an average of 3.2 hours.'],
    ['Solution:', 'An AI-powered document processing workflow.'],
    ['Delivery:', '12 weeks.'],
    ['Initial budget:', '£120,000.'],
    ['Final project cost:', '£108,000.'],
    ['Outcome:', 'Processing time reduced from 3.2 hours to 42 minutes, a 78% reduction.'],
    ['Data handling:', "No client data left the firm's infrastructure during processing."],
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

export default function SpeechRecognitionPage() {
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
              Speech Recognition Development for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Clickmasters provides speech recognition development services for UK businesses that want to turn spoken
              audio into useful digital information. We develop custom speech recognition software for applications
              that need speech-to-text conversion, real-time transcription, voice input and audio processing.
            </p>
            <p className={heroText}>
              Whether you want to add transcription to an existing product, automate voice-based workflows or build a
              new speech-enabled application, we can help plan and develop a solution around your requirements.
            </p>
            <p className={heroText}>
              Speech recognition systems need to handle more than clear speech in quiet environments. Accents,
              background noise, specialist terminology, multiple speakers, processing delays and data privacy can all
              affect how well a solution works. We consider these factors during development and testing.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your speech recognition project with Clickmasters.
            </p>
            <p className="mt-4 font-body text-lg leading-8 text-white/90">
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
              Clickmasters is a software development company with 10+ years of experience delivering digital solutions
              for businesses. We have delivered 200+ projects, served 50+ clients and worked across 12+ industries.
            </P>
            <P>
              We help UK startups, SMEs and established organisations plan, develop and improve software around their
              operational needs. Our work covers custom applications, AI solutions, integrations and connected business
              systems.
            </P>
            <P>
              For speech recognition projects, we focus on the complete application rather than transcription alone.
              This includes understanding the audio requirements, selecting an appropriate recognition approach,
              developing the software, connecting it to existing systems and testing its performance.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Speech Recognition Development Services</H2>
          <P className="max-w-5xl">
            We develop speech recognition software around the way your customers, employees and business systems need
            to use spoken information.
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
          <H2>Our Speech Recognition Development Process</H2>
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
          <H2>Relevant AI Project Experience</H2>
          <P className="max-w-5xl">
            Our experience includes AI-powered software and data-processing systems. While the following example is
            not a speech recognition project, it demonstrates relevant experience in developing AI applications that
            handle business information and operational requirements.
          </P>
          <article className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-primary">{project.title}</h3>
            {project.paragraphs.map((text, i) => (
              <p key={i} className={cardText}>
                {text}
              </p>
            ))}
            <p className={cardText}>
              <strong className="font-semibold text-primary">{project.lead}</strong>
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
              {project.details.map(([label, value]) => (
                <li key={label}>
                  <strong className="font-semibold text-primary">{label}</strong> {value}
                </li>
              ))}
            </ul>
          </article>
          <P className="max-w-5xl">
            This was a document intelligence project, not a speech recognition implementation. It demonstrates relevant
            experience with AI software development, sensitive business information and workflow-focused solutions.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Speech Recognition Development FAQs</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {speechRecognitionFaqs.map((f, i) => (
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
