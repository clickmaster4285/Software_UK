import dynamic from 'next/dynamic';
import Hero from "@/app/(landing)/home/Hero";
import JsonLd from "@/components/JsonLd";
import { HOME_SEO, homeJsonLd } from "@/app/(landing)/home/homeContent";

const SITE = "https://clickmasterssoftwaredevelopmentcompany.co.uk";

export const metadata = {
  title: { absolute: HOME_SEO.title },
  description: HOME_SEO.description,
  alternates: { canonical: `${SITE}/` },
  openGraph: {
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    url: `${SITE}/`,
    siteName: "Clickmasters",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_SEO.title,
    description: HOME_SEO.description,
  },
};

// Sections below the fold are code-split (all are client components).
const TrustedBy = dynamic(() => import("@/app/(landing)/home/TrustedBy"));
const Services = dynamic(() => import("@/app/(landing)/home/Services"));
const WhatWeDo = dynamic(() => import("@/app/(landing)/home/WhatWeDo"));
const HowToChoose = dynamic(() => import("@/app/(landing)/home/HowToChoose"));
const WhyChoose = dynamic(() => import("@/app/(landing)/home/WhyChoose"));
const Portfolio = dynamic(() => import("@/app/(landing)/home/Portfolio"));
const SelectedWork = dynamic(() => import("@/app/(landing)/home/SelectedWork"));
const Process = dynamic(() => import("@/app/(landing)/home/Process"));
const TechStackSection = dynamic(() =>
  import("@/app/(landing)/home/TechStackSection").then((mod) => mod.TechStackSection)
);
const TechSecurity = dynamic(() => import("@/app/(landing)/home/TechSecurity"));
const Pricing = dynamic(() => import("@/app/(landing)/home/Pricing"));
const AffordablePricing = dynamic(() => import("@/app/(landing)/home/AffordablePricing"));
const FAQ = dynamic(() => import("@/app/(landing)/home/FAQ"));
const FinalCTA = dynamic(() => import("@/app/(landing)/home/FinalCTA"));

export default function Home() {
  return (
    <>
      <JsonLd schema={homeJsonLd} />
      <Hero />
      <TrustedBy />
      <Services />
      <WhatWeDo />
      <HowToChoose />
      <WhyChoose />
      <Portfolio />
      <SelectedWork />
      <Process />
      <TechStackSection />
      <TechSecurity />
      <Pricing />
      <AffordablePricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
