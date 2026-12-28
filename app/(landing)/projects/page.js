import Link from "next/link";
import ProjectResultCard from "@/components/landing/projects/ProjectResultCard";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

const stats = [
  { value: "200+", label: "Projects delivered" },
  { value: "50+", label: "Happy clients" },
  { value: "10+", label: "Years experience" },
  { value: "12+", label: "Industries served" },
];

export default function ProjectsPage() {
  return (
    <div className="relative overflow-hidden bg-night text-white">
      {/* Magenta-purple glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-accent/30 blur-[140px]" />
        <div className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute bottom-0 -left-40 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-[96vw] px-6 pt-32 pb-24 md:pt-40 lg:max-w-[90vw]">
        <header className="hero-rise mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Software <span className="text-accent">project results</span>
          </h1>
          <p className="mt-6 font-body text-lg text-white/75 md:text-xl">
            Explore business systems built by Clickmasters and the modules delivered in each one.
          </p>
        </header>

        <dl className="mt-14 grid grid-cols-2 gap-y-8 rounded-3xl border border-accent/30 bg-night-card/70 py-8 backdrop-blur-sm md:grid-cols-4 md:divide-x md:divide-accent/30">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse px-4 text-center">
              <dt className="mt-1 font-body text-sm text-white/70 md:text-base">{stat.label}</dt>
              <dd className="font-heading text-3xl font-bold text-white md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <section
          aria-label="Projects"
          className={`mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 ${projects.length > 2 ? "xl:grid-cols-3" : ""}`}
        >
          {projects.map((project) => (
            <ProjectResultCard key={project.slug} project={project} />
          ))}
        </section>

        <section className="mt-20 rounded-3xl border border-accent/30 bg-night-card/70 px-6 py-14 text-center backdrop-blur-sm">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            Have a <span className="text-accent">project in mind?</span>
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-xl bg-accent px-10 py-4 font-body text-lg font-bold text-white shadow-xl shadow-accent/20 transition-all hover:brightness-110"
          >
            Contact us
          </Link>
        </section>
      </div>
    </div>
  );
}
