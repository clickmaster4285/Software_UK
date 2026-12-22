// components/landing/sub-services/RecommendationSystemsPage.jsx
// Dedicated content for /machine-learning-ml/recommendation-systems
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const RECOMMENDATION_SYSTEMS_SLUG = 'recommendation-systems';
export const RECOMMENDATION_SYSTEMS_META_TITLE = 'Recommendation System Development Services UK | Clickmasters';
export const RECOMMENDATION_SYSTEMS_META_DESCRIPTION =
  'Clickmasters provides recommendation system development services for UK businesses, building custom AI-powered engines for personalised products, content and digital experiences.';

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
export const recommendationSystemsFaqs = [
  {
    number: '1.',
    question: 'How much does recommendation system development cost?',
    answer: [
      'The cost depends on data readiness, catalogue size, interaction volume, model complexity, integrations and whether recommendations need to be generated in real time. We assess these requirements during paid discovery before preparing a project scope and estimate.',
    ],
  },
  {
    number: '2.',
    question: 'How long does it take to develop a recommendation system?',
    answer: [
      'The timeline depends on the available data, chosen recommendation approach, application architecture and testing requirements. A focused proof of concept will generally have a smaller scope than a production system with multiple integrations and ongoing monitoring. We establish the timeline after reviewing the project.',
    ],
  },
  {
    number: '3.',
    question: 'What data is needed to build a recommendation system?',
    answer: [
      'Common data includes user-item interactions, product or content details, browsing activity, clicks, purchases, ratings and stated preferences. The exact requirements depend on the use case. We assess data quality and availability before selecting a model.',
    ],
  },
  {
    number: '4.',
    question: 'Which recommendation algorithm is right for my business?',
    answer: [
      'Collaborative filtering uses patterns in user-item interactions, while content-based filtering uses item characteristics and user interests. Hybrid systems combine approaches. We recommend a method based on your data, platform, catalogue and personalisation requirements.',
    ],
  },
  {
    number: '5.',
    question: 'Can a recommendation system work with new users and products?',
    answer: [
      'Yes. Cold-start strategies can help when a user or item has little interaction history. Options include onboarding preferences, item metadata, content-based recommendations and popularity-based fallbacks. The suitable method depends on the information available.',
    ],
  },
  {
    number: '6.',
    question: 'Can you integrate a recommendation engine with existing software?',
    answer: [
      'Yes. A custom recommendation engine can be connected to websites, mobile applications, e-commerce platforms, SaaS products and marketplaces. Integration may use REST APIs and data pipelines, depending on your existing architecture.',
    ],
  },
  {
    number: '7.',
    question: 'How do you measure recommendation system performance?',
    answer: [
      'We select measures based on the purpose of the system. These may include Precision@K, Recall@K, NDCG@K, MAP, catalogue coverage and diversity. Where appropriate, A/B testing can compare user engagement and business outcomes. No single metric is suitable for every project.',
    ],
  },
  {
    number: '8.',
    question: 'How do you protect customer data in a recommendation system?',
    answer: [
      'We consider data minimisation, access controls, secure data handling, retention and relevant privacy requirements during development. The controls depend on the information processed and how recommendations are used. We can discuss the technical requirements during discovery.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const recommendationSystemsFaqSchemaItems = recommendationSystemsFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

const heroBenefits = [
  'Make large product or content catalogues easier to explore.',
  'Deliver suggestions based on customer interests and activity.',
  'Improve product discovery across websites and applications.',
  'Create more relevant user experiences.',
  'Support related product suggestions, cross-selling and content discovery.',
  'Reduce reliance on generic recommendation rules.',
  'Use customer and item data more effectively.',
];

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
const services = [
  {
    title: 'Custom Recommendation System Development',
    intro: [
      'We build recommendation systems around your platform, users, catalogue and business objectives. The system can use one recommendation approach or combine several methods where this provides a better fit.',
    ],
    lead: 'Development can include:',
    items: [
      'Requirements and recommendation use-case assessment.',
      'User, item and interaction data analysis.',
      'Recommendation architecture and model selection.',
      'Personalised recommendation logic.',
      'Business rules and item eligibility checks.',
      'Model testing and integration planning.',
    ],
  },
  {
    title: 'Collaborative Filtering Recommendation Systems',
    intro: [
      'Collaborative filtering identifies patterns in how users interact with items. It can recommend products or content based on similar users or relationships between items.',
    ],
    lead: 'Depending on your data, development may include:',
    items: [
      'User-based collaborative filtering.',
      'Item-based collaborative filtering.',
      'User-item interaction analysis.',
      'Implicit feedback from views, clicks and purchases.',
      'Explicit feedback such as ratings and likes.',
      'Matrix factorisation where appropriate.',
    ],
    outro: ['This approach can be useful when a platform has enough interaction history to identify meaningful patterns.'],
  },
  {
    title: 'Content-Based Recommendation Systems',
    intro: [
      "Content-based filtering recommends items by comparing their features with a user's interests or previous interactions. It can be useful when product descriptions, categories, tags or other item information are available.",
    ],
    lead: 'We can work with:',
    items: [
      'Product attributes and catalogue metadata.',
      'Categories, tags and descriptions.',
      'Content topics and keywords.',
      'User preferences and previous activity.',
      'Similarity calculations and item representations.',
      'Semantic embeddings where suitable for the project.',
    ],
    outro: ['This approach can also help recommend new items that have little or no interaction history.'],
  },
  {
    title: 'Hybrid and Context-Aware Recommendation Systems',
    intro: [
      "Hybrid recommendation systems combine methods such as collaborative and content-based filtering. Context-aware systems can also consider relevant information about a user's current session or situation.",
    ],
    lead: 'Depending on the requirements, these systems can use:',
    items: [
      'User preferences and interaction history.',
      'Item characteristics and similarity.',
      'Current session activity.',
      'Relevant device or platform context.',
      'Business rules and recommendation constraints.',
      'Combined scoring and ranking methods.',
    ],
    outro: [
      'A hybrid approach may help address limitations in relying on a single data source or algorithm. Its value should be tested against a suitable baseline.',
    ],
  },
  {
    title: 'E-commerce and Product Recommendation Engines',
    intro: [
      'Product recommendation systems help shoppers discover relevant products across an online store or marketplace. Recommendations can appear at different points in the shopping journey.',
    ],
    lead: 'Possible applications include:',
    items: [
      'Personalised product suggestions.',
      'Similar and related products.',
      'Frequently purchased together recommendations.',
      'Recently viewed or relevant items.',
      'Alternative product suggestions.',
      'Cross-selling and upselling recommendations.',
    ],
    outro: [
      'Recommendations can take account of product attributes, availability and relevant customer interactions. Inventory and catalogue rules can also help prevent unsuitable or unavailable products from appearing.',
    ],
  },
  {
    title: 'Content, SaaS and Marketplace Recommendation Systems',
    intro: [
      'Recommendation technology can support more than online shopping. We develop solutions for digital platforms that need to match users with relevant content, features, listings or services.',
    ],
    lead: 'Use cases can include:',
    items: [
      'Articles, videos, courses and other digital content.',
      'SaaS feature and resource suggestions.',
      'Marketplace products, listings and service providers.',
      'B2B product and catalogue recommendations.',
      'Personalised content feeds and user dashboards.',
      'Relevant next-step suggestions within an application.',
    ],
    outro: ["The recommendation logic is designed around the platform's users and workflows."],
  },
  {
    title: 'Recommendation Engine API Development and Integration',
    intro: [
      'A recommendation model needs a reliable way to deliver results to the application. We can develop recommendation APIs that allow existing software to request and display ranked suggestions.',
    ],
    lead: 'Integration work can include:',
    items: [
      'REST API development.',
      'Website and mobile application integration.',
      'E-commerce and marketplace backends.',
      'CRM, CMS and catalogue connections where required.',
      'User, item and interaction data pipelines.',
      'Authentication, logging and error handling.',
      'Batch or real-time recommendation delivery.',
    ],
    outro: [
      'The architecture depends on the number of users and items, data update frequency, response-time needs and existing infrastructure.',
    ],
  },
  {
    title: 'Recommendation Model Evaluation and Monitoring',
    intro: [
      'A recommendation engine needs testing before launch and monitoring after deployment. We assess model quality using measures that match the recommendation task and business objective.',
    ],
    lead: 'Evaluation may include:',
    items: [
      'Precision@K and Recall@K for relevant recommendations.',
      'NDCG@K and MAP for ranking quality.',
      'Catalogue coverage and recommendation diversity.',
      'Offline testing against historical interaction data.',
      'A/B testing where the platform and traffic allow it.',
      'Monitoring of response times, data changes and model performance.',
    ],
    outro: [
      'We can also plan for model updates as customer behaviour, products and content change. Offline test scores alone do not guarantee higher conversions or revenue, so business outcomes should be measured separately.',
    ],
  },
];

const reasons = [
  {
    title: 'Development Based on Your Business Goals',
    text: [
      'We start with the problem your business needs to solve. The recommendation strategy is shaped around your users, products, platform and intended outcomes rather than selecting an algorithm simply because it is popular.',
    ],
  },
  {
    title: 'Practical Machine Learning and Software Engineering',
    text: [
      [
        'A recommendation engine must work as part of a wider application. Our software development experience helps connect data processing, model development, backend services and user-facing platforms. Learn more about our ',
        { text: 'machine learning development services', href: `${SITE}/machine-learning-ml` },
      ],
    ],
  },
  {
    title: 'A Suitable Approach for Your Data',
    text: [
      'Not every business has extensive customer interaction history. We assess available data and consider suitable approaches, including content-based methods, collaborative filtering, hybrid models and practical fallback recommendations.',
    ],
  },
  {
    title: 'Clear Evaluation and Testing',
    text: [
      [
        'We define how recommendation quality will be assessed before deployment. This can include offline ranking metrics, coverage, diversity, response times and controlled online experiments where appropriate. Where a project requires wider analytical capabilities, our ',
        { text: 'predictive analytics services', href: `${SITE}/machine-learning-ml/predictive-analytics` },
        ' may also be relevant.',
      ],
    ],
  },
  {
    title: 'Integration with Existing Platforms',
    text: [
      'You may not need to replace your current website, application or business software. We can plan recommendation functionality around your existing architecture and the systems it needs to connect with.',
    ],
  },
  {
    title: 'Ownership and Ongoing Support',
    text: ['You own the software we build for you.'],
  },
];

// Each step: paragraphs (may be rich text) followed by its deliverable.
const processSteps = [
  {
    title: '1. Paid Discovery and Requirements',
    text: [
      'We discuss your business objectives, users, recommendation use cases and existing technology. We also review available data and identify important technical requirements. Discovery is paid. If the project proceeds, the discovery fee is adjusted against the project cost.',
    ],
    deliverable: 'Requirements and discovery findings, including an initial development direction.',
  },
  {
    title: '2. Data Assessment and Architecture',
    text: [
      'We review user-item interactions, product or content information, event tracking and data quality. We identify gaps such as missing records, duplicate events or limited interaction history.',
      'We then plan the system architecture, data workflow, integrations and evaluation criteria.',
    ],
    deliverable: 'Data assessment and recommendation architecture.',
  },
  {
    title: '3. Model Selection and Development',
    text: [
      'We select an approach that fits the problem and available data. This may involve collaborative filtering, content-based filtering, a hybrid model or another suitable method.',
      'We develop and test the recommendation logic using appropriate datasets and baseline comparisons.',
    ],
    deliverable: 'Initial recommendation model and evaluation findings.',
  },
  {
    title: '4. Ranking and Recommendation Logic',
    text: [
      'We refine how candidate items are scored and ordered. Where needed, we add business rules for availability, exclusions, freshness and recommendation diversity.',
    ],
    deliverable: 'Tested recommendation and ranking logic.',
  },
  {
    title: '5. API Development and Integration',
    text: [
      'We connect the recommendation service to your website, application or platform. Integration may include APIs, data pipelines, authentication, caching and error handling according to the agreed architecture.',
    ],
    deliverable: 'Integrated recommendation functionality.',
  },
  {
    title: '6. Testing and Deployment',
    text: [
      'We test recommendation behaviour, data handling, integration, reliability and response times against the agreed requirements. Where suitable, we compare recommendation variations through controlled experiments.',
      'After approval, we deploy the system to the agreed environment.',
    ],
    deliverable: 'Tested and deployed recommendation system.',
  },
  {
    title: '7. Monitoring and Improvement',
    text: [
      [
        'After launch, we can monitor agreed technical and recommendation-quality measures. We review changes in user behaviour, catalogue data and model performance to identify when adjustments or retraining may be needed. Our ',
        {
          text: 'AI model training and optimisation services',
          href: `${SITE}/machine-learning-ml/model-training-optimization`,
        },
        ' can support relevant model improvement requirements.',
      ],
    ],
    deliverable: 'Handover documentation and agreed ongoing support.',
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

export default function RecommendationSystemsPage() {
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
              Recommendation System Development Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Help customers discover products, content and services that are relevant to them with custom
              recommendation system development services from Clickmasters. We build machine learning recommendation
              engines around your business goals, available data and existing software.
            </p>
            <p className={heroText}>
              Whether you need personalised product suggestions, content recommendations, marketplace matching or in-app
              recommendations, we develop solutions that fit your platform and customer experience. Our work can cover
              data assessment, recommendation models, API development, integration, testing and deployment.
            </p>
            <p className={heroText}>
              A recommendation system uses customer behaviour, item information and other relevant signals to identify
              products, content or services that may interest a user. It helps people find relevant options without
              having to search through an entire catalogue.
            </p>
            <p className={heroText}>Our recommendation system development services can help your business:</p>
            <Bullets items={heroBenefits} className="text-white/80 marker:text-accent" />
            <p className={heroText}>
              We do not apply one algorithm to every project. The right recommendation engine depends on the information
              available, the type of items being recommended and how users interact with your platform.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Build a recommendation system around your business requirements.
            </p>
            <p className="mt-3 font-body text-lg leading-8 text-white">
              <Link href={`${SITE}/contact`} className={heroLink}>
                Discuss your recommendation system project.
              </Link>{' '}
              or email sales@clickmasterssoftwaredevelopmentcompany.co.uk.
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
              Clickmasters is a software development company delivering custom software, machine learning and AI
              solutions for businesses. With 10+ years of experience, 200+ projects delivered, 50+ clients served and
              experience across 12+ industries, we understand the engineering involved in building software around real
              business requirements.
            </P>
            <P>
              Our developers connect machine learning capabilities with the applications and systems businesses already
              use. This includes data processing, backend development, APIs, application integration, testing and
              deployment.
            </P>
            <P>We focus on building solutions that fit your product rather than adding technology without a clear purpose.</P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Recommendation System Development Services</H2>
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
          <H2>Our Recommendation System Development Process</H2>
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
                    <Rich parts={text} />
                  </p>
                ))}
                <p className="mt-3 max-w-4xl font-body text-base md:text-lg leading-7 text-slate-600">
                  <strong className="font-semibold text-primary">Deliverable:</strong> {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project experience */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Relevant AI and Software Development Experience</H2>
          <P className="max-w-5xl">
            Clickmasters has delivered software and AI projects across different industries. While we do not have a
            verified recommendation-system case study available to publish, our wider project experience demonstrates
            work with data-intensive applications and machine learning solutions.
          </P>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">AI Document Intelligence for a UK Law Firm</h3>
              <p className={cardText}>
                The project involved processing legal documents within the firm&apos;s infrastructure. The solution
                reduced the reported document-processing time from 3.2 hours to 42 minutes, a 78% reduction. The
                project was delivered over 12 weeks, with a final project value of £108,000.
              </p>
              <p className={cardText}>No client data left the firm&apos;s infrastructure during processing.</p>
              <p className={cardText}>
                This is an AI document-processing project, not a recommendation-system deployment. It demonstrates
                experience developing data-focused software around specific operational requirements.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-primary">AI Wound Assessment Application</h3>
              <p className={cardText}>
                Clickmasters worked on a medtech application using React Native, FastAPI, MobileNetV3 and FHIR R4. The
                project supported clinical documentation workflows, with the reported documentation time changing from
                8.4 minutes to 3.1 minutes.
              </p>
              <p className={cardText}>
                This project is also not a recommendation engine. It provides relevant evidence of experience connecting
                machine learning capabilities with an application and its wider technical environment.
              </p>
            </article>
          </div>
          <P className="max-w-5xl">
            For a recommendation-system project, we would establish the actual baseline, evaluation method and business
            measures before reporting any performance improvement.
          </P>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {recommendationSystemsFaqs.map((f, i) => (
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
