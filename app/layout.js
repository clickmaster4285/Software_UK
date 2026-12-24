import { Sora, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Providers from "@/components/Providers";
import { ToasterProvider } from "@/components/ToasterProvider";
import JsonLd from "@/components/JsonLd";
import OrganizationJsonLd from "@/components/OrganizationJsonLd";
import ErpPageEdits from "@/components/cms/ErpPageEdits";
import { organizationSchema, webSiteSchema } from "@/app/metadata-config";

const GTM_ID = "GTM-N4W55GFS";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Software Development Company UK - Clickmasters",
  description: "Clickmasters is a leading software development company providing software development services that build digital products, improve systems and drive  digital growth.",
  keywords: ["Software Development", "Software Development Company", "Software Development Company UK", "Software Development Agency", "Software Development Firm", "software development services"],
  openGraph: {
    title: "Software Development Company UK - Clickmasters",
    description: "Clickmasters is a leading software development company providing software development services that build digital products, improve systems and drive  digital growth.",
    type: "website",
  },
  alternates: {
    canonical: "https://clickmasterssoftwaredevelopmentcompany.co.uk",
  },
  robots: {
    index: true,
    follow: true,
    maxImagePreview: "large",
    maxSnippet: -1,
    maxVideoPreview: -1,
  },
  verification: {
    google: "nUmOnlPBAytESz6YJ7CTqD9MsdE_Zx9hi0zzw6PrDt8",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-gb" data-scroll-behavior="smooth"
      className={`${sora.variable} ${dmSans.variable} antialiased`}
    >

      <body className="min-h-full flex flex-col font-sans">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="gtm-datalayer" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}</Script>
        {/* Not on /erp-preview (the ERP editor's draft preview): no analytics there. */}
        {/* lazyOnload: GTM (~180 KB) loads once the page is idle, not while it is rendering. */}
        <Script id="gtm" strategy="lazyOnload">{`
          if (window.location.pathname.indexOf('/erp-preview') !== 0) {
            var s = document.createElement('script');
            s.async = true;
            s.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
            document.head.appendChild(s);
          }
        `}</Script>
        <OrganizationJsonLd schema={organizationSchema()} />
        <JsonLd schema={webSiteSchema()} />
        <ToasterProvider />
        {/* Applies visual edits published in the ERP (Page Editing). Renders nothing. */}
        <ErpPageEdits />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
