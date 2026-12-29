
import dynamic from 'next/dynamic';
import { redirect } from 'next/navigation';
import Script from 'next/script';
import {
  breadcrumbSchema,
  clampDescription,
  faqSchema,
  homepageFaqSchema,
  serviceSchema,
  siteConfig,
  withBrandSuffix,
} from '@/app/metadata-config';
import { getSectionId } from '@/lib/subservice-utils';
import {
  getAllServicePages,
  getServicePage,
  getServiceTechnologies,
  slugify,
} from '@/data/sub-services';
import { ServiceHero } from '@/components/landing/sub-services/service-hero';
import DynamicSections from '@/components/landing/sub-services/DynamicSections';
import { ServicesSection } from '@/components/landing/sub-services/ServicesSection';
import { EngineeringBaseline } from '@/components/landing/sub-services/EngineeringBaseline';
import { WhyChooseUs } from '@/components/landing/sub-services/WhyChooseUs';
import ServiceHubLinks from '@/components/landing/ServiceHubLinks';
import { ClientScrollWheel } from './ClientScrollWheel';
import CmsRoute, { cmsPath, cmsRouteMetadata } from '@/components/cms/CmsRoute';
import { withEditedPageSeo } from '@/lib/erp-edits';
import { getHubChild } from '@/data/service-hubs';
import { serviceCardLinks } from '@/data/service-card-links';
import WebApplicationDevelopmentPage, {
  WEB_APP_DEV_SLUG,
  WEB_APP_DEV_META_TITLE,
  WEB_APP_DEV_META_DESCRIPTION,
  webAppDevFaqSchemaItems,
} from '@/components/landing/sub-services/WebApplicationDevelopmentPage';
import WebsiteDevelopmentPage, {
  WEBSITE_DEV_SLUG,
  WEBSITE_DEV_META_TITLE,
  WEBSITE_DEV_META_DESCRIPTION,
  websiteDevFaqSchemaItems,
} from '@/components/landing/sub-services/WebsiteDevelopmentPage';
import ProgressiveWebAppDevelopmentPage, {
  PWA_DEV_SLUG,
  PWA_DEV_META_TITLE,
  PWA_DEV_META_DESCRIPTION,
  pwaDevFaqSchemaItems,
} from '@/components/landing/sub-services/ProgressiveWebAppDevelopmentPage';
import HeadlessCmsDevelopmentPage, {
  HEADLESS_CMS_DEV_SLUG,
  HEADLESS_CMS_DEV_META_TITLE,
  HEADLESS_CMS_DEV_META_DESCRIPTION,
  headlessCmsDevFaqSchemaItems,
} from '@/components/landing/sub-services/HeadlessCmsDevelopmentPage';
import JamstackDevelopmentPage, {
  JAMSTACK_DEV_SLUG,
  JAMSTACK_DEV_META_TITLE,
  JAMSTACK_DEV_META_DESCRIPTION,
  jamstackDevFaqSchemaItems,
} from '@/components/landing/sub-services/JamstackDevelopmentPage';
import EcommerceDevelopmentPage, {
  ECOMMERCE_DEV_SLUG,
  ECOMMERCE_DEV_META_TITLE,
  ECOMMERCE_DEV_META_DESCRIPTION,
  ecommerceDevFaqSchemaItems,
} from '@/components/landing/sub-services/EcommerceDevelopmentPage';
import HeadlessEcommerceDevelopmentPage, {
  HEADLESS_ECOMMERCE_DEV_SLUG,
  HEADLESS_ECOMMERCE_DEV_META_TITLE,
  HEADLESS_ECOMMERCE_DEV_META_DESCRIPTION,
  headlessEcommerceDevFaqSchemaItems,
} from '@/components/landing/sub-services/HeadlessEcommerceDevelopmentPage';
import ShopifyDevelopmentPage, {
  SHOPIFY_DEV_SLUG,
  SHOPIFY_DEV_META_TITLE,
  SHOPIFY_DEV_META_DESCRIPTION,
  shopifyDevFaqSchemaItems,
} from '@/components/landing/sub-services/ShopifyDevelopmentPage';
import WooCommerceDevelopmentPage, {
  WOOCOMMERCE_DEV_SLUG,
  WOOCOMMERCE_DEV_META_TITLE,
  WOOCOMMERCE_DEV_META_DESCRIPTION,
  wooCommerceDevFaqSchemaItems,
} from '@/components/landing/sub-services/WooCommerceDevelopmentPage';
import SoftwareUiUxDesignPage, {
  SOFTWARE_UI_UX_DESIGN_SLUG,
  SOFTWARE_UI_UX_DESIGN_META_TITLE,
  SOFTWARE_UI_UX_DESIGN_META_DESCRIPTION,
  softwareUiUxDesignFaqSchemaItems,
} from '@/components/landing/sub-services/SoftwareUiUxDesignPage';
import ProductDesignPage, {
  PRODUCT_DESIGN_SLUG,
  PRODUCT_DESIGN_META_TITLE,
  PRODUCT_DESIGN_META_DESCRIPTION,
  productDesignFaqSchemaItems,
} from '@/components/landing/sub-services/ProductDesignPage';
import WebDesignPage, {
  WEB_DESIGN_SLUG,
  WEB_DESIGN_META_TITLE,
  WEB_DESIGN_META_DESCRIPTION,
  webDesignFaqSchemaItems,
} from '@/components/landing/sub-services/WebDesignPage';
import MobileAppDesignPage, {
  MOBILE_APP_DESIGN_SLUG,
  MOBILE_APP_DESIGN_META_TITLE,
  MOBILE_APP_DESIGN_META_DESCRIPTION,
  mobileAppDesignFaqSchemaItems,
} from '@/components/landing/sub-services/MobileAppDesignPage';
import UxResearchPage, {
  UX_RESEARCH_SLUG,
  UX_RESEARCH_META_TITLE,
  UX_RESEARCH_META_DESCRIPTION,
  uxResearchFaqSchemaItems,
} from '@/components/landing/sub-services/UxResearchPage';
import WireframingPrototypingPage, {
  WIREFRAMING_PROTOTYPING_SLUG,
  WIREFRAMING_PROTOTYPING_META_TITLE,
  WIREFRAMING_PROTOTYPING_META_DESCRIPTION,
  wireframingPrototypingFaqSchemaItems,
} from '@/components/landing/sub-services/WireframingPrototypingPage';
import DesignSystemsPage, {
  DESIGN_SYSTEMS_SLUG,
  DESIGN_SYSTEMS_META_TITLE,
  DESIGN_SYSTEMS_META_DESCRIPTION,
  designSystemsFaqSchemaItems,
} from '@/components/landing/sub-services/DesignSystemsPage';
import GenerativeAiSolutionsPage, {
  GENERATIVE_AI_SOLUTIONS_SLUG,
  GENERATIVE_AI_SOLUTIONS_META_TITLE,
  GENERATIVE_AI_SOLUTIONS_META_DESCRIPTION,
  generativeAiSolutionsFaqSchemaItems,
} from '@/components/landing/sub-services/GenerativeAiSolutionsPage';
import AiPromptEngineersPage, {
  AI_PROMPT_ENGINEERS_SLUG,
  AI_PROMPT_ENGINEERS_META_TITLE,
  AI_PROMPT_ENGINEERS_META_DESCRIPTION,
  aiPromptEngineersFaqSchemaItems,
} from '@/components/landing/sub-services/AiPromptEngineersPage';
import AiChatbotDevelopmentPage, {
  AI_CHATBOT_DEVELOPMENT_SLUG,
  AI_CHATBOT_DEVELOPMENT_META_TITLE,
  AI_CHATBOT_DEVELOPMENT_META_DESCRIPTION,
  aiChatbotDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/AiChatbotDevelopmentPage';
import AiAgentsDevelopmentPage, {
  AI_AGENTS_DEVELOPMENT_SLUG,
  AI_AGENTS_DEVELOPMENT_META_TITLE,
  AI_AGENTS_DEVELOPMENT_META_DESCRIPTION,
  aiAgentsDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/AiAgentsDevelopmentPage';
import AiAutomationSystemsPage, {
  AI_AUTOMATION_SYSTEMS_SLUG,
  AI_AUTOMATION_SYSTEMS_META_TITLE,
  AI_AUTOMATION_SYSTEMS_META_DESCRIPTION,
  aiAutomationSystemsFaqSchemaItems,
} from '@/components/landing/sub-services/AiAutomationSystemsPage';
import AiIntegrationServicesPage, {
  AI_INTEGRATION_SERVICES_SLUG,
  AI_INTEGRATION_SERVICES_META_TITLE,
  AI_INTEGRATION_SERVICES_META_DESCRIPTION,
  aiIntegrationServicesFaqSchemaItems,
} from '@/components/landing/sub-services/AiIntegrationServicesPage';
import AiModelDevelopmentPage, {
  AI_MODEL_DEVELOPMENT_SLUG,
  AI_MODEL_DEVELOPMENT_META_TITLE,
  AI_MODEL_DEVELOPMENT_META_DESCRIPTION,
  aiModelDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/AiModelDevelopmentPage';
import LlmApplicationsDevelopmentPage, {
  LLM_APPLICATIONS_DEVELOPMENT_SLUG,
  LLM_APPLICATIONS_DEVELOPMENT_META_TITLE,
  LLM_APPLICATIONS_DEVELOPMENT_META_DESCRIPTION,
  llmApplicationsDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/LlmApplicationsDevelopmentPage';
import ImageProcessingPage, {
  IMAGE_PROCESSING_SLUG,
  IMAGE_PROCESSING_META_TITLE,
  IMAGE_PROCESSING_META_DESCRIPTION,
  imageProcessingFaqSchemaItems,
} from '@/components/landing/sub-services/ImageProcessingPage';
import VideoAnalyticsPage, {
  VIDEO_ANALYTICS_SLUG,
  VIDEO_ANALYTICS_META_TITLE,
  VIDEO_ANALYTICS_META_DESCRIPTION,
  videoAnalyticsFaqSchemaItems,
} from '@/components/landing/sub-services/VideoAnalyticsPage';
import PredictiveAnalyticsPage, {
  PREDICTIVE_ANALYTICS_SLUG,
  PREDICTIVE_ANALYTICS_META_TITLE,
  PREDICTIVE_ANALYTICS_META_DESCRIPTION,
  predictiveAnalyticsFaqSchemaItems,
} from '@/components/landing/sub-services/PredictiveAnalyticsPage';
import RecommendationSystemsPage, {
  RECOMMENDATION_SYSTEMS_SLUG,
  RECOMMENDATION_SYSTEMS_META_TITLE,
  RECOMMENDATION_SYSTEMS_META_DESCRIPTION,
  recommendationSystemsFaqSchemaItems,
} from '@/components/landing/sub-services/RecommendationSystemsPage';
import ModelTrainingOptimizationPage, {
  MODEL_TRAINING_OPTIMIZATION_SLUG,
  MODEL_TRAINING_OPTIMIZATION_META_TITLE,
  MODEL_TRAINING_OPTIMIZATION_META_DESCRIPTION,
  modelTrainingOptimizationFaqSchemaItems,
} from '@/components/landing/sub-services/ModelTrainingOptimizationPage';
import NlpPage, {
  NLP_SLUG,
  NLP_META_TITLE,
  NLP_META_DESCRIPTION,
  nlpFaqSchemaItems,
} from '@/components/landing/sub-services/NlpPage';
import SpeechRecognitionPage, {
  SPEECH_RECOGNITION_SLUG,
  SPEECH_RECOGNITION_META_TITLE,
  SPEECH_RECOGNITION_META_DESCRIPTION,
  speechRecognitionFaqSchemaItems,
} from '@/components/landing/sub-services/SpeechRecognitionPage';
import ComputerVisionPage, {
  COMPUTER_VISION_SLUG,
  COMPUTER_VISION_META_TITLE,
  COMPUTER_VISION_META_DESCRIPTION,
  computerVisionFaqSchemaItems,
} from '@/components/landing/sub-services/ComputerVisionPage';
import DataScienceAnalyticsPage, {
  DATA_SCIENCE_ANALYTICS_SLUG,
  DATA_SCIENCE_ANALYTICS_META_TITLE,
  DATA_SCIENCE_ANALYTICS_META_DESCRIPTION,
  dataScienceAnalyticsFaqSchemaItems,
} from '@/components/landing/sub-services/DataScienceAnalyticsPage';
import BusinessIntelligencePage, {
  BUSINESS_INTELLIGENCE_SLUG,
  BUSINESS_INTELLIGENCE_META_TITLE,
  BUSINESS_INTELLIGENCE_META_DESCRIPTION,
  businessIntelligenceFaqSchemaItems,
} from '@/components/landing/sub-services/BusinessIntelligencePage';
import DataEngineeringPage, {
  DATA_ENGINEERING_SLUG,
  DATA_ENGINEERING_META_TITLE,
  DATA_ENGINEERING_META_DESCRIPTION,
  dataEngineeringFaqSchemaItems,
} from '@/components/landing/sub-services/DataEngineeringPage';
import DataWarehousingPage, {
  DATA_WAREHOUSING_SLUG,
  DATA_WAREHOUSING_META_TITLE,
  DATA_WAREHOUSING_META_DESCRIPTION,
  dataWarehousingFaqSchemaItems,
} from '@/components/landing/sub-services/DataWarehousingPage';
import DevOpsServicesPage, {
  DEVOPS_SERVICES_SLUG,
  DEVOPS_SERVICES_META_TITLE,
  DEVOPS_SERVICES_META_DESCRIPTION,
  devOpsServicesFaqSchemaItems,
} from '@/components/landing/sub-services/DevOpsServicesPage';
import CicdPipelineSetupPage, {
  CICD_PIPELINE_SETUP_SLUG,
  CICD_PIPELINE_SETUP_META_TITLE,
  CICD_PIPELINE_SETUP_META_DESCRIPTION,
  cicdPipelineSetupFaqSchemaItems,
} from '@/components/landing/sub-services/CicdPipelineSetupPage';
import ContainerizationPage, {
  CONTAINERIZATION_SLUG,
  CONTAINERIZATION_META_TITLE,
  CONTAINERIZATION_META_DESCRIPTION,
  containerizationFaqSchemaItems,
} from '@/components/landing/sub-services/ContainerizationPage';
import InfrastructureAsCodePage, {
  INFRASTRUCTURE_AS_CODE_SLUG,
  INFRASTRUCTURE_AS_CODE_META_TITLE,
  INFRASTRUCTURE_AS_CODE_META_DESCRIPTION,
  infrastructureAsCodeFaqSchemaItems,
} from '@/components/landing/sub-services/InfrastructureAsCodePage';
import ManagedCybersecurityServicesPage, {
  MANAGED_CYBERSECURITY_SLUG,
  MANAGED_CYBERSECURITY_META_TITLE,
  MANAGED_CYBERSECURITY_META_DESCRIPTION,
  managedCybersecurityFaqSchemaItems,
} from '@/components/landing/sub-services/ManagedCybersecurityServicesPage';
import SecurityAuditsPage, {
  SECURITY_AUDITS_SLUG,
  SECURITY_AUDITS_META_TITLE,
  SECURITY_AUDITS_META_DESCRIPTION,
  securityAuditsFaqSchemaItems,
} from '@/components/landing/sub-services/SecurityAuditsPage';
import PenetrationTestingPage, {
  PENETRATION_TESTING_SLUG,
  PENETRATION_TESTING_META_TITLE,
  PENETRATION_TESTING_META_DESCRIPTION,
  penetrationTestingFaqSchemaItems,
} from '@/components/landing/sub-services/PenetrationTestingPage';
import CybersecurityCompliancePage, {
  CYBERSECURITY_COMPLIANCE_SLUG,
  CYBERSECURITY_COMPLIANCE_META_TITLE,
  CYBERSECURITY_COMPLIANCE_META_DESCRIPTION,
  cybersecurityComplianceFaqSchemaItems,
} from '@/components/landing/sub-services/CybersecurityCompliancePage';
import QaSoftwareTestingPage, {
  QA_SOFTWARE_TESTING_SLUG,
  QA_SOFTWARE_TESTING_META_TITLE,
  QA_SOFTWARE_TESTING_META_DESCRIPTION,
  qaSoftwareTestingFaqSchemaItems,
} from '@/components/landing/sub-services/QaSoftwareTestingPage';
import AutomatedTestingPage, {
  AUTOMATED_TESTING_SLUG,
  AUTOMATED_TESTING_META_TITLE,
  AUTOMATED_TESTING_META_DESCRIPTION,
  automatedTestingFaqSchemaItems,
} from '@/components/landing/sub-services/AutomatedTestingPage';
import PerformanceTestingPage, {
  PERFORMANCE_TESTING_SLUG,
  PERFORMANCE_TESTING_META_TITLE,
  PERFORMANCE_TESTING_META_DESCRIPTION,
  performanceTestingFaqSchemaItems,
} from '@/components/landing/sub-services/PerformanceTestingPage';
import BugFixingPage, {
  BUG_FIXING_SLUG,
  BUG_FIXING_META_TITLE,
  BUG_FIXING_META_DESCRIPTION,
  bugFixingFaqSchemaItems,
} from '@/components/landing/sub-services/BugFixingPage';
import BlockchainDevelopmentPage, {
  BLOCKCHAIN_DEVELOPMENT_SLUG,
  BLOCKCHAIN_DEVELOPMENT_META_TITLE,
  BLOCKCHAIN_DEVELOPMENT_META_DESCRIPTION,
  blockchainDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/BlockchainDevelopmentPage';
import SmartContractDevelopmentPage, {
  SMART_CONTRACT_DEVELOPMENT_SLUG,
  SMART_CONTRACT_DEVELOPMENT_META_TITLE,
  SMART_CONTRACT_DEVELOPMENT_META_DESCRIPTION,
  smartContractDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/SmartContractDevelopmentPage';
import DappDevelopmentPage, {
  DAPP_DEVELOPMENT_SLUG,
  DAPP_DEVELOPMENT_META_TITLE,
  DAPP_DEVELOPMENT_META_DESCRIPTION,
  dappDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/DappDevelopmentPage';
import CryptoWalletDevelopmentPage, {
  CRYPTO_WALLET_DEVELOPMENT_SLUG,
  CRYPTO_WALLET_DEVELOPMENT_META_TITLE,
  CRYPTO_WALLET_DEVELOPMENT_META_DESCRIPTION,
  cryptoWalletDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/CryptoWalletDevelopmentPage';
import NftMarketplaceDevelopmentPage, {
  NFT_MARKETPLACE_DEVELOPMENT_SLUG,
  NFT_MARKETPLACE_DEVELOPMENT_META_TITLE,
  NFT_MARKETPLACE_DEVELOPMENT_META_DESCRIPTION,
  nftMarketplaceDevelopmentFaqSchemaItems,
} from '@/components/landing/sub-services/NftMarketplaceDevelopmentPage';
import MaintenanceSupportPage, {
  MAINTENANCE_SUPPORT_SLUG,
  MAINTENANCE_SUPPORT_META_TITLE,
  MAINTENANCE_SUPPORT_META_DESCRIPTION,
  maintenanceSupportFaqSchemaItems,
} from '@/components/landing/sub-services/MaintenanceSupportPage';
import TechnicalSupportPage, {
  TECHNICAL_SUPPORT_SLUG,
  TECHNICAL_SUPPORT_META_TITLE,
  TECHNICAL_SUPPORT_META_DESCRIPTION,
  technicalSupportFaqSchemaItems,
} from '@/components/landing/sub-services/TechnicalSupportPage';

const BLOCKCHAIN_CATEGORY_SLUG = 'blockchain-and-web3';

// Sub-services with dedicated, supplied content: SEO title and meta are used
// verbatim and the FAQPage schema mirrors the page's visible FAQs.
const DEDICATED_PAGES = {
  [WEB_APP_DEV_SLUG]: {
    title: WEB_APP_DEV_META_TITLE,
    description: WEB_APP_DEV_META_DESCRIPTION,
    faqs: webAppDevFaqSchemaItems,
    Component: WebApplicationDevelopmentPage,
  },
  [WEBSITE_DEV_SLUG]: {
    title: WEBSITE_DEV_META_TITLE,
    description: WEBSITE_DEV_META_DESCRIPTION,
    faqs: websiteDevFaqSchemaItems,
    Component: WebsiteDevelopmentPage,
  },
  [PWA_DEV_SLUG]: {
    title: PWA_DEV_META_TITLE,
    description: PWA_DEV_META_DESCRIPTION,
    faqs: pwaDevFaqSchemaItems,
    Component: ProgressiveWebAppDevelopmentPage,
  },
  [HEADLESS_CMS_DEV_SLUG]: {
    title: HEADLESS_CMS_DEV_META_TITLE,
    description: HEADLESS_CMS_DEV_META_DESCRIPTION,
    faqs: headlessCmsDevFaqSchemaItems,
    Component: HeadlessCmsDevelopmentPage,
  },
  [JAMSTACK_DEV_SLUG]: {
    title: JAMSTACK_DEV_META_TITLE,
    description: JAMSTACK_DEV_META_DESCRIPTION,
    faqs: jamstackDevFaqSchemaItems,
    Component: JamstackDevelopmentPage,
  },
  [ECOMMERCE_DEV_SLUG]: {
    title: ECOMMERCE_DEV_META_TITLE,
    description: ECOMMERCE_DEV_META_DESCRIPTION,
    faqs: ecommerceDevFaqSchemaItems,
    Component: EcommerceDevelopmentPage,
  },
  [HEADLESS_ECOMMERCE_DEV_SLUG]: {
    title: HEADLESS_ECOMMERCE_DEV_META_TITLE,
    description: HEADLESS_ECOMMERCE_DEV_META_DESCRIPTION,
    faqs: headlessEcommerceDevFaqSchemaItems,
    Component: HeadlessEcommerceDevelopmentPage,
  },
  [SHOPIFY_DEV_SLUG]: {
    title: SHOPIFY_DEV_META_TITLE,
    description: SHOPIFY_DEV_META_DESCRIPTION,
    faqs: shopifyDevFaqSchemaItems,
    Component: ShopifyDevelopmentPage,
  },
  [WOOCOMMERCE_DEV_SLUG]: {
    title: WOOCOMMERCE_DEV_META_TITLE,
    description: WOOCOMMERCE_DEV_META_DESCRIPTION,
    faqs: wooCommerceDevFaqSchemaItems,
    Component: WooCommerceDevelopmentPage,
  },
  [SOFTWARE_UI_UX_DESIGN_SLUG]: {
    title: SOFTWARE_UI_UX_DESIGN_META_TITLE,
    description: SOFTWARE_UI_UX_DESIGN_META_DESCRIPTION,
    faqs: softwareUiUxDesignFaqSchemaItems,
    Component: SoftwareUiUxDesignPage,
  },
  [PRODUCT_DESIGN_SLUG]: {
    title: PRODUCT_DESIGN_META_TITLE,
    description: PRODUCT_DESIGN_META_DESCRIPTION,
    faqs: productDesignFaqSchemaItems,
    Component: ProductDesignPage,
  },
  [WEB_DESIGN_SLUG]: {
    title: WEB_DESIGN_META_TITLE,
    description: WEB_DESIGN_META_DESCRIPTION,
    faqs: webDesignFaqSchemaItems,
    Component: WebDesignPage,
  },
  [MOBILE_APP_DESIGN_SLUG]: {
    title: MOBILE_APP_DESIGN_META_TITLE,
    description: MOBILE_APP_DESIGN_META_DESCRIPTION,
    faqs: mobileAppDesignFaqSchemaItems,
    Component: MobileAppDesignPage,
  },
  [UX_RESEARCH_SLUG]: {
    title: UX_RESEARCH_META_TITLE,
    description: UX_RESEARCH_META_DESCRIPTION,
    faqs: uxResearchFaqSchemaItems,
    Component: UxResearchPage,
  },
  [WIREFRAMING_PROTOTYPING_SLUG]: {
    title: WIREFRAMING_PROTOTYPING_META_TITLE,
    description: WIREFRAMING_PROTOTYPING_META_DESCRIPTION,
    faqs: wireframingPrototypingFaqSchemaItems,
    Component: WireframingPrototypingPage,
  },
  [DESIGN_SYSTEMS_SLUG]: {
    title: DESIGN_SYSTEMS_META_TITLE,
    description: DESIGN_SYSTEMS_META_DESCRIPTION,
    faqs: designSystemsFaqSchemaItems,
    Component: DesignSystemsPage,
  },
  [GENERATIVE_AI_SOLUTIONS_SLUG]: {
    title: GENERATIVE_AI_SOLUTIONS_META_TITLE,
    description: GENERATIVE_AI_SOLUTIONS_META_DESCRIPTION,
    faqs: generativeAiSolutionsFaqSchemaItems,
    Component: GenerativeAiSolutionsPage,
  },
  [AI_PROMPT_ENGINEERS_SLUG]: {
    title: AI_PROMPT_ENGINEERS_META_TITLE,
    description: AI_PROMPT_ENGINEERS_META_DESCRIPTION,
    faqs: aiPromptEngineersFaqSchemaItems,
    Component: AiPromptEngineersPage,
  },
  [AI_CHATBOT_DEVELOPMENT_SLUG]: {
    title: AI_CHATBOT_DEVELOPMENT_META_TITLE,
    description: AI_CHATBOT_DEVELOPMENT_META_DESCRIPTION,
    faqs: aiChatbotDevelopmentFaqSchemaItems,
    Component: AiChatbotDevelopmentPage,
  },
  [AI_AGENTS_DEVELOPMENT_SLUG]: {
    title: AI_AGENTS_DEVELOPMENT_META_TITLE,
    description: AI_AGENTS_DEVELOPMENT_META_DESCRIPTION,
    faqs: aiAgentsDevelopmentFaqSchemaItems,
    Component: AiAgentsDevelopmentPage,
  },
  [AI_AUTOMATION_SYSTEMS_SLUG]: {
    title: AI_AUTOMATION_SYSTEMS_META_TITLE,
    description: AI_AUTOMATION_SYSTEMS_META_DESCRIPTION,
    faqs: aiAutomationSystemsFaqSchemaItems,
    Component: AiAutomationSystemsPage,
  },
  [AI_INTEGRATION_SERVICES_SLUG]: {
    title: AI_INTEGRATION_SERVICES_META_TITLE,
    description: AI_INTEGRATION_SERVICES_META_DESCRIPTION,
    faqs: aiIntegrationServicesFaqSchemaItems,
    Component: AiIntegrationServicesPage,
  },
  [AI_MODEL_DEVELOPMENT_SLUG]: {
    title: AI_MODEL_DEVELOPMENT_META_TITLE,
    description: AI_MODEL_DEVELOPMENT_META_DESCRIPTION,
    faqs: aiModelDevelopmentFaqSchemaItems,
    Component: AiModelDevelopmentPage,
  },
  [LLM_APPLICATIONS_DEVELOPMENT_SLUG]: {
    title: LLM_APPLICATIONS_DEVELOPMENT_META_TITLE,
    description: LLM_APPLICATIONS_DEVELOPMENT_META_DESCRIPTION,
    faqs: llmApplicationsDevelopmentFaqSchemaItems,
    Component: LlmApplicationsDevelopmentPage,
  },
  [IMAGE_PROCESSING_SLUG]: {
    title: IMAGE_PROCESSING_META_TITLE,
    description: IMAGE_PROCESSING_META_DESCRIPTION,
    faqs: imageProcessingFaqSchemaItems,
    Component: ImageProcessingPage,
  },
  [VIDEO_ANALYTICS_SLUG]: {
    title: VIDEO_ANALYTICS_META_TITLE,
    description: VIDEO_ANALYTICS_META_DESCRIPTION,
    faqs: videoAnalyticsFaqSchemaItems,
    Component: VideoAnalyticsPage,
  },
  [PREDICTIVE_ANALYTICS_SLUG]: {
    title: PREDICTIVE_ANALYTICS_META_TITLE,
    description: PREDICTIVE_ANALYTICS_META_DESCRIPTION,
    faqs: predictiveAnalyticsFaqSchemaItems,
    Component: PredictiveAnalyticsPage,
  },
  [RECOMMENDATION_SYSTEMS_SLUG]: {
    title: RECOMMENDATION_SYSTEMS_META_TITLE,
    description: RECOMMENDATION_SYSTEMS_META_DESCRIPTION,
    faqs: recommendationSystemsFaqSchemaItems,
    Component: RecommendationSystemsPage,
  },
  [MODEL_TRAINING_OPTIMIZATION_SLUG]: {
    title: MODEL_TRAINING_OPTIMIZATION_META_TITLE,
    description: MODEL_TRAINING_OPTIMIZATION_META_DESCRIPTION,
    faqs: modelTrainingOptimizationFaqSchemaItems,
    Component: ModelTrainingOptimizationPage,
  },
  [NLP_SLUG]: {
    title: NLP_META_TITLE,
    description: NLP_META_DESCRIPTION,
    faqs: nlpFaqSchemaItems,
    Component: NlpPage,
  },
  [SPEECH_RECOGNITION_SLUG]: {
    title: SPEECH_RECOGNITION_META_TITLE,
    description: SPEECH_RECOGNITION_META_DESCRIPTION,
    faqs: speechRecognitionFaqSchemaItems,
    Component: SpeechRecognitionPage,
  },
  [COMPUTER_VISION_SLUG]: {
    title: COMPUTER_VISION_META_TITLE,
    description: COMPUTER_VISION_META_DESCRIPTION,
    faqs: computerVisionFaqSchemaItems,
    Component: ComputerVisionPage,
  },
  [DATA_SCIENCE_ANALYTICS_SLUG]: {
    title: DATA_SCIENCE_ANALYTICS_META_TITLE,
    description: DATA_SCIENCE_ANALYTICS_META_DESCRIPTION,
    faqs: dataScienceAnalyticsFaqSchemaItems,
    Component: DataScienceAnalyticsPage,
  },
  [BUSINESS_INTELLIGENCE_SLUG]: {
    title: BUSINESS_INTELLIGENCE_META_TITLE,
    description: BUSINESS_INTELLIGENCE_META_DESCRIPTION,
    faqs: businessIntelligenceFaqSchemaItems,
    Component: BusinessIntelligencePage,
  },
  [DATA_ENGINEERING_SLUG]: {
    title: DATA_ENGINEERING_META_TITLE,
    description: DATA_ENGINEERING_META_DESCRIPTION,
    faqs: dataEngineeringFaqSchemaItems,
    Component: DataEngineeringPage,
  },
  [DATA_WAREHOUSING_SLUG]: {
    title: DATA_WAREHOUSING_META_TITLE,
    description: DATA_WAREHOUSING_META_DESCRIPTION,
    faqs: dataWarehousingFaqSchemaItems,
    Component: DataWarehousingPage,
  },
  [DEVOPS_SERVICES_SLUG]: {
    title: DEVOPS_SERVICES_META_TITLE,
    description: DEVOPS_SERVICES_META_DESCRIPTION,
    faqs: devOpsServicesFaqSchemaItems,
    Component: DevOpsServicesPage,
  },
  [CICD_PIPELINE_SETUP_SLUG]: {
    title: CICD_PIPELINE_SETUP_META_TITLE,
    description: CICD_PIPELINE_SETUP_META_DESCRIPTION,
    faqs: cicdPipelineSetupFaqSchemaItems,
    Component: CicdPipelineSetupPage,
  },
  [CONTAINERIZATION_SLUG]: {
    title: CONTAINERIZATION_META_TITLE,
    description: CONTAINERIZATION_META_DESCRIPTION,
    faqs: containerizationFaqSchemaItems,
    Component: ContainerizationPage,
  },
  [INFRASTRUCTURE_AS_CODE_SLUG]: {
    title: INFRASTRUCTURE_AS_CODE_META_TITLE,
    description: INFRASTRUCTURE_AS_CODE_META_DESCRIPTION,
    faqs: infrastructureAsCodeFaqSchemaItems,
    Component: InfrastructureAsCodePage,
  },
  [MANAGED_CYBERSECURITY_SLUG]: {
    title: MANAGED_CYBERSECURITY_META_TITLE,
    description: MANAGED_CYBERSECURITY_META_DESCRIPTION,
    faqs: managedCybersecurityFaqSchemaItems,
    Component: ManagedCybersecurityServicesPage,
  },
  [SECURITY_AUDITS_SLUG]: {
    title: SECURITY_AUDITS_META_TITLE,
    description: SECURITY_AUDITS_META_DESCRIPTION,
    faqs: securityAuditsFaqSchemaItems,
    Component: SecurityAuditsPage,
  },
  [PENETRATION_TESTING_SLUG]: {
    title: PENETRATION_TESTING_META_TITLE,
    description: PENETRATION_TESTING_META_DESCRIPTION,
    faqs: penetrationTestingFaqSchemaItems,
    Component: PenetrationTestingPage,
  },
  [CYBERSECURITY_COMPLIANCE_SLUG]: {
    title: CYBERSECURITY_COMPLIANCE_META_TITLE,
    description: CYBERSECURITY_COMPLIANCE_META_DESCRIPTION,
    faqs: cybersecurityComplianceFaqSchemaItems,
    Component: CybersecurityCompliancePage,
  },
  [QA_SOFTWARE_TESTING_SLUG]: {
    title: QA_SOFTWARE_TESTING_META_TITLE,
    description: QA_SOFTWARE_TESTING_META_DESCRIPTION,
    faqs: qaSoftwareTestingFaqSchemaItems,
    Component: QaSoftwareTestingPage,
  },
  [AUTOMATED_TESTING_SLUG]: {
    title: AUTOMATED_TESTING_META_TITLE,
    description: AUTOMATED_TESTING_META_DESCRIPTION,
    faqs: automatedTestingFaqSchemaItems,
    Component: AutomatedTestingPage,
  },
  [PERFORMANCE_TESTING_SLUG]: {
    title: PERFORMANCE_TESTING_META_TITLE,
    description: PERFORMANCE_TESTING_META_DESCRIPTION,
    faqs: performanceTestingFaqSchemaItems,
    Component: PerformanceTestingPage,
  },
  [BUG_FIXING_SLUG]: {
    title: BUG_FIXING_META_TITLE,
    description: BUG_FIXING_META_DESCRIPTION,
    faqs: bugFixingFaqSchemaItems,
    Component: BugFixingPage,
  },
  [BLOCKCHAIN_DEVELOPMENT_SLUG]: {
    title: BLOCKCHAIN_DEVELOPMENT_META_TITLE,
    description: BLOCKCHAIN_DEVELOPMENT_META_DESCRIPTION,
    faqs: blockchainDevelopmentFaqSchemaItems,
    Component: BlockchainDevelopmentPage,
  },
  [SMART_CONTRACT_DEVELOPMENT_SLUG]: {
    title: SMART_CONTRACT_DEVELOPMENT_META_TITLE,
    description: SMART_CONTRACT_DEVELOPMENT_META_DESCRIPTION,
    faqs: smartContractDevelopmentFaqSchemaItems,
    Component: SmartContractDevelopmentPage,
  },
  [DAPP_DEVELOPMENT_SLUG]: {
    title: DAPP_DEVELOPMENT_META_TITLE,
    description: DAPP_DEVELOPMENT_META_DESCRIPTION,
    // Schema name, in the page's "dApp" casing.
    serviceName: 'dApp Development',
    faqs: dappDevelopmentFaqSchemaItems,
    Component: DappDevelopmentPage,
  },
  [CRYPTO_WALLET_DEVELOPMENT_SLUG]: {
    title: CRYPTO_WALLET_DEVELOPMENT_META_TITLE,
    description: CRYPTO_WALLET_DEVELOPMENT_META_DESCRIPTION,
    faqs: cryptoWalletDevelopmentFaqSchemaItems,
    Component: CryptoWalletDevelopmentPage,
  },
  [NFT_MARKETPLACE_DEVELOPMENT_SLUG]: {
    title: NFT_MARKETPLACE_DEVELOPMENT_META_TITLE,
    description: NFT_MARKETPLACE_DEVELOPMENT_META_DESCRIPTION,
    faqs: nftMarketplaceDevelopmentFaqSchemaItems,
    Component: NftMarketplaceDevelopmentPage,
  },
  [MAINTENANCE_SUPPORT_SLUG]: {
    title: MAINTENANCE_SUPPORT_META_TITLE,
    description: MAINTENANCE_SUPPORT_META_DESCRIPTION,
    faqs: maintenanceSupportFaqSchemaItems,
    // Put the JSON-LD in the server HTML (see SchemaScript below).
    serverSchema: true,
    Component: MaintenanceSupportPage,
  },
  [TECHNICAL_SUPPORT_SLUG]: {
    title: TECHNICAL_SUPPORT_META_TITLE,
    description: TECHNICAL_SUPPORT_META_DESCRIPTION,
    faqs: technicalSupportFaqSchemaItems,
    serverSchema: true,
    Component: TechnicalSupportPage,
  },
};

// Dynamically import heavy below-the-fold components
const ProcessSection = dynamic(() => import('@/components/landing/sub-services/ProcessSection').then(mod => mod.ProcessSection));
const IndustriesSection = dynamic(() => import('@/components/landing/sub-services/IndustriesSection').then(mod => mod.IndustriesSection));
const CaseStudySection = dynamic(() => import('@/components/landing/sub-services/CaseStudySection').then(mod => mod.CaseStudySection));
const PricingSection = dynamic(() => import('@/components/landing/sub-services/PricingSection').then(mod => mod.PricingSection));
const TestimonialsSection = dynamic(() => import('@/components/landing/sub-services/TestimonialsSection').then(mod => mod.TestimonialsSection));
const FAQSection = dynamic(() => import('@/components/landing/sub-services/FAQSection').then(mod => mod.FAQSection));
const ContentSections = dynamic(() => import('@/components/landing/main-service/ContentSections'), { ssr: true });
const TechStack = dynamic(
  () => import('@/components/landing/sub-services/TechStack').then((mod) => mod.TechStack),
  { ssr: true }
);
const CeoVision = dynamic(() => import('@/components/landing/sub-services/CeoVision').then((mod) => mod.CeoVision));

// Rich MD-derived content (cost factors, why-choose, related links) — full intro lives in hero
const ServiceRichContent = dynamic(() =>
  import('@/components/landing/sub-services/ServiceRichContent').then(mod => {
    const C = mod.default || mod.ServiceRichContent;
    const W = (p) => <C {...p} />;
    W.displayName = 'ServiceRichContent';
    return W;
  })
);

const defaultFaqs = homepageFaqSchema.mainEntity.map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

// Other paths fall back to ERP-created pages, rendered on demand; publishes
// refresh instantly via /api/erp-revalidate (this is a safety net).
export const revalidate = 300;

export async function generateStaticParams() {
  return getAllServicePages().map((page) => ({
    mainservice: page.categorySlug,
    subservice: page.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { mainservice, subservice } = await params;
  const page = getServicePage(subservice);
  // Not a sub-service: a page created in the ERP (or the normal 404).
  if (!page) return cmsRouteMetadata(cmsPath([mainservice, subservice]));
  if (page.categorySlug !== mainservice) return { title: 'Service' };

  // Dedicated pages use their supplied SEO title and meta verbatim.
  const dedicated = DEDICATED_PAGES[page.slug];
  const description = dedicated
    ? dedicated.description
    : clampDescription(page.metaDescription);
  const title = dedicated
    ? dedicated.title
    : withBrandSuffix(page.metaTitle || `${page.title} Services`);
  const canonicalPath = getCanonicalPath(page);
  const canonical = `${siteConfig.url}${canonicalPath}`;
  // /og/services.webp does not exist (404), so the pages in data/service-hubs.js
  // and the blockchain pages use an image that is in /public.
  const hubChild = dedicated ? getHubChild(canonicalPath) : null;
  const isBlockchainPage = Boolean(dedicated) && page.categorySlug === BLOCKCHAIN_CATEGORY_SLUG;
  const ogImage = hubChild || isBlockchainPage
    ? {
        url: `${siteConfig.url}/landing/main-services/hero-bg.webp`,
        alt: `${hubChild?.name || dedicated.serviceName || page.serviceName} by Clickmasters`,
      }
    : {
        url: `${siteConfig.url}/og/services.webp`,
        width: 1200,
        height: 630,
        alt: `${page.title} Clickmasters software services`,
      };

  return withEditedPageSeo(canonicalPath, {
    title,
    description,
    keywords: page.metaKeywords || undefined,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  });
}

function getCanonicalPath(page) {
  return `/${page.categorySlug}/${page.slug}`;
}

export default async function ServiceByCategoryPage({ params }) {
  const { mainservice, subservice } = await params;
  const page = getServicePage(subservice);

  // Not a sub-service: a page created in the ERP, or the normal 404.
  if (!page) return <CmsRoute path={cmsPath([mainservice, subservice])} />;

  // If the category slug doesn't match, redirect to the correct one (canonical URL)
  if (page.categorySlug !== mainservice) {
    redirect(`/${page.categorySlug}/${page.slug}`);
  }

  const dedicated = DEDICATED_PAGES[page.slug];
  if (dedicated) {
    // Supplied content only; same schema structure as other sub-services
    // (Service, FAQPage with the page's 8 FAQs, BreadcrumbList).
    const { Component } = dedicated;
    const dedicatedPath = getCanonicalPath(page);
    const dedicatedUrl = `${siteConfig.url}${dedicatedPath}`;
    // Pages in data/service-hubs.js: names and breadcrumb match the visible page.
    const hubChild = getHubChild(dedicatedPath);
    const serviceName = hubChild ? hubChild.name : dedicated.serviceName || page.serviceName;
    // next/script only injects inline JSON-LD in the browser; a plain <script>
    // puts it in the server HTML, as on the /blockchain-and-web3 parent page.
    const SchemaScript =
      dedicated.serverSchema || page.categorySlug === BLOCKCHAIN_CATEGORY_SLUG ? 'script' : Script;
    const crumbs = hubChild
      ? [
          { name: 'Home', url: '/' },
          { name: hubChild.parent.name, url: hubChild.parent.path },
          { name: hubChild.name, url: hubChild.path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: page.category, url: `/${page.categorySlug}` },
          { name: serviceName, url: dedicatedPath },
        ];
    return (
      <>
        <SchemaScript
          id={`service-schema-${page.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              serviceSchema(serviceName, dedicated.description, dedicatedUrl)
            ),
          }}
        />
        <SchemaScript
          id={`faq-schema-${page.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema(dedicated.faqs)),
          }}
        />
        <SchemaScript
          id={`breadcrumb-${page.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema(crumbs)),
          }}
        />
        <Component />
      </>
    );
  }

  const sections = page.sections || [];
  const hasMdSections = Boolean(page.hasMdSections);
  const faqs = page.faqs || [];
  const canonicalPath = getCanonicalPath(page);
  const url = `${siteConfig.url}${canonicalPath}`;
  const techStack = getServiceTechnologies(subservice);

  const tocItems = [
    { id: 'overview', title: 'Overview', level: 2 },
  ];

  if (hasMdSections) {
    tocItems.push({ id: 'md-content', title: 'Details', level: 2 });
  } else {
    sections.forEach((section, index) => {
      const id = getSectionId(section.heading, index, slugify);
      if (!tocItems.find(item => item.id === id)) {
        tocItems.push({ id, title: section.heading, level: 2 });
      }
    });
  }

  if (page.servicesCards && !tocItems.find(item => item.id === 'our-services')) {
    tocItems.push({ id: 'our-services', title: 'Our Services', level: 2 });
  }

  if (page.differentiators && !tocItems.find(item => item.id === 'why-choose-us')) {
    tocItems.push({ id: 'why-choose-us', title: 'Why Choose Us', level: 2 });
  }

  if (page.checklist) {
    tocItems.push({ id: 'checklist', title: 'Engineering Baseline', level: 2 });
  }

  if (page.processPhases && !tocItems.find(item => item.id === 'our-process')) {
    tocItems.push({ id: 'our-process', title: 'Our Process', level: 2 });
  }

  if (techStack.length > 0 && !tocItems.find(item => item.id === 'tech-stack')) {
    tocItems.push({ id: 'tech-stack', title: 'Technology Stack', level: 2 });
  }

  if (page.industryUseCases && !tocItems.find(item => item.id === 'industries')) {
    tocItems.push({ id: 'industries', title: 'Industries', level: 2 });
  }

  if (page.pricingTiers && !tocItems.find(item => item.id === 'pricing')) {
    tocItems.push({ id: 'pricing', title: 'Pricing', level: 2 });
  }

  // Tables already shown inside ContentSections when hasMdSections
  if (!hasMdSections && page.tables) {
    page.tables.forEach((table) => {
      const id = slugify(table.title);
      if (!tocItems.find(item => item.id === id)) {
        tocItems.push({ id, title: table.title, level: 2 });
      }
    });
  }

  tocItems.push({ id: 'testimonials', title: 'Testimonials', level: 2 });
  tocItems.push({ id: 'case-study', title: 'Case Study', level: 2 });

  if (faqs.length > 0) {
    tocItems.push({ id: 'faq', title: 'FAQ', level: 2 });
  }

  const serviceJsonLd = serviceSchema(page.serviceName, page.metaDescription, url);
  const faqJsonLd = faqSchema(faqs.length > 0 ? faqs : defaultFaqs);

  return (
    <>
      <Script
        id={`service-schema-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Script
        id={`faq-schema-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Script
        id={`breadcrumb-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: page.category, url: `/${page.categorySlug}` },
              { name: page.serviceName, url: canonicalPath },
            ])
          ),
        }}
      />

      <div className="min-h-screen text-primary relative overflow-x-hidden">
        <ClientScrollWheel tocItems={tocItems} />

        <div id="overview">
          <ServiceHero page={page} />
        </div>

        <div className="mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8">
          <main className="">
            {hasMdSections ? (
              <div className="-mx-4 sm:-mx-6 lg:-mx-8">
                <ContentSections serviceData={page} />
              </div>
            ) : (
              sections.length > 0 && (
                <DynamicSections
                  sections={sections}
                  serviceName={page.serviceName}
                />
              )
            )}

            <ServiceRichContent page={page} hideIntro />

            {page.servicesCards && (
              <ServicesSection
                serviceName={page.serviceName}
                servicesCards={page.servicesCards}
                heading={page.servicesHeading}
                intro={page.servicesIntro}
              />
            )}

            {/* Links to the child service pages (only /mobile-development/mobile-app-development) */}
            {serviceCardLinks[canonicalPath] && (
              <div className="-mx-4 sm:-mx-6 lg:-mx-8">
                <ServiceHubLinks parentPath={canonicalPath} />
              </div>
            )}

            {page.differentiators && (
              <WhyChooseUs
                slug={page.slug}
                differentiators={page.differentiators}
              />
            )}

            <div id="checklist" className="scroll-mt-20">
              {page.checklist && (
                <EngineeringBaseline
                  serviceName={page.serviceName}
                  checklist={page.checklist}
                />
              )}
            </div>

            <div id="our-process" className="scroll-mt-20">
              {page.processPhases && (
                <ProcessSection
                  serviceName={page.serviceName}
                  processPhases={page.processPhases}
                  heading={page.processHeading}
                  intro={page.processIntro}
                  cta={page.cta}
                />
              )}
            </div>

            <div id="tech-stack" className="scroll-mt-20">
              <div className='mx-auto max-w-[96vw] lg:max-w-[90vw]'>
                {techStack.length > 0 && <TechStack techStack={techStack} />}
              </div>
            </div>

            <div id="industries" className="scroll-mt-20">
              {page.industryUseCases && (
                <IndustriesSection
                  industryUseCases={page.industryUseCases}
                  heading={page.industriesHeading}
                  intro={page.industriesIntro}
                />
              )}
            </div>

            <div id="pricing" className="scroll-mt-20">
              {page.pricingTiers && (
                <PricingSection
                  serviceName={page.serviceName}
                  pricingTiers={page.pricingTiers}
                  cta={page.cta}
                />
              )}
            </div>

            <CeoVision />

            {!hasMdSections && page.tables && page.tables.map((table) => (
              <section key={table.title} id={slugify(table.title)} className="mx-auto max-w-[96vw] lg:max-w-[90vw] scroll-mt-20 pt-16">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-1 rounded-full bg-primary" />
                  <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                    {table.title}
                  </h2>
                </div>
                <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50">
                          {table.headers.map((header) => (
                            <th key={header} className="px-6 py-4 font-semibold text-slate-900 border-b border-slate-200">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50/50 text-sm sm:text-base">
                            {row.map((cell, j) => (
                              <td key={j} className="px-6 py-4 text-slate-600 border-b border-slate-100">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="my-16 flex items-center gap-4">
                  <div className="h-px flex-1 bg-linear-to-r from-transparent via-slate-200 to-transparent" />
                </div>
              </section>
            ))}

            <div id="testimonials" className="scroll-mt-20">
              <TestimonialsSection />
            </div>

            <div id="case-study" className="scroll-mt-20 mx-auto max-w-[96vw] lg:max-w-[90vw]">
              <div className="w-full flex flex-col mt-4">
                <div className="flex items-center gap-3 px-8 ">
                  <div className="h-8 sm:h-10 w-1 rounded-full bg-accent" />
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900">
                    Success Stories
                  </h2>
                </div>
              </div>
              <CaseStudySection serviceName={page.serviceName} />
            </div>

            <div id="faq" className="scroll-mt-20">
              {faqs.length > 0 && <FAQSection faqs={faqs} cta={page.cta} />}
            </div>
          </main>
        </div>

        <section className="border-t border-slate-200 bg-linear-to-b from-slate-50 to-white py-20">
          <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              Explore Related Capabilities
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Discover how we can help transform your business through our comprehensive services,
              real-world case studies, or our full solutions portfolio.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
