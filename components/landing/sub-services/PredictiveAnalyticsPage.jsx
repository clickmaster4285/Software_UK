// components/landing/sub-services/PredictiveAnalyticsPage.jsx
// Dedicated content for /machine-learning-ml/predictive-analytics
// (rendered by app/(landing)/[mainservice]/[subservice]/page.js).
// All copy, links and FAQs are used exactly as supplied — do not rewrite, add
// or remove text here without an updated content brief.
// Links: only the URLs from the brief, on the anchor texts supplied.
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export const PREDICTIVE_ANALYTICS_SLUG = 'predictive-analytics';
export const PREDICTIVE_ANALYTICS_META_TITLE = 'Predictive Analytics Services UK | Clickmasters';
export const PREDICTIVE_ANALYTICS_META_DESCRIPTION =
  'Clickmasters provides predictive analytics services for UK businesses, developing custom models to forecast demand, understand customer behaviour and support better business decisions.';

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

// Visible FAQs. Each answer is a list of paragraphs.
// The FAQPage schema uses the same questions and answers without the list number.
export const predictiveAnalyticsFaqs = [
  {
    number: '1.',
    question: 'What are predictive analytics services?',
    answer: [
      'Predictive analytics services use historical and current data, statistical methods and machine learning to estimate likely future outcomes. Businesses use them for demand forecasting, customer churn prediction, risk assessment, maintenance planning and other decisions.',
    ],
  },
  {
    number: '2.',
    question: 'How much do predictive analytics services cost in the UK?',
    answer: [
      'The cost depends on the project scope, data quality, number of data sources, model complexity, integrations and deployment requirements. A project using well-prepared data may require less preparation than one involving several disconnected systems. We assess these requirements during paid discovery before providing a project estimate.',
    ],
  },
  {
    number: '3.',
    question: 'How long does it take to develop a predictive analytics solution?',
    answer: [
      'Timelines depend on data readiness, project complexity, model requirements and integration work. A focused proof of concept will generally involve less work than a production solution connected to several business systems. The expected timeline can be established after discovery and data assessment.',
    ],
  },
  {
    number: '4.',
    question: 'How much historical data is needed for predictive analytics?',
    answer: [
      'There is no fixed amount that suits every project. The required data depends on the prediction task, frequency of observations, business patterns and quality of records. Seasonal forecasting, for example, needs enough historical information to evaluate relevant seasonal patterns. Data feasibility should be assessed before model development.',
    ],
  },
  {
    number: '5.',
    question: 'Which technologies are used for predictive analytics?',
    answer: [
      'The technology depends on the project. Predictive analytics commonly uses Python, SQL, statistical modelling and machine learning methods such as regression, classification and time-series forecasting. The final technology choices should suit the available data, existing infrastructure and deployment requirements.',
    ],
  },
  {
    number: '6.',
    question: 'Can predictive analytics integrate with our existing business systems?',
    answer: [
      'Yes, integration can be included where the required systems provide suitable access to their data. Depending on the project, predictive outputs may connect with databases, CRM or ERP platforms, APIs, applications and business intelligence dashboards. Integration requirements are assessed during project planning.',
    ],
  },
  {
    number: '7.',
    question: 'How do you protect business data during predictive analytics development?',
    answer: [
      "Data protection requirements depend on the information being processed and the project's use case. Relevant safeguards may include access controls, secure data handling, data minimisation and appropriate retention arrangements. Where personal data or profiling is involved, applicable UK data protection requirements must also be considered.",
    ],
  },
  {
    number: '8.',
    question: 'Do predictive analytics models need ongoing maintenance?',
    answer: [
      'Yes, they may. Changes in customer behaviour, market conditions, equipment performance or incoming data can affect model performance. Monitoring helps identify these changes so the model can be reviewed, adjusted or retrained when appropriate.',
    ],
  },
];

// Plain-text answers for the FAQPage schema — same wording as the visible answers.
export const predictiveAnalyticsFaqSchemaItems = predictiveAnalyticsFaqs.map((f) => ({
  question: f.question,
  answer: f.answer.join(' '),
}));

// `intro` paragraphs come first; optional `lead` introduces the bullet list;
// `outro` follows it. Paragraphs may be rich text (see <Rich />).
// `labelled` items are { label, text } pairs rendered as "Label: text".
const services = [
  {
    title: 'Predictive Model Development',
    intro: [
      'We develop custom predictive models to identify patterns in business data and estimate likely future outcomes. The modelling approach depends on the prediction task, available information and required level of reliability.',
    ],
    lead: 'This service can include:',
    items: [
      'Assessing business objectives and prediction requirements.',
      'Reviewing data sources, record coverage, missing values, duplicates and inconsistent formats.',
      'Preparing historical and structured datasets for modelling.',
      'Selecting suitable statistical or machine learning methods.',
      'Engineering relevant features from business and operational data.',
      'Training and testing predictive models.',
      'Comparing model performance against relevant baseline methods.',
      'Documenting model outputs, assumptions and limitations.',
    ],
  },
  {
    title: 'Sales and Demand Forecasting',
    intro: [
      'Uncertain demand can make purchasing, stock management, budgeting and resource planning difficult. Predictive forecasting uses historical information and relevant business factors to estimate future demand and sales patterns.',
    ],
    lead: 'We can develop forecasting solutions that consider:',
    items: [
      'Historical sales and transaction data.',
      'Seasonal patterns, promotions and changes in demand.',
      'Product, service or location-level trends.',
      'Sales pipeline and revenue information.',
      'Inventory and supply requirements.',
      'Forecast comparisons to support planning decisions.',
    ],
    outro: [
      'We can also use historical backtesting to compare forecasts with actual results across previous periods. This helps assess how a forecasting approach may perform under different business conditions.',
    ],
  },
  {
    title: 'Predictive Customer Analytics',
    intro: [
      'Understanding customer behaviour can help businesses identify potential changes in engagement, purchasing patterns and retention. Predictive customer analytics uses relevant customer data to estimate likely behaviour and highlight patterns worth investigating.',
    ],
    lead: 'Depending on the project, solutions can support:',
    items: [
      'Customer churn and retention prediction.',
      'Customer behaviour analysis.',
      'Customer segmentation using predictive methods.',
      'Customer lifetime value estimation.',
      'Purchase and repeat-purchase predictions.',
      'Customer engagement and conversion analysis.',
    ],
    outro: [
      [
        'Where a business also needs to suggest relevant products or content, predictive customer insights may complement dedicated ',
        {
          text: 'recommendation system development',
          href: `${SITE}/machine-learning-ml/recommendation-systems`,
        },
        '.',
      ],
      'Predictions can help teams prioritise customer relationships and plan more relevant retention activities. They should support informed decisions rather than replace appropriate human judgement.',
    ],
  },
  {
    title: 'Financial and Predictive Risk Analytics',
    intro: [
      'Businesses need to understand potential changes in revenue, costs and financial exposure. Predictive analytics can use historical transactions and relevant financial information to estimate trends and identify patterns associated with defined risks.',
    ],
    lead: 'Solutions may include:',
    items: [
      'Revenue and cash-flow forecasting.',
      'Financial trend analysis.',
      'Risk scoring and probability modelling.',
      'Anomaly detection in financial data.',
      'Scenario analysis for planning.',
      'Forecast comparisons to support financial decisions.',
    ],
    outro: ['The modelling approach depends on the data, intended use and applicable regulatory requirements.'],
  },
  {
    title: 'Predictive Maintenance and Asset Analytics',
    intro: [
      'Unexpected equipment problems can affect production, operating costs and delivery schedules. Predictive maintenance solutions analyse relevant equipment information to identify patterns that may indicate an increased risk of failure.',
    ],
    lead: 'Depending on available data, this may involve:',
    items: [
      'Equipment sensor readings and operational data.',
      'Historical maintenance and repair records.',
      'Failure-pattern analysis.',
      'Anomaly detection.',
      'Equipment performance trends.',
      'Maintenance risk indicators.',
    ],
    outro: [
      'These insights can help maintenance teams investigate potential problems and plan inspections before issues cause greater disruption. Predictions do not guarantee that equipment failure will be prevented.',
    ],
  },
  {
    title: 'Supply Chain and Inventory Analytics',
    intro: [
      'Changes in demand, stock availability and delivery performance can affect the entire supply chain. Predictive analytics can help businesses estimate future requirements and identify patterns that may affect operations.',
    ],
    lead: 'Our solutions can support:',
    items: [
      'Demand and inventory forecasting.',
      'Stock requirement estimation.',
      'Supply and delivery trend analysis.',
      'Supplier and operational risk indicators.',
      'Inventory planning.',
      'Scenario-based supply chain analysis.',
    ],
    outro: [
      'The objective is to give planning teams better information for purchasing, stock allocation and operational decisions.',
    ],
  },
  {
    title: 'Predictive Marketing and Business Analytics',
    intro: [
      'Marketing and commercial teams often work with information from multiple campaigns, customer interactions and sales channels. Predictive marketing analytics can help identify patterns that inform future planning.',
    ],
    lead: 'Depending on the business requirements, this can include:',
    items: [
      'Campaign performance forecasting.',
      'Customer response and conversion prediction.',
      'Sales pipeline analysis.',
      'Marketing trend analysis.',
      'Customer value estimation.',
      'Predictive insights for business planning.',
    ],
    outro: ['Predictions can help teams compare opportunities and allocate resources based on available evidence.'],
  },
  {
    title: 'Predictive Model Validation, Integration and Monitoring',
    intro: [
      'A predictive model needs to be evaluated before its outputs are used in business decisions. It also needs to connect with the systems where those outputs are required and be monitored as incoming data and business conditions change.',
    ],
    lead: 'Our implementation work can include:',
    labelled: [
      { label: 'Holdout testing', text: 'Evaluating model performance on data that was not used during training.' },
      {
        label: 'Backtesting',
        text: 'Comparing historical forecasts with actual outcomes across earlier time periods, using time-based splits to reduce the risk of data leakage.',
      },
      {
        label: 'Performance measurement',
        text: 'Selecting suitable measures such as MAE and RMSE for numerical forecasts or precision, recall and F1 for relevant classification tasks.',
      },
      {
        label: 'Baseline comparison',
        text: 'Checking whether the model improves on a simpler forecasting or prediction method.',
      },
      {
        label: 'System integration',
        text: 'Connecting model outputs to suitable applications, databases, CRM or ERP platforms, APIs and reporting dashboards.',
      },
      {
        label: 'Drift monitoring',
        text: 'Reviewing changes in incoming data and model performance that may make previous predictions less reliable.',
      },
      { label: 'Model review', text: 'Identifying when investigation, adjustment or retraining may be appropriate.' },
    ],
    outro: [
      'The validation method depends on the prediction task. For example, randomly splitting time-series data can produce misleading results, so chronological testing is more suitable for many forecasting problems.',
    ],
  },
];

const reasons = [
  {
    title: 'Business-Focused Development',
    text: [
      'We begin with the decision your business needs to improve. This helps define the prediction target, required data and success measures before development begins.',
    ],
  },
  {
    title: 'Solutions Built Around Your Data',
    text: [
      'We assess available data sources, record quality, missing information and consistency before selecting a modelling approach. This helps identify data preparation work and technical limitations early.',
    ],
  },
  {
    title: 'Practical Model Evaluation',
    text: [
      'A prediction should be tested before it is relied upon. We consider suitable validation methods, performance measures and baseline comparisons so stakeholders can understand how a model performs and where its limitations lie.',
    ],
  },
  {
    title: 'Integration with Business Operations',
    text: [
      'Predictive insights are more useful when teams can access them within their existing workflows. We consider how model outputs can connect with relevant applications, databases, APIs and reporting systems.',
    ],
  },
  {
    title: 'Clear Communication and Ownership',
    text: [
      'You own the software we build for you.',
      'We explain technical decisions in understandable terms and keep project requirements, reviews and progress clear.',
    ],
  },
];

// Each step: paragraphs, an optional `lead` + bullet list, then `outro` paragraphs.
const processSteps = [
  {
    title: '1. Paid Discovery and Business Requirements',
    intro: [
      'We begin with a paid discovery phase to understand your objectives, current challenges, intended predictions and the decisions the solution should support. We review the proposed scope, key requirements, available information and project risks.',
      'The discovery fee is adjusted against the project cost if you proceed with development. Discovery is paid and is not a free consultation.',
    ],
  },
  {
    title: '2. Data Assessment and Feasibility',
    intro: [
      'We review the relevant data sources and assess whether the available information can support the required predictions. This includes examining:',
    ],
    items: [
      'Data volume, history and coverage.',
      'Missing values, duplicates and inconsistent records.',
      'Data formats, update frequency and source reliability.',
      'Relevant variables and potential prediction features.',
      'Access, privacy and integration requirements.',
    ],
    outro: [
      'We identify data preparation needs, limitations and any additional information required before model development.',
    ],
  },
  {
    title: '3. Data Preparation and Model Development',
    intro: [
      'We prepare suitable datasets, select an appropriate modelling approach and develop the initial predictive model. Depending on the task, this may involve regression, classification, time-series forecasting or other suitable statistical and machine learning methods.',
      'We establish an initial baseline so the model can be compared against a simpler approach rather than judged in isolation.',
    ],
  },
  {
    title: '4. Testing and Validation',
    intro: [
      'We evaluate the model using data that was not used during training. For forecasting projects, this can include chronological testing and backtesting across historical periods.',
      [
        'We select performance measures suited to the prediction task, investigate errors and check for issues such as overfitting and data leakage. We refine the model where needed and explain its limitations before deployment. Where further model development is required, this may include relevant ',
        {
          text: 'model training and optimisation',
          href: `${SITE}/machine-learning-ml/model-training-optimization`,
        },
        ' work.',
      ],
    ],
  },
  {
    title: '5. Deployment and Integration',
    intro: [
      'Once the solution meets the agreed requirements, we prepare it for implementation. Depending on the project, this may involve connecting model outputs to applications, APIs, databases, CRM or ERP systems, and reporting dashboards.',
      'We also consider how predictions will be delivered, how often they need to be updated and how the relevant teams will use them.',
    ],
  },
  {
    title: '6. Review and Ongoing Support',
    intro: [
      'After delivery, we can help review model performance and investigate changes in incoming data. Monitoring can identify data drift, declining prediction quality or changes in business patterns that may require adjustment or retraining.',
      'The ongoing monitoring and support arrangements are agreed as part of the project.',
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

function LabelledBullets({ items }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 font-body text-base md:text-lg leading-7 text-slate-600 marker:text-accent">
      {items.map((item) => (
        <li key={item.label}>
          <strong className="font-semibold text-primary">{item.label}:</strong> {item.text}
        </li>
      ))}
    </ul>
  );
}

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

export default function PredictiveAnalyticsPage() {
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
              Predictive Analytics Services for UK Businesses
            </h1>
            <p className="mt-6 font-body text-lg leading-8 text-white/80">
              Make better-informed business decisions with custom predictive analytics services from Clickmasters. We
              help businesses use their existing data to identify patterns, estimate future outcomes and understand
              potential risks.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Whether you need to forecast sales, anticipate customer churn, plan inventory or identify operational
              problems, predictive analytics can help you move beyond historical reports. We develop data-driven
              solutions around your business objectives, available data and existing systems.
            </p>
            <p className="mt-5 font-body text-lg leading-8 text-white/80">
              Our approach focuses on useful predictions, reliable model testing and practical implementation. The aim
              is not simply to produce forecasts but to help your team use them in everyday business decisions.
            </p>
            <p className="mt-8 font-body text-lg leading-8 text-white">
              Discuss your predictive analytics project with Clickmasters.
            </p>
            <p className="mt-3 font-body text-lg leading-8 text-white">
              Contact: sales@clickmasterssoftwaredevelopmentcompany.co.uk
            </p>
            <p className="mt-1 font-body text-lg leading-8 text-white">Phone: +44 7988 576086</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <div className="max-w-5xl">
            <H2>Predictive Analytics Services | About Clickmasters</H2>
            <P>
              Clickmasters is a software development company with 10+ years of experience, 200+ projects delivered, 50+
              clients served and experience across 12+ industries.
            </P>
            <P>
              We help UK businesses develop software and AI solutions around their operational needs. Our work combines
              business understanding, technical development and practical implementation to create systems that support
              real business requirements. Predictive analytics is part of our wider{' '}
              <Link href={`${SITE}/machine-learning-ml`} className={linkClass}>
                machine learning development services
              </Link>
              .
            </P>
            <P>
              For predictive analytics projects, this means understanding what you need to predict, assessing whether
              your data can support it and developing a solution that fits your existing processes.
            </P>
            <P>
              We focus on clear communication, suitable technical approaches and solutions that can be tested,
              integrated and maintained.
            </P>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Our Predictive Analytics Services</H2>
          <P className="max-w-5xl">
            Our predictive analytics solutions help businesses turn historical and current data into estimates of future
            outcomes. Each project is shaped around the business problem, the quality of available data and the
            decisions the model needs to support.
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
                {s.labelled && <LabelledBullets items={s.labelled} />}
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
          <H2>Why Choose Clickmasters for Predictive Analytics?</H2>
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
          <H2>Our Predictive Analytics Development Process</H2>
          <div className="mt-10 relative border-l-2 border-accent/30 ml-3 space-y-8">
            {processSteps.map((step) => (
              <div key={step.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-accent shadow"
                  aria-hidden
                />
                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary">{step.title}</h3>
                <div className="max-w-4xl">
                  {step.intro.map((text, i) => (
                    <p key={i} className="mt-3 font-body text-base md:text-lg leading-7 text-slate-600">
                      <Rich parts={text} />
                    </p>
                  ))}
                  {step.items && <Bullets items={step.items} />}
                  {(step.outro || []).map((text, i) => (
                    <p key={i} className="mt-3 font-body text-base md:text-lg leading-7 text-slate-600">
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project experience */}
      <section className="bg-background py-16 md:py-24">
        <div className={WIDE}>
          <H2>Predictive Analytics Project Experience</H2>
          <div className="mt-10 max-w-5xl rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
            <p className="font-body text-base md:text-lg leading-7 text-slate-600">
              Predictive analytics requires evidence that connects a technical solution to a real business problem. We
              believe project examples should explain the challenge, development work and outcomes accurately.
            </p>
            <p className={cardText}>
              Our wider experience includes software and AI development projects. However, the information currently
              available for this page does not establish a completed predictive analytics project with verified
              forecasting or prediction results. We will not present unrelated AI projects as predictive analytics case
              studies or invent client outcomes.
            </p>
            <p className={cardText}>
              If you have an existing forecasting, predictive modelling or machine learning project, we can discuss its
              objectives, data requirements and implementation needs during the discovery phase.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs — native <details> so every answer is in the server-rendered HTML */}
      <section className="bg-surface py-16 md:py-24">
        <div className={WIDE}>
          <H2>Frequently Asked Questions</H2>
          <div className="mt-10 max-w-5xl space-y-4">
            {predictiveAnalyticsFaqs.map((f, i) => (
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
