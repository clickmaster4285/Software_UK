import Link from "next/link";
import CountUp from "@/components/landing/projects/CountUp";
import ProjectResultCard from "@/components/landing/projects/ProjectResultCard";
import { projects } from "@/data/projects";
import "./projects.css";

export const dynamic = "force-static";

const stats = [
  { value: "200+", label: "Projects delivered" },
  { value: "50+", label: "Happy clients" },
  { value: "10+", label: "Years experience" },
  { value: "12+", label: "Industries served" },
];

// The project screenshots are uploaded in the ERP and attached to this page by
// element position: page div > 2nd div > 1st section > article > button > img.
// Keep that nesting (no <section> before the projects grid, no wrapper around
// the cards) or the uploaded screenshots stop showing.
//
// overflow-clip, not overflow-hidden: .cms-reveal follows the nearest scroll
// container, and overflow-hidden would create one.
export default function ProjectsPage() {
  return (
    <div className="relative overflow-clip bg-night text-white">
      {/* Magenta-purple glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/4 h-[600px] w-[900px] max-w-full rounded-full bg-accent/30 blur-[140px]" />
        <div className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute bottom-0 -left-40 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-[96vw] px-6 pt-32 pb-20 md:pt-40 md:pb-28 lg:max-w-[90vw]">
        <div className="hero-rise grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <header>
            <h1 className="font-heading text-4xl font-bold leading-[1.1] text-balance text-white sm:text-5xl xl:text-6xl">
              Software <span className="text-accent-on-dark">project results</span>
            </h1>
            <p className="mt-6 font-heading text-xl font-semibold text-white md:text-2xl">Real systems. Real work.</p>
            <p className="mt-4 max-w-xl font-body text-lg leading-relaxed text-white/75">
              Explore business systems built by Clickmasters and the modules delivered in each one.
            </p>
          </header>

          <dl className="grid grid-cols-2 gap-px overflow-clip rounded-3xl border border-accent/30 bg-accent/30 shadow-2xl shadow-accent/15">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-night-card px-4 py-8 text-center md:py-10">
                <dt className="mt-2 font-body text-sm text-white/75 md:text-base">{stat.label}</dt>
                <dd className="font-heading text-4xl font-bold text-white md:text-5xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <section
          aria-label="Projects"
          className={`mt-20 grid grid-cols-1 gap-8 md:mt-28 lg:grid-cols-2 ${projects.length > 2 ? "xl:grid-cols-3" : ""}`}
        >
          {projects.map((project) => (
            <ProjectResultCard key={project.slug} project={project} />
          ))}
        </section>

        <p className="cms-reveal mt-24 text-center font-heading text-3xl font-bold leading-tight text-balance text-white sm:text-5xl md:mt-36 lg:text-6xl">
          Built by us. <span className="text-accent-on-dark">Used every day.</span>
        </p>

        <section className="cms-reveal mt-24 rounded-3xl bg-accent px-6 py-16 text-center md:mt-36 md:py-24">
          <h2 className="font-heading text-3xl font-bold leading-tight text-balance text-white md:text-4xl lg:text-5xl">
            Have a project in mind?
          </h2>
          <Link
            href="/contact"
            className="mt-9 inline-flex items-center rounded-full bg-white px-8 py-3.5 font-body text-lg font-semibold text-accent-strong transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Contact us
          </Link>
        </section>
      </div>
    </div>
  );
}
