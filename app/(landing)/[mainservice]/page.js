// \app\(landing)\[mainservice]\page.js
import { getServiceData, getAllServiceSlugs } from '@/data/main-services';
import { metadataConfig, breadcrumbSchema, faqSchema, serviceSchema, siteConfig } from '@/app/metadata-config';
import ServiceClient from './main-service';
import CmsRoute, { cmsPath, cmsRouteMetadata } from '@/components/cms/CmsRoute';
import { withEditedPageSeo } from '@/lib/erp-edits';
import WebDevelopmentPage, {
   WEB_DEV_META_TITLE,
   WEB_DEV_META_DESCRIPTION,
} from '@/components/landing/main-service/WebDevelopmentPage';
import MobileDevelopmentPage, {
   MOBILE_DEV_META_TITLE,
   MOBILE_DEV_META_DESCRIPTION,
} from '@/components/landing/main-service/MobileDevelopmentPage';
import DesignUiUxPage, {
   DESIGN_UI_UX_META_TITLE,
   DESIGN_UI_UX_META_DESCRIPTION,
} from '@/components/landing/main-service/DesignUiUxPage';
import ArtificialIntelligencePage, {
   AI_META_TITLE,
   AI_META_DESCRIPTION,
} from '@/components/landing/main-service/ArtificialIntelligencePage';
import MachineLearningPage, {
   ML_META_TITLE,
   ML_META_DESCRIPTION,
} from '@/components/landing/main-service/MachineLearningPage';
import NlpComputerVisionPage, {
   NLP_CV_META_TITLE,
   NLP_CV_META_DESCRIPTION,
} from '@/components/landing/main-service/NlpComputerVisionPage';
import DataServicesPage, {
   DATA_SERVICES_META_TITLE,
   DATA_SERVICES_META_DESCRIPTION,
} from '@/components/landing/main-service/DataServicesPage';
import CloudDevopsPage, {
   CLOUD_DEVOPS_META_TITLE,
   CLOUD_DEVOPS_META_DESCRIPTION,
} from '@/components/landing/main-service/CloudDevopsPage';
import CybersecurityPage, {
   CYBERSECURITY_META_TITLE,
   CYBERSECURITY_META_DESCRIPTION,
} from '@/components/landing/main-service/CybersecurityPage';
import TestingQaPage, {
   TESTING_QA_META_TITLE,
   TESTING_QA_META_DESCRIPTION,
} from '@/components/landing/main-service/TestingQaPage';
import BlockchainWeb3Page, {
   BLOCKCHAIN_WEB3_META_TITLE,
   BLOCKCHAIN_WEB3_META_DESCRIPTION,
} from '@/components/landing/main-service/BlockchainWeb3Page';
import SupportOutsourcingPage, {
   SUPPORT_OUTSOURCING_META_TITLE,
   SUPPORT_OUTSOURCING_META_DESCRIPTION,
} from '@/components/landing/main-service/SupportOutsourcingPage';

// /web-development has its own supplied content, metadata and JSON-LD. The slug
// still resolves through main-services so its sub-service pages keep working.
const WEB_DEVELOPMENT_SLUG = 'web-development';
// Same for /mobile-development.
const MOBILE_DEVELOPMENT_SLUG = 'mobile-development';
// Same for /design-ui-ux.
const DESIGN_UI_UX_SLUG = 'design-ui-ux';
// Same for /artificial-intelligence-ai.
const ARTIFICIAL_INTELLIGENCE_SLUG = 'artificial-intelligence-ai';
// Same for /machine-learning-ml.
const MACHINE_LEARNING_SLUG = 'machine-learning-ml';
// Same for /nlp-computer-vision.
const NLP_COMPUTER_VISION_SLUG = 'nlp-computer-vision';
// Same for /data-services.
const DATA_SERVICES_SLUG = 'data-services';
// Same for /cloud-and-devops.
const CLOUD_DEVOPS_SLUG = 'cloud-and-devops';
// Same for /cybersecurity.
const CYBERSECURITY_SLUG = 'cybersecurity';
// Same for /testing-and-qa.
const TESTING_QA_SLUG = 'testing-and-qa';
// Same for /blockchain-and-web3.
const BLOCKCHAIN_WEB3_SLUG = 'blockchain-and-web3';
// Same for /support-and-outsourcing.
const SUPPORT_OUTSOURCING_SLUG = 'support-and-outsourcing';

// Slugs that are not a service category fall back to pages created in the ERP
// (rendered on demand). ERP publishes refresh instantly via /api/erp-revalidate;
// this interval is only a safety net.
export const revalidate = 300;

// Generate static paths for all services at build time
export async function generateStaticParams() {
   const slugs = getAllServiceSlugs();
   return slugs.map((mainservice) => ({ mainservice }));
}

export async function generateMetadata({ params }) {
   const { mainservice } = await params;
   const serviceData = getServiceData(mainservice);

   if (!serviceData) {
      return cmsRouteMetadata(cmsPath([mainservice]));
   }

   if (mainservice === WEB_DEVELOPMENT_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(WEB_DEV_META_TITLE, WEB_DEV_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === MOBILE_DEVELOPMENT_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(MOBILE_DEV_META_TITLE, MOBILE_DEV_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === DESIGN_UI_UX_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(DESIGN_UI_UX_META_TITLE, DESIGN_UI_UX_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === ARTIFICIAL_INTELLIGENCE_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(AI_META_TITLE, AI_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === MACHINE_LEARNING_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(ML_META_TITLE, ML_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === NLP_COMPUTER_VISION_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(NLP_CV_META_TITLE, NLP_CV_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === DATA_SERVICES_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(DATA_SERVICES_META_TITLE, DATA_SERVICES_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === CLOUD_DEVOPS_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(CLOUD_DEVOPS_META_TITLE, CLOUD_DEVOPS_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === CYBERSECURITY_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(CYBERSECURITY_META_TITLE, CYBERSECURITY_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === TESTING_QA_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(TESTING_QA_META_TITLE, TESTING_QA_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === BLOCKCHAIN_WEB3_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(BLOCKCHAIN_WEB3_META_TITLE, BLOCKCHAIN_WEB3_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   if (mainservice === SUPPORT_OUTSOURCING_SLUG) {
      return withEditedPageSeo(
         `/${mainservice}`,
         metadataConfig.serviceDetail(SUPPORT_OUTSOURCING_META_TITLE, SUPPORT_OUTSOURCING_META_DESCRIPTION, mainservice, {
            exactTitle: true,
         })
      );
   }

   const metadata = metadataConfig.serviceDetail(
      serviceData.metaTitle || serviceData.title,
      serviceData.metaDescription || serviceData.description,
      mainservice,
      { exactTitle: Boolean(serviceData.metaTitleExact) }
   );

   if (serviceData.noMetaKeywords) {
      // null: no keywords tag at all, instead of inheriting the site-wide ones.
      metadata.keywords = null;
   } else if (serviceData.metaKeywords) {
      metadata.keywords = serviceData.metaKeywords;
   }

   return withEditedPageSeo(`/${mainservice}`, metadata);
}

export default async function ServicePage({ params }) {
   const { mainservice } = await params;

   // Main category pages use enriched data from main-services + service-section-data.
   // (All category slugs resolve via getServiceData — see getAllServiceSlugs().

   const mainData = getServiceData(mainservice);

   if (!mainData) {
      // Not a service category: a page created in the ERP, or the normal 404.
      return <CmsRoute path={cmsPath([mainservice])} />;
   }

   if (mainservice === WEB_DEVELOPMENT_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <WebDevelopmentPage />;
   }

   if (mainservice === MOBILE_DEVELOPMENT_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <MobileDevelopmentPage />;
   }

   if (mainservice === DESIGN_UI_UX_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <DesignUiUxPage />;
   }

   if (mainservice === ARTIFICIAL_INTELLIGENCE_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <ArtificialIntelligencePage />;
   }

   if (mainservice === MACHINE_LEARNING_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <MachineLearningPage />;
   }

   if (mainservice === NLP_COMPUTER_VISION_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <NlpComputerVisionPage />;
   }

   if (mainservice === DATA_SERVICES_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <DataServicesPage />;
   }

   if (mainservice === CLOUD_DEVOPS_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <CloudDevopsPage />;
   }

   if (mainservice === CYBERSECURITY_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <CybersecurityPage />;
   }

   if (mainservice === TESTING_QA_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <TestingQaPage />;
   }

   if (mainservice === BLOCKCHAIN_WEB3_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <BlockchainWeb3Page />;
   }

   if (mainservice === SUPPORT_OUTSOURCING_SLUG) {
      // Renders only its own supplied schema (WebPage, Service, BreadcrumbList, FAQPage).
      return <SupportOutsourcingPage />;
   }

   const pageUrl = `${siteConfig.url}/${mainservice}`;
   const faqs = (mainData.faqs || []).map((f) => ({
      question: f.question,
      answer: f.answer,
   }));
   const serviceJsonLd = serviceSchema(
      mainData.metaTitle || mainData.title,
      mainData.metaDescription || mainData.description,
      pageUrl,
      'United Kingdom'
   );
   const faqJsonLd = faqSchema(faqs, `${pageUrl}/`);

   return (
      <>
         <script
            id={`service-schema-${mainservice}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
         />
         {faqJsonLd && (
            <script
               id={`faq-schema-${mainservice}`}
               type="application/ld+json"
               dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
         )}
         <script
            id={`breadcrumb-${mainservice}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
               __html: JSON.stringify(
                  breadcrumbSchema([
                     { name: 'Home', url: '/' },
                     { name: mainData.title, url: `/${mainservice}` },
                  ])
               ),
            }}
         />

         <ServiceClient serviceData={mainData} />
      </>
   );
}