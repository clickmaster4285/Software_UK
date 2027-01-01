import { industrySlugRedirects } from './data/industry-slug-redirects.js';
import nextEnv from '@next/env';

// Load .env / .env.local here too, so CMS_API_URL and ERP_ADMIN_ORIGINS below
// (image + framing security headers) always match the values lib/cms.js uses.
nextEnv.loadEnvConfig(process.cwd());

// ERP (CMS) backend: uploaded images are served from {CMS_API_URL}/uploads/…
const CMS_API_URL = (process.env.CMS_API_URL || 'https://apierp.clickmasters.pk').replace(/\/+$/, '');
const cmsApi = new URL(CMS_API_URL);

// ERP dashboard origins that may show /erp-preview in an iframe (same parsing
// as lib/erp-admin-origins.js).
const ERP_ADMIN_ORIGINS = [
  ...new Set(
    String(process.env.ERP_ADMIN_ORIGINS || 'https://erp.clickmasters.pk')
      .split(',')
      .map((value) => {
        try {
          const url = new URL(value.trim());
          return /^https?:$/.test(url.protocol) ? url.origin : '';
        } catch {
          return '';
        }
      })
      .filter(Boolean),
  ),
];

const csp = (frameAncestors) =>
  [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
    "style-src 'self' 'unsafe-inline'",
    // https: — images in sections added or pasted in the ERP page editor can
    // come from any https host (the ERP only allows https image URLs).
    `img-src 'self' data: blob: https: ${cmsApi.origin}`,
    "font-src 'self'",
    // <video>/<audio> in ERP custom sections (https only, enforced by the sanitizer).
    "media-src 'self' https:",
    "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://region1.google-analytics.com",
    "worker-src 'self' blob:",
    // YouTube / Vimeo / Google Maps embeds from ERP "video" and custom sections.
    'frame-src https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.google.com',
    `frame-ancestors ${frameAncestors}`,
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // www → non-www (301). Takes effect once the www host reaches this app
      // (DNS record + TLS certificate for www must exist at the host/proxy).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.clickmasterssoftwaredevelopmentcompany.co.uk' }],
        destination: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/:path*',
        statusCode: 301,
      },
      // CSU-01 / P0 — legacy paths still discovered by crawlers & old inlinks
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/software-solutions', destination: '/case-studies', permanent: true },
      { source: '/cloud-devops', destination: '/cloud-and-devops', permanent: true },
      { source: '/cloud-devops/:path*', destination: '/cloud-and-devops/:path*', permanent: true },
      { source: '/testing-qa', destination: '/testing-and-qa', permanent: true },
      { source: '/testing-qa/:path*', destination: '/testing-and-qa/:path*', permanent: true },
      { source: '/blockchain-web3', destination: '/blockchain-and-web3', permanent: true },
      { source: '/blockchain-web3/:path*', destination: '/blockchain-and-web3/:path*', permanent: true },
      { source: '/support-outsourcing', destination: '/support-and-outsourcing', permanent: true },
      { source: '/support-outsourcing/:path*', destination: '/support-and-outsourcing/:path*', permanent: true },
      // Blog post moved to its descriptive URL — explicit 301 (permanent: true would send 308).
      // trailingSlash is false, so the canonical destination has no trailing slash.
      {
        source: '/blog/choose-software-company-uk',
        destination: '/blog/how-to-choose-a-software-development-company-in-the-uk',
        statusCode: 301,
      },
      // AI article moved to its short URL — explicit 301.
      {
        source: '/blog/how-ai-is-changing-software-development-in-2027',
        destination: '/blog/how-ai-is-changing-software-development',
        statusCode: 301,
      },
      // Mobile main page now lives at its sub-service URL — explicit 301.
      {
        source: '/mobile-development',
        destination: '/mobile-development/mobile-app-development',
        statusCode: 301,
      },
      // UI/UX Design sub-service moved to its new URL — explicit 301.
      {
        source: '/design-ui-ux/ui-ux-design',
        destination: '/design-ui-ux/software-ui-ux-design',
        statusCode: 301,
      },
      // Old cybersecurity sub-service now points to the main page — explicit 301.
      {
        source: '/cybersecurity/cybersecurity-services',
        destination: '/cybersecurity',
        statusCode: 301,
      },
      // Compliance sub-service moved to its new URL — explicit 301.
      {
        source: '/cybersecurity/compliance-management',
        destination: '/cybersecurity/cybersecurity-compliance-services',
        statusCode: 301,
      },
      // Near-duplicate /industries/{slug}-{industry}[-N] aliases → lowest P-number slug
      ...industrySlugRedirects,
    ];
  },
  images: {
    // Cap responsive widths — default includes 3840 which over-fetches hero/background art
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
      },
      {
        protocol: 'https',
        hostname: 'img.icons8.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'www.magnific.com',
      },
      {
        // ERP uploads (pages created in the ERP)
        protocol: cmsApi.protocol.replace(':', ''),
        hostname: cmsApi.hostname,
        pathname: '/uploads/**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
    ],
  },
  allowedDevOrigins: ['192.168.88.36'],
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        ],
      },
      {
        // Every page except the ERP live preview: same-origin framing only.
        source: '/:path((?!erp-preview$).*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: csp("'self'") },
        ],
      },
      {
        // /erp-preview is shown inside the ERP page editor.
        source: '/erp-preview',
        headers: [
          { key: 'Content-Security-Policy', value: csp(["'self'", ...ERP_ADMIN_ORIGINS].join(' ')) },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
    ];
  },
};

export default nextConfig;
