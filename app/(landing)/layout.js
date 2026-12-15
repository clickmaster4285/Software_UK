import Navbar from "@/components/Navbar";
import { serviceMenuSections } from "@/data/main-services";
import { caseStudyListings } from "@/data/case-studies";
import Footer from "@/components/Footer";
import "./landing-styles.css";

// Built here on the server so only the small menu lists reach the browser,
// not the full service and case-study data modules.
const caseStudyItems = {
  label: "Case Studies",
  viewAllHref: "/case-studies",
  items: caseStudyListings.slice(0, 2).map((cs) => ({
    type: "case-study",
    title: cs.title,
    excerpt: cs.metaDesc,
    category: cs.sector?.split("/")[0]?.replace(/[\uD800-\uDFFF]/g, "").trim() || "Project",
    thumbnail: null,
    href: `/case-studies/${cs.slug}`,
    emoji: "📁",
    sectorColor: "bg-slate-400",
    country: cs.country,
    technologies: cs.technologies?.slice(0, 4),
  })),
};

export default function LandingLayout({ children }) {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar serviceMenuSections={serviceMenuSections} caseStudyItems={caseStudyItems} />
      <div className="grow">
        {children}
      </div>
      <Footer />
    </main>
  );
}
