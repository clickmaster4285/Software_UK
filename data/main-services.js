import {
  Code2, Globe, Smartphone, Palette, Brain, Cpu, Eye, Database, BarChart3, Bot, Workflow, Cloud, DatabaseZap, ShieldCheck, TestTube, Headphones, Link2, CpuIcon, Glasses,
  Target, Building, Rocket, Monitor, Plug, Puzzle, Server, Zap, ShoppingCart, Package, Store, ShoppingBag,
  MessageCircle, Microscope, FileText, Search, Edit3, LayoutDashboard, BarChart, HardDrive, Globe2, Webhook, Users2, UserCheck, Headset, Coins, CreditCard, Gamepad2, Box, Factory, Sparkles, BotMessageSquare, FileSpreadsheet,
  Settings, Bug, Users, Cog, Clock,
  Stethoscope, Truck, Tv2, Landmark, Leaf, Hotel, Activity, CircuitBoard,
  Layers3, Layers, Blocks, FlaskConical, Settings2, Shield, TrendingUp, MessageSquare, GraduationCap, Building2
} from 'lucide-react';
import { enrichServiceData } from './service-section-data.js';
import { mainServicesMd, mainServiceMdListings, getMainServiceMdBySlug } from './main-services-md.js';

/**
 * ICON MAPPING
 * This mapping allows us to use string identifiers in our data objects
 * while still being able to render the actual Lucide components.
 */
export const iconMap = {
  Code2, Globe, Smartphone, Palette, Brain, Cpu, Eye, Database, BarChart3, Bot, Workflow, Cloud, DatabaseZap, ShieldCheck, TestTube, Headphones, Link2, CpuIcon, Glasses,
  Target, Building, Rocket, Monitor, Plug, Puzzle, Server, Zap, ShoppingCart, Package, Store, ShoppingBag,
  MessageCircle, Microscope, FileText, Search, Edit3, LayoutDashboard, BarChart, HardDrive, Globe2, Webhook, Users2, UserCheck, Headset, Coins, CreditCard, Gamepad2, Box, Factory, Sparkles, BotMessageSquare, FileSpreadsheet,
  Settings, Bug, Users, Cog, Clock,
  Stethoscope, Truck, Tv2, Landmark, Leaf, Hotel, Activity, CircuitBoard,
  Layers3, Layers, Blocks, FlaskConical, Settings2, Shield, TrendingUp, MessageSquare, GraduationCap, Building2
};

/**
 * UNIFIED SERVICE DATA CONFIGURATION
 * Single source of truth for all service categories, sub-services, and detailed content.
 * NOTE: Icons are stored as strings to ensure compatibility with Next.js Client Components.
 */

export function slugify(value) {
  if (!value) return '';
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function cleanMetaKeywords(keywords) {
  if (!keywords || !Array.isArray(keywords)) return [];
  const badExact = ['cta:', 'secondary cta:', 'url:', 'who we are', 'page content', 'recommended meta data', 'target seo keywords', 'meta keywords', 'meta tags'];
  return keywords.filter(k => {
    const lower = k.toLowerCase().trim();
    if (!lower || lower.length < 3) return false;
    if (badExact.includes(lower)) return false;
    if (lower.includes('|')) return false;
    if (lower.endsWith(':') && lower.length < 30) return false;
    if (lower.startsWith('custom ') && k.length > 80) return false;
    if (lower.startsWith('clickmasters') && k.length > 50) return false;
    if (lower.includes('meta title') || lower.includes('meta description') || lower.includes('meta keyword') || lower.includes('meta tag')) return false;
    return true;
  });
}

/** Max MD childServices accepted before treating the list as polluted. */
const MAX_MD_CHILD_SERVICES = 15;

/**
 * True when href is a real sub-service path under the main service slug.
 * Accepts absolute or relative URLs.
 */
function isValidChildHref(href, slug) {
  if (!href || typeof href !== 'string' || !slug) return false;
  const path = href.replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0];
  return new RegExp(`^/${slug}/[a-z0-9][a-z0-9-]*/?$`, 'i').test(path);
}

/**
 * Prefer MD childServices when they map to real sub-routes.
 * Fills missing hrefs by matching curated subServices (slugify title).
 * Otherwise return null so Explore falls back to curated subServices.
 */
function normalizeChildServices(mdChildren, slug, subServices) {
  if (!Array.isArray(mdChildren) || mdChildren.length === 0) return null;
  if (mdChildren.length > MAX_MD_CHILD_SERVICES) return null;

  const bySlug = new Map(
    (subServices || []).map((s) => [s.slug, s])
  );
  const byTitle = new Map(
    (subServices || []).map((s) => [slugify(s.title), s])
  );

  const enriched = [];
  for (const child of mdChildren) {
    let href = (child.href || child.url || '').trim();
    let match = null;

    if (isValidChildHref(href, slug)) {
      const childSlug = href.replace(/^https?:\/\/[^/]+/i, '').split('/').filter(Boolean).pop();
      match = bySlug.get(childSlug) || null;
    } else {
      match = byTitle.get(slugify(child.title)) || null;
      if (match) href = `/${slug}/${match.slug}`;
    }

    if (!isValidChildHref(href, slug)) continue;

    enriched.push({
      ...child,
      title: child.title || match?.title || '',
      description: child.description || match?.description || '',
      href,
      url: href,
      icon: match?.icon || child.icon || 'Code2',
    });
  }

  if (enriched.length >= 2 && enriched.length <= MAX_MD_CHILD_SERVICES) {
    return enriched;
  }
  return null;
}

/**
 * MD whyChoose is usually one section block ({ title, body, items }).
 * UI cards need { title, description, features }. Only overlay when the
 * list looks like benefit cards; otherwise keep whyChooseUsData as SoT.
 */
function normalizeWhyChoose(mdWhyChoose) {
  if (!Array.isArray(mdWhyChoose) || mdWhyChoose.length === 0) return null;

  const cards = mdWhyChoose.map((item) => ({
    title: item.title || '',
    description: item.description || item.body || '',
    features: item.features || item.items || [],
    body: item.body,
    items: item.items,
  }));

  const looksLikeBenefitCards =
    cards.length >= 2 &&
    cards.every((c) => c.title && !/^why choose/i.test(c.title.trim()));

  return looksLikeBenefitCards ? cards : null;
}

function normalizeIndustries(mdIndustries) {
  if (!Array.isArray(mdIndustries) || mdIndustries.length === 0) return null;
  return mdIndustries.map((ind) => {
    if (typeof ind === 'string') {
      return {
        title: ind,
        name: ind,
        description: `Specialized ${ind.toLowerCase()} solutions tailored to your business needs.`,
      };
    }
    const title = ind.title || ind.name || '';
    return {
      ...ind,
      title,
      name: ind.name || title,
      description: ind.description || (title ? `Specialized ${title.toLowerCase()} solutions.` : ''),
    };
  });
}

/**
 * MD CTA is often `{ primary: "Book a …" }`. FinalCTA expects
 * `{ primary: { heading, subheading, description, buttonText, buttonUrl } }`.
 */
function normalizeCta(mdCta, serviceTitle) {
  if (!mdCta || (!mdCta.primary && !mdCta.secondary)) return null;

  const primaryRaw = mdCta.primary;
  const secondaryRaw = mdCta.secondary;

  if (primaryRaw && typeof primaryRaw === 'object' && primaryRaw.heading) {
    return {
      ...mdCta,
      primary: {
        heading: primaryRaw.heading,
        subheading: primaryRaw.subheading || "Let's Build it Together",
        description: primaryRaw.description || '',
        buttonText: primaryRaw.buttonText || 'Contact Us',
        buttonUrl: primaryRaw.buttonUrl || '/contact',
      },
      ctaText:
        primaryRaw.buttonText ||
        (typeof primaryRaw.heading === 'string' && primaryRaw.heading.length < 40
          ? primaryRaw.heading
          : 'Get Started'),
    };
  }

  const primaryLabel = typeof primaryRaw === 'string' ? primaryRaw.trim() : '';
  const secondaryLabel = typeof secondaryRaw === 'string' ? secondaryRaw.trim() : '';
  if (!primaryLabel && !secondaryLabel) return null;

  const title = serviceTitle || 'your project';
  return {
    primary: {
      heading: primaryLabel || `Ready to start your ${title}?`,
      subheading: "Let's Build it Together",
      description: `Our team will discuss your ${title.toLowerCase()} requirements and propose a technical solution tailored to your business goals.`,
      buttonText: primaryLabel && primaryLabel.length <= 40 ? primaryLabel : 'Contact Us',
      buttonUrl: '/contact',
    },
    secondary: secondaryLabel || null,
    ctaText: primaryLabel && primaryLabel.length <= 40 ? primaryLabel : 'Get Started',
  };
}

export const mainServicesData = {
  // 1. SOFTWARE DEVELOPMENT
  'software-development': {
    title: 'Software Development',
    slug: 'software-development',
    icon: 'Code2',
    metaTitle: 'Software Development Services UK | Build Better Software',
    // Render the SEO title exactly as supplied (no " | Clickmasters" suffix).
    metaTitleExact: true,
    metaDescription: 'Bring your idea to life with software development services in UK. Work with a team focused on building software around the way your business works.',
    // No meta keywords tag on this page.
    noMetaKeywords: true,
    tagline: 'Build software around the way your business works.',
    description: "Clickmasters builds custom applications, digital products and business platforms around your organisation's requirements — from MVPs to custom applications and enterprise platforms.",
    heroBadge: 'Trusted by 50+ UK & international businesses',
    heroImage: 'https://images.unsplash.com/photo-1675627451054-99b6c760b6d2?q=80&w=1332&auto=format&fit=crop',
    // Stats are shown in the page's stats cards; don't repeat them as a hero bar.
    hideHeroStats: true,
    // Keep the purple waves below the hero text (no overlap).
    heroWavesBelowContent: true,
    // Let the hero text column use the empty space on the right.
    heroWideText: true,
    // Process section button label (other pages keep the default).
    processCtaText: 'Get a quote',
    processCtaHref: '/contact',
    // Hide the "Details" chapter heading (its cards stay visible).
    hideDetailsHeading: true,
    // Number content sections in page order (no restart per chapter).
    continuousSectionNumbering: true,
    // Hide the "Recognition / Leading Brands" section.
    hideTrustedClients: true,
    caseStudiesHeading: 'Recent success stories',
    stats: [
      { value: "200+", label: "Projects Delivered" },
      { value: "50+", label: "Clients Served" },
      { value: "10+", label: "Years Experience" },
      { value: "12+", label: "Industries Served" },
      { value: "99.9%", label: "Uptime" }
    ],
    techStackIntro: "We select technologies according to the application's functionality, existing systems and long-term maintenance requirements. The right technology stack depends on the project rather than a fixed preference for particular tools.",
    industriesIntro: 'Our software development capabilities can support organisations across different sectors.',
    ctaText: 'Discuss Your Software Project',
    cta: {
      primary: {
        heading: 'Discuss Your Software Development Project',
        subheading: "Let's Build it Together",
        description: 'Whether you are planning a new application, building an MVP, modernising an existing system or exploring AI development, the first step is understanding what your software needs to achieve. Share your requirements and we will discuss the functionality, technical considerations and next steps.',
        buttonText: 'Discuss Your Software Project',
        buttonUrl: '/contact',
      },
    },
    trustedClients: [
      { name: 'TechCorp', industry: 'Manufacturing', icon: 'Cpu' },
      { name: 'LogiFlow', industry: 'Logistics', icon: 'Truck' },
      { name: 'FinTrust', industry: 'Finance', icon: 'Coins' },
      { name: 'Vertex Solutions', industry: 'Consulting', icon: 'BarChart3' },
      { name: 'Quantum Dynamics', industry: 'Technology', icon: 'CircuitBoard' },
    ],
    subServices: [
      {
        title: 'Custom Software Development',
        slug: 'custom-software-development',
        description: 'Tailored software for specific business goals.',
        icon: 'Target',
        heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1332&auto=format&fit=crop',
        metaTitle: 'Custom Software Development Company | Clickmasters',
        metaDescription: 'Clickmasters builds custom software solutions - web apps, SaaS platforms, and enterprise systems.',
        lead: 'Build software that scales your revenue - not just your codebase. Clickmasters delivers end-to-end custom software development for B2B companies.',
        highlights: ['MVP to enterprise delivery', 'Architecture-first approach', 'Post-launch support', 'Security hardening'],
        pricing: [
          { type: 'MVP Build', investment: '$8,000+', timeline: '6-12 weeks' },
          { type: 'Custom App', investment: '$25,000+', timeline: '3-6 months' },
          { type: 'Enterprise', investment: '$60,000+', timeline: '6-18 months' },
        ],
      },
      {
        title: 'Enterprise Software Development',
        slug: 'enterprise-software-development',
        description: 'Scalable enterprise platforms and workflows.',
        icon: 'Building',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop',
        metaTitle: 'Enterprise Software Development Company | Custom ERP & B2B Systems',
        lead: 'Enterprise software built for operational complexity - not around it.',
        highlights: ['ERP & CRM systems', 'Legacy modernization', 'Enterprise integrations', 'Compliance-grade security'],
      },
      {
        title: 'SaaS Product Development',
        slug: 'saas-product-development',
        description: 'Cloud-based SaaS products with recurring value.',
        icon: 'Cloud',
        heroImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1332&auto=format&fit=crop',
        lead: 'From idea to revenue-generating SaaS platform in one engagement.',
        highlights: ['Multi-tenant architecture', 'Stripe/Chargebee billing', 'SSO & RBAC', 'API-first design'],
      },
      {
        title: 'MVP Development',
        slug: 'mvp-development',
        description: 'Fast MVP releases to validate ideas.',
        icon: 'Rocket',
        heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Desktop Application Development',
        slug: 'desktop-application-development',
        description: 'Reliable desktop apps for business operations.',
        icon: 'Monitor',
        heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'API Development & Integration',
        slug: 'api-development-integration',
        description: 'Robust APIs and third-party integrations.',
        icon: 'Plug',
        heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Microservices Architecture',
        slug: 'microservices-architecture',
        description: 'Distributed systems built for scale.',
        icon: 'Puzzle',
        heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Backend Development',
        slug: 'backend-development',
        description: 'Secure, high-performance backend services.',
        icon: 'Server',
        heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Frontend Development',
        slug: 'frontend-development',
        description: 'Responsive, accessible frontend experiences.',
        icon: 'Code2',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Full Stack Development',
        slug: 'full-stack-development',
        description: 'End-to-end product development support.',
        icon: 'Workflow',
        heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1332&auto=format&fit=crop'
      },
    ],
  },

  // 2. WEB DEVELOPMENT
  'web-development': {
    title: 'Web Development',
    slug: 'web-development',
    icon: 'Globe',
    tagline: 'Create Stunning, High-Performance Websites',
    description: 'We build modern, responsive websites and web applications that captivate audiences.',
    heroBadge: '500+ Websites Launched',
    heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop',
    stats: [{ value: "500+", label: "Websites Built" }, { value: "98%", label: "Satisfaction" }],
    trustedClients: [
      { name: 'RetailHub', industry: 'Retail', icon: 'ShoppingBag' },
      { name: 'Skyline Hotels', industry: 'Hospitality', icon: 'Hotel' },
      { name: 'MediaWave', industry: 'Media', icon: 'Tv2' },
    ],
    subServices: [
      {
        title: 'Web Application Development',
        slug: 'web-application-development',
        description: 'Modern web apps and business portals.',
        icon: 'Globe',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop',
        metaTitle: 'Web Application Development Company | Custom Web Apps for B2B',
        lead: 'Custom web applications built for performance, scale, and business outcomes.',
        highlights: ['React and Next.js apps', 'REST and GraphQL APIs', 'Core Web Vitals optimization'],
      },
      { title: 'Website Development', slug: 'website-development', description: 'SEO-friendly websites that convert.', icon: 'Globe2', heroImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1332&auto=format&fit=crop' },
      {
        title: 'Progressive Web App Development',
        slug: 'progressive-web-app-development',
        description: 'Installable web apps with offline support.',
        icon: 'Zap',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Headless CMS Development',
        slug: 'headless-cms-development',
        description: 'Flexible content systems.',
        icon: 'Database',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'JAMstack Development',
        slug: 'jamstack-development',
        description: 'Fast static-first web architectures.',
        icon: 'Zap',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'E-commerce Development',
        slug: 'ecommerce-development',
        description: 'Scalable online stores.',
        icon: 'ShoppingCart',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Headless E-commerce',
        slug: 'headless-ecommerce',
        description: 'Composable commerce for modern stores.',
        icon: 'Package',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Shopify Development',
        slug: 'shopify-development',
        description: 'Custom Shopify stores.',
        icon: 'Store',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'WooCommerce Development',
        slug: 'woocommerce-development',
        description: 'WordPress commerce support.',
        icon: 'ShoppingBag',
        heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1332&auto=format&fit=crop'
      },
    ],
  },

  // 3. MOBILE DEVELOPMENT
  'mobile-development': {
    title: 'Mobile Development',
    slug: 'mobile-development',
    icon: 'Smartphone',
    tagline: 'Native & Cross-Platform Mobile Apps',
    description: 'Transform your ideas into powerful mobile applications for iOS and Android.',
    heroBadge: '100+ Apps Published',
    heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop',
    stats: [{ value: "100+", label: "Apps Published" }, { value: "4.8★", label: "Avg Rating" }],
    trustedClients: [
      { name: 'Pulse Fitness', industry: 'Health', icon: 'Activity' },
      { name: 'HealthPlus', industry: 'Healthcare', icon: 'Stethoscope' },
    ],
    subServices: [
      {
        title: 'Mobile App Development',
        slug: 'mobile-app-development',
        description: 'Mobile products for iOS and Android.',
        icon: 'Smartphone',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop',
        metaTitle: 'Mobile App Development Company | iOS, Android & Cross-Platform',
        lead: 'iOS, Android, and cross-platform mobile apps built for B2B - from concept to App Store.',
        highlights: ['React Native & Flutter', 'Native Swift & Kotlin', 'App Store management', 'Offline capability'],
      },
      {
        title: 'Android App Development',
        slug: 'android-app-development',
        description: 'Native Android apps.',
        icon: 'Bot',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'iOS App Development',
        slug: 'ios-app-development',
        description: 'Native iOS apps.',
        icon: 'Target',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Cross-Platform App Development',
        slug: 'cross-platform-app-development',
        description: 'Shared-code apps.',
        icon: 'Layers3',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Flutter App Development',
        slug: 'flutter-app-development',
        description: 'Flutter apps with consistent UI.',
        icon: 'Sparkles',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'React Native Development',
        slug: 'react-native-development',
        description: 'React Native apps.',
        icon: 'Code2',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop'
      },
    ],
  },

  // 4. DESIGN UI/UX
  'design-ui-ux': {
    title: 'Design UI/UX',
    slug: 'design-ui-ux',
    icon: 'Palette',
    tagline: 'Beautiful, User-Centered Design Solutions',
    description: 'Our design team creates intuitive, engaging experiences that users love.',
    heroBadge: 'Award-Winning Design Team',
    heroImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1332&auto=format&fit=crop',
    stats: [{ value: "300+", label: "Design Projects" }, { value: "95%", label: "User Satisfaction" }],
    trustedClients: [
      { name: 'MediaWave', industry: 'Media', icon: 'Tv2' },
      { name: 'EduSmart', industry: 'Education', icon: 'GraduationCap' },
    ],
    subServices: [
      {
        title: 'Software UI/UX Design',
        slug: 'software-ui-ux-design',
        description: 'User-first interfaces.',
        icon: 'Palette',
        heroImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Product Design',
        slug: 'product-design',
        description: 'End-to-end product thinking.',
        icon: 'Package',
        heroImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Web Design',
        slug: 'web-design',
        description: 'Modern web layouts.',
        icon: 'Globe',
        heroImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Mobile App Design',
        slug: 'mobile-app-design',
        description: 'Mobile-first design systems.',
        icon: 'Smartphone',
        heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'UX Research',
        slug: 'ux-research',
        description: 'Research-backed decisions.',
        icon: 'Search',
        heroImage: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Wireframing & Prototyping',
        slug: 'wireframing-prototyping',
        description: 'Rapid prototypes.',
        icon: 'Edit3',
        heroImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'Design Systems',
        slug: 'design-systems',
        description: 'Reusable language.',
        icon: 'LayoutDashboard',
        heroImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1332&auto=format&fit=crop'
      },
    ],
  },

  // 5. ARTIFICIAL INTELLIGENCE
  'artificial-intelligence-ai': {
    title: 'Artificial Intelligence (AI)',
    slug: 'artificial-intelligence-ai',
    icon: 'Brain',
    tagline: 'Intelligent Solutions for Modern Businesses',
    description: 'Leverage AI to automate processes, gain insights, and innovate.',
    heroBadge: 'Leading AI Innovators',
    heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop',
    stats: [{ value: "50+", label: "AI Projects" }, { value: "97%", label: "Accuracy" }],
    trustedClients: [
      { name: 'Quantum Dynamics', industry: 'Tech', icon: 'CircuitBoard' },
      { name: 'HealthPlus', industry: 'Healthcare', icon: 'Stethoscope' },
    ],
    subServices: [
      {
        title: 'Generative AI Solutions',
        slug: 'generative-ai-solutions',
        description: 'LLM-powered automation.',
        icon: 'Brain',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop',
        metaTitle: 'Generative AI Solutions Company | Custom AI for B2B',
        lead: 'Generative AI that ships to production - not just proof of concept.',
        highlights: ['LLM apps', 'AI chatbots', 'Vector databases', 'Enterprise governance'],
      },
      {
        title: 'AI Experts',
        slug: 'ai-experts',
        description: 'Strategic AI advice.',
        icon: 'Users',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'AI Developers',
        slug: 'ai-developers',
        description: 'Custom AI apps.',
        icon: 'Code2',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'AI Prompt Engineers',
        slug: 'ai-prompt-engineers',
        description: 'High-quality model tuning.',
        icon: 'Edit3',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'AI Chatbot Development',
        slug: 'ai-chatbot-development',
        description: 'Conversational assistants.',
        icon: 'BotMessageSquare',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'AI Agents Development',
        slug: 'ai-agents-development',
        description: 'Autonomous agents.',
        icon: 'Bot',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'AI Automation Systems',
        slug: 'ai-automation-systems',
        description: 'Intelligent automation.',
        icon: 'Workflow',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'AI Integration Services',
        slug: 'ai-integration-services',
        description: 'Integrate AI everywhere.',
        icon: 'Plug',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'AI Model Development',
        slug: 'ai-model-development',
        description: 'Custom model training.',
        icon: 'Cpu',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: 'LLM Applications Development',
        slug: 'llm-applications-development',
        description: 'Production AI tooling.',
        icon: 'FileText',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
    ],
  },

  // 6. MACHINE LEARNING
  'machine-learning-ml': {
    title: 'Machine Learning (ML)',
    slug: 'machine-learning-ml',
    icon: 'Cpu',
    tagline: 'Intelligent Data-Driven Solutions',
    description: 'Harness ML to transform data into actionable insights.',
    heroBadge: '50+ ML Models Deployed',
    heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop',
    stats: [{ value: "50+", label: "ML Models" }, { value: "95%", label: "Accuracy" }],
    subServices: [
      {
        title: "Machine Learning Solutions",
        slug: "machine-learning-solutions",
        description: "Tailored ML systems.",
        icon: 'Brain',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Machine Learning Experts",
        slug: "machine-learning-experts",
        description: "Expert ML practitioners.",
        icon: 'Users',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Predictive Analytics",
        slug: "predictive-analytics",
        description: "Outcome forecasting.",
        icon: 'BarChart3',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Recommendation Systems",
        slug: "recommendation-systems",
        description: "Personalized engagement.",
        icon: 'Target',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Model Training & Optimization",
        slug: "model-training-optimization",
        description: "Performance tuning.",
        icon: 'Settings',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Deep Learning Solutions",
        slug: "deep-learning-solutions",
        description: "Advanced neural models.",
        icon: 'Cpu',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Deep Learning Experts",
        slug: "deep-learning-experts",
        description: "Specialized architectures.",
        icon: 'UserCheck',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  },

  // 7. NLP & COMPUTER VISION
  'nlp-computer-vision': {
    title: 'NLP & Computer Vision',
    slug: 'nlp-computer-vision',
    icon: 'Eye',
    tagline: 'Advanced Language & Vision Tech',
    description: 'Understand human language and images at scale.',
    heroBadge: 'Advanced AI Tech',
    heroImage: 'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=1332&auto=format&fit=crop',
    subServices: [
      {
        title: "Natural Language Processing (NLP)",
        slug: "nlp",
        description: "Text understanding.",
        icon: 'MessageCircle',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Speech Recognition",
        slug: "speech-recognition",
        description: "Voice-to-text.",
        icon: 'Microscope',
        heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Computer Vision",
        slug: "computer-vision",
        description: "Image understanding.",
        icon: 'Eye',
        heroImage: 'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Image Processing",
        slug: "image-processing",
        description: "Enhancement & classification.",
        icon: 'Monitor',
        heroImage: 'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Video Analytics",
        slug: "video-analytics",
        description: "Real-time intelligence.",
        icon: 'Monitor',
        heroImage: 'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  },

  // 8. DATA SERVICES
  'data-services': {
    title: 'Data Services',
    slug: 'data-services',
    icon: 'Database',
    tagline: 'Comprehensive Data Management',
    metaTitle: 'Data Services & Analytics UK',
    metaDescription: 'Data science, BI, engineering and warehousing services for UK businesses. Turn operational data into decisions with Clickmasters.',
    description: 'Transform raw data into business assets.',
    heroBadge: '100+ Data Projects',
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop',
    subServices: [
      {
        title: "Data Science & Analytics",
        slug: "data-science-analytics",
        description: "Data-driven strategy.",
        icon: 'BarChart3',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Business Intelligence (BI)",
        slug: "business-intelligence",
        description: "Dashboards and reports.",
        icon: 'BarChart',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Data Engineering",
        slug: "data-engineering",
        description: "Reliable pipelines.",
        icon: 'Database',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Data Warehousing",
        slug: "data-warehousing",
        description: "Warehouse design.",
        icon: 'HardDrive',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Big Data Solutions",
        slug: "big-data-solutions",
        description: "Large infrastructure.",
        icon: 'Database',
        heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  },

  // 9. CLOUD & DEVOPS
  'cloud-and-devops': {
    title: 'Cloud & DevOps',
    slug: 'cloud-and-devops',
    icon: 'Cloud',
    tagline: 'Modern Infrastructure Solutions',
    metaTitle: 'Cloud & DevOps Services UK',
    metaDescription: 'Cloud architecture, DevOps, CI/CD and infrastructure automation for UK businesses. Secure, scalable delivery with Clickmasters.',
    description: 'Cloud-native solutions and release automation.',
    heroBadge: '200+ Migrations',
    heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1332&auto=format&fit=crop',
    subServices: [
      {
        title: "Cloud Solutions",
        slug: "cloud-solutions",
        description: "Architecture & migration.",
        icon: 'Cloud',
        heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "DevOps Services",
        slug: "devops-services",
        description: "Delivery pipelines.",
        icon: 'Workflow',
        heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "CI/CD Pipeline Setup",
        slug: "cicd-pipeline-setup",
        description: "Automated workflows.",
        icon: 'Settings',
        heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Containerization",
        slug: "containerization",
        description: "Docker & Kubernetes.",
        icon: 'Box',
        heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Infrastructure as Code",
        slug: "infrastructure-as-code",
        description: "Repeatable setup.",
        icon: 'FileText',
        heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  },

  // 10. CYBERSECURITY
  'cybersecurity': {
    title: 'Cybersecurity',
    slug: 'cybersecurity',
    icon: 'ShieldCheck',
    tagline: 'Comprehensive Security',
    description: 'Safeguard your data and reputation.',
    heroBadge: '100+ Security Audits',
    heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1332&auto=format&fit=crop',
    subServices: [
      {
        title: "Managed Cybersecurity Services",
        slug: "managed-cybersecurity-services",
        description: "Ongoing security support.",
        icon: 'ShieldCheck',
        heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Security Audits",
        slug: "security-audits",
        description: "Comprehensive audits.",
        icon: 'Search',
        heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Penetration Testing",
        slug: "penetration-testing",
        description: "Controlled attacks.",
        icon: 'Target',
        heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Compliance Management",
        slug: "cybersecurity-compliance-services",
        description: "GDPR & SOC2.",
        icon: 'FileText',
        heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  },

  // 11. TESTING & QA
  'testing-and-qa': {
    title: 'Testing & QA',
    icon: 'TestTube',
    slug: 'testing-and-qa',
    tagline: 'Software Excellence',
    metaTitle: 'Software Testing & QA Services UK',
    metaDescription: 'QA, automated testing, performance and security testing for UK software products. Catch defects before your users do.',
    description: 'Comprehensive QA and testing strategies.',
    heroBadge: '500+ Projects',
    heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1332&auto=format&fit=crop',
    subServices: [
      {
        title: "QA & Software Testing",
        slug: "qa-software-testing",
        description: "QA strategies.",
        icon: 'TestTube',
        heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Automated Testing",
        slug: "automated-testing",
        description: "Fast releases.",
        icon: 'Bot',
        heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Performance Testing",
        slug: "performance-testing",
        description: "System limits.",
        icon: 'Zap',
        heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Bug Fixing",
        slug: "bug-fixing",
        description: "Issue resolution.",
        icon: 'Settings',
        heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  },

  // 12. BLOCKCHAIN & WEB3
  'blockchain-and-web3': {
    title: 'Blockchain & Web3',
    slug: 'blockchain-and-web3',
    icon: 'Link2',
    tagline: 'Decentralized Future Solutions',
    description: 'DApps and blockchain infrastructure.',
    heroBadge: '50+ Web3 Projects',
    heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1332&auto=format&fit=crop',
    subServices: [
      {
        title: "Blockchain Development",
        slug: "blockchain-development",
        description: "Blockchain platforms.",
        icon: 'Link2',
        heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Smart Contract Development",
        slug: "smart-contract-development",
        description: "Secure code.",
        icon: 'FileText',
        heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "DApp Development",
        slug: "dapp-development",
        description: "Decentralized apps.",
        icon: 'Globe2',
        heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Crypto Wallets",
        slug: "crypto-wallet-development",
        description: "Asset handling.",
        icon: 'CreditCard',
        heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "NFT Marketplaces",
        slug: "nft-marketplace-development",
        description: "NFT tooling.",
        icon: 'Package',
        heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  },

  // 13. SUPPORT & OUTSOURCING
  'support-and-outsourcing': {
    title: 'Support & Outsourcing',
    slug: 'support-and-outsourcing',
    icon: 'Headphones',
    tagline: 'Dedicated Support Solutions',
    description: 'Expert technical support on-demand.',
    heroBadge: '200+ Support Contracts',
    heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1332&auto=format&fit=crop',
    subServices: [
      {
        title: "Maintenance & Support",
        slug: "maintenance-support",
        description: "Ongoing product support.",
        icon: 'Settings',
        heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Dedicated Dev Teams",
        slug: "dedicated-development-teams",
        description: "Engineering continuity.",
        icon: 'Users2',
        heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Staff Augmentation",
        slug: "staff-augmentation",
        description: "Scale your team.",
        icon: 'UserCheck',
        heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1332&auto=format&fit=crop'
      },
      {
        title: "Technical Support",
        slug: "technical-support",
        description: "Reliable support.",
        icon: 'Headset',
        heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1332&auto=format&fit=crop'
      },
    ]
  }
};

// HELPER FUNCTIONS

const mdCategoryMap = new Map(mainServicesMd.map(m => [m.slug, m]));

/**
 * Get full data for a main service by its slug.
 * MD overlay is non-destructive; shapes are normalized for UI components.
 */
export const getServiceData = (slug) => {
  const service = mainServicesData[slug];
  if (!service) return null;
  const enriched = enrichServiceData(slug, service);
  const md = mdCategoryMap.get(slug);
  if (!md) return enriched;

  const childServices = normalizeChildServices(
    md.childServices,
    slug,
    enriched.subServices
  );
  const whyChoose = normalizeWhyChoose(md.whyChoose);
  const industries = normalizeIndustries(md.industries);
  const cta = normalizeCta(md.cta, md.h1 || enriched.title || enriched.h1);
  const process =
    md.process && md.process.length > 0
      ? md.process.map((step) => ({
          ...step,
          title: String(step.title || '').replace(/^\d+[\.\)]\s*/, '').trim() || step.title,
        }))
      : enriched.process;

  return {
    ...enriched,
    h1: md.h1 || enriched.h1 || enriched.title,
    intro: md.intro && md.intro.length > 0 ? md.intro : enriched.intro,
    metaTitle: md.metaTitle || enriched.metaTitle,
    metaDescription: md.metaDescription || enriched.metaDescription,
    metaKeywords: (() => {
      const c = cleanMetaKeywords(md.metaKeywords);
      return c.length > 0 ? c : enriched.metaKeywords;
    })(),
    sections: md.sections && md.sections.length > 0 ? md.sections : enriched.sections,
    tables: md.tables && md.tables.length > 0 ? md.tables : enriched.tables,
    costFactors: md.costFactors && md.costFactors.length > 0 ? md.costFactors : enriched.costFactors,
    // Only overlay card-shaped whyChoose; else WhyChooseUs uses whyChooseUsData
    whyChoose: whyChoose || enriched.whyChoose,
    relatedLinks: md.relatedLinks && md.relatedLinks.length > 0 ? md.relatedLinks : enriched.relatedLinks,
    faqs: md.faqs && md.faqs.length > 0 ? md.faqs : enriched.faqs,
    jsonLd: md.jsonLd || enriched.jsonLd,
    process: process && process.length > 0 ? process : enriched.process,
    techStack: md.techStack && md.techStack.length > 0 ? md.techStack : enriched.techStack,
    industries: industries || enriched.industries,
    // Gated: polluted MD children → undefined → Explore uses subServices
    childServices: childServices || undefined,
    deliverables: md.deliverables && md.deliverables.length > 0 ? md.deliverables : enriched.deliverables,
    engagementModels:
      md.engagementModels && md.engagementModels.length > 0
        ? md.engagementModels
        : enriched.engagementModels,
    useCases: md.useCases && md.useCases.length > 0 ? md.useCases : enriched.useCases,
    cta: cta || enriched.cta,
    ctaText: cta?.ctaText || enriched.ctaText,
  };
};

export { enrichServiceData, SERVICE_SECTION_DATA } from './service-section-data.js';

export { getWhyChooseUsData, DEFAULT_WHY_CHOOSE_US_BENEFITS } from './whyChooseUsData.js';

export { mainServicesMd, mainServiceMdListings, getMainServiceMdBySlug };

/**
 * Get all slugs for main service categories.
 */
export const getAllServiceSlugs = () => {
  return Object.keys(mainServicesData);
};

/**
 * Get data for a sub-service by its slug.
 */
export const getSubServiceData = (slug) => {
  for (const main of Object.values(mainServicesData)) {
    const sub = main.subServices.find(s => s.slug === slug);
    if (sub) return { ...sub, categorySlug: main.slug, categoryTitle: main.title };
  }
  return null;
};

/**
 * Flatten all sub-services for static generation.
 */
export const getAllSubServicePages = () => {
  const subServices = [];
  Object.values(mainServicesData).forEach(main => {
    if (main.subServices) {
      main.subServices.forEach(sub => {
        subServices.push({
          ...sub,
          categorySlug: main.slug,
          categoryTitle: main.title,
        });
      });
    }
  });
  return subServices;
};

/**
 * Organized menu structure for Navbar and MegaMenu.
 */
// Menu-only overrides (label, category link, hidden cards) per main service slug.
const serviceMenuOverrides = {
  'mobile-development': {
    label: 'Mobile App Development',
    href: '/mobile-development/mobile-app-development',
    excludeSubSlugs: ['mobile-app-development'],
  },
  // Menu-only exclusions: Solutions and Hire/Experts pages are hidden from the
  // Services dropdown but remain live at their existing URLs.
  'artificial-intelligence-ai': {
    excludeSubSlugs: [
      'generative-ai-solutions',
      'ai-experts',
      'ai-developers',
      'ai-prompt-engineers',
    ],
  },
  'machine-learning-ml': {
    excludeSubSlugs: [
      'machine-learning-solutions',
      'deep-learning-solutions',
      'machine-learning-experts',
      'deep-learning-experts',
    ],
  },
  'data-services': {
    excludeSubSlugs: ['big-data-solutions'],
  },
  'cloud-and-devops': {
    excludeSubSlugs: ['cloud-solutions'],
  },
  'support-and-outsourcing': {
    excludeSubSlugs: ['dedicated-development-teams', 'staff-augmentation'],
  },
};

/** Link target for a main service (honours redirected main pages). */
export const getMainServiceHref = (slug) => serviceMenuOverrides[slug]?.href || `/${slug}`;

export const serviceMenuSections = Object.values(mainServicesData).map(main => {
  const override = serviceMenuOverrides[main.slug] || {};
  const excluded = override.excludeSubSlugs || [];
  return {
    label: override.label || main.title,
    slug: main.slug,
    ...(override.href ? { href: override.href } : {}),
    items: main.subServices ? main.subServices
      .filter(sub => !excluded.includes(sub.slug))
      .map(sub => ({
        title: sub.title,
        slug: sub.slug,
        description: sub.description
      })) : []
  };
});
