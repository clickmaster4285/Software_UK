import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { metadataConfig } from "@/app/metadata-config";
import { ceo, teamMembers } from "@/data/team";
import "./our-team.css";

export const dynamic = "force-static";

const intro = "The people behind Clickmasters software projects for UK businesses.";

export const metadata = metadataConfig.serviceDetail("Meet Our Team", intro, "our-team");

const WRAP = "relative mx-auto max-w-[96vw] px-6 lg:max-w-[90vw]";
const H2 = "font-heading text-3xl font-bold leading-tight text-balance md:text-4xl lg:text-5xl";

const punchLines = [
  "Less talk. More shipping.",
  "Clean code. Clear answers.",
  "Built to work. Built to last.",
  "Your idea. Our keyboards.",
  "No jargon. Just software.",
];

const services = [
  {
    title: "Custom software",
    text: "Systems shaped around the way your business already works.",
    href: "/software-development/custom-software-development",
  },
  {
    title: "Web applications",
    text: "Fast, reliable apps your customers and staff open in a browser.",
    href: "/web-development/web-application-development",
  },
  {
    title: "Mobile apps",
    text: "Your product, in the pocket of the people who use it.",
    href: "/mobile-development/mobile-app-development",
  },
  {
    title: "API integration",
    text: "The tools you already pay for, finally talking to each other.",
    href: "/software-development/api-development-integration",
  },
  {
    title: "Maintenance and support",
    text: "Fixes, updates and improvements long after launch day.",
    href: "/support-and-outsourcing/maintenance-support",
  },
];

const steps = [
  {
    title: "Plan",
    line: "Measure twice. Code once.",
    text: "We agree what the software has to do, who uses it and what comes first.",
  },
  {
    title: "Design",
    line: "If it needs a manual, it needs a redesign.",
    text: "UI/UX design turns the plan into screens you can react to before they are built.",
  },
  {
    title: "Build",
    line: "Front to back, one team.",
    text: "Frontend, backend and API integration are developed together, so the parts fit.",
  },
  {
    title: "Test",
    line: "We try to break it, so your users can’t.",
    text: "Features are checked before release, while problems are still cheap to fix.",
  },
  {
    title: "Support",
    line: "Launch day is day one.",
    text: "Maintenance and technical support keep the software useful as your business grows.",
  },
];

// A real <img> even while it only shows initials, so the ERP page editor can
// replace it with an uploaded photo (see data/team.js). Each person's picture
// appears once on the page: an upload replaces a single <img>.
function ProfilePhoto({ person, sizes }) {
  return (
    <Image
      id={`team-photo-${person.slug}`}
      src={person.image}
      alt={person.name}
      fill
      unoptimized
      sizes={sizes}
      className="team-photo-zoom object-cover"
    />
  );
}

// Decorative: the same names are listed properly in the team section.
function CodeWindow() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-accent-on-dark/30 bg-night-card shadow-2xl shadow-accent/20"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
        <span className="h-3 w-3 rounded-full bg-accent" />
        <span className="h-3 w-3 rounded-full bg-accent-on-dark/60" />
        <span className="h-3 w-3 rounded-full bg-white/25" />
        <span className="ml-3 font-mono text-xs text-white/60">clickmasters/web-developers.js</span>
      </div>
      <div className="px-5 py-6 font-mono text-sm leading-7 text-white/80 sm:px-7 sm:text-base sm:leading-8">
        <p>
          <span className="text-accent-on-dark">const</span> webDevelopers = [
        </p>
        {teamMembers.map((member) => (
          <p key={member.slug} className="pl-6 text-white">
            &quot;{member.name}&quot;,
          </p>
        ))}
        <p>];</p>
        <p className="mt-4">
          webDevelopers.<span className="text-accent-on-dark">build</span>(yourIdea);
        </p>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section aria-labelledby="team-title" className="relative overflow-clip bg-night pt-32 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="team-hero-layer absolute -top-40 left-1/4 h-[600px] w-[900px] max-w-full rounded-full bg-accent/30 blur-[140px]"
          style={{ "--shift": "260px" }}
        />
        <div
          className="team-hero-layer absolute right-0 bottom-0 h-[420px] w-[420px] max-w-full rounded-full bg-accent/20 blur-[120px]"
          style={{ "--shift": "-160px" }}
        />
      </div>

      <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20`}>
        <div className="team-hero-layer" style={{ "--shift": "90px" }}>
          <div className="hero-rise">
            <h1
              id="team-title"
              className="font-heading text-4xl font-bold leading-[1.1] text-balance text-white sm:text-5xl xl:text-6xl"
            >
              Meet the Clickmasters <span className="text-accent-on-dark">web developers</span>
            </h1>
            <p className="mt-6 font-heading text-xl font-semibold text-white md:text-2xl">
              Real people. Real code. Real results.
            </p>
            <p className="mt-4 max-w-xl font-body text-lg leading-relaxed text-white/75">{intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#web-developers"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-body font-semibold text-white transition-colors hover:bg-accent-strong"
              >
                Meet the team
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 px-7 py-3.5 font-body font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>

        <div className="team-hero-layer" style={{ "--shift": "-70px" }}>
          <CodeWindow />
        </div>
      </div>

      <p
        aria-hidden="true"
        className="team-outline team-slide mt-16 pb-6 text-center font-heading text-[9vw] font-bold leading-none whitespace-nowrap select-none md:mt-20"
        style={{ "--slide": "8%" }}
      >
        CLICKMASTERS
      </p>
    </section>
  );
}

function PunchLineStrip() {
  return (
    <div className="team-marquee-strip relative overflow-hidden bg-accent py-5 text-white">
      <div className="team-marquee flex w-max">
        {/* Second copy makes the loop seamless; screen readers get the first only. */}
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0">
            {punchLines.map((line) => (
              <li key={line} className="px-8 font-heading text-lg font-semibold whitespace-nowrap md:px-12 md:text-2xl">
                {line}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function CeoVision() {
  return (
    <section aria-labelledby="ceo-vision" className="relative overflow-clip bg-white py-20 md:py-28">
      <div className={WRAP}>
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div
              aria-hidden="true"
              className="team-parallax absolute -inset-x-4 top-10 -bottom-4 rounded-3xl bg-accent/15"
              style={{ "--shift": "36px" }}
            />
            <div className="relative aspect-square overflow-clip rounded-3xl bg-accent">
              <ProfilePhoto person={ceo} sizes="(max-width: 1024px) 24rem, 36vw" />
            </div>
          </div>

          <div className="cms-reveal">
            <h2 id="ceo-vision" className={`${H2} text-text-primary`}>
              CEO <span className="text-accent">Vision</span>
            </h2>
            <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-text-body md:text-lg">
              To build scalable, intelligent software solutions that empower businesses to grow, automate, and transform in a digital-first world.
            </p>
            <blockquote className="mt-8 max-w-2xl font-heading text-xl font-semibold leading-relaxed text-text-primary md:text-2xl">
              &ldquo;We are not building software. We are architecting the infrastructure of tomorrow—systems that think, adapt, and grow alongside the businesses they power.&rdquo;
            </blockquote>
            <h3 className="mt-8 font-heading text-xl font-bold text-text-primary">{ceo.name}</h3>
            <p className="mt-1 font-body text-accent-strong">{ceo.role}</p>
          </div>
        </div>

        <dl className="mt-16 flex flex-wrap justify-center gap-y-8 border-t border-border pt-10">
          {ceo.stats.map((stat) => (
            <div key={stat.label} className="flex w-1/2 flex-col-reverse px-2 text-center sm:w-1/3 lg:w-1/5">
              <dt className="mt-1 font-body text-text-muted">{stat.label}</dt>
              <dd className="font-heading text-3xl font-bold text-text-primary md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section aria-labelledby="our-software-team" className="relative overflow-clip bg-surface py-20 md:py-28">
      <div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="our-software-team" className={`${H2} text-text-primary`}>
            Our Software <span className="text-accent">Team</span>
          </h2>
          <p className="mt-5 max-w-md font-heading text-xl font-semibold leading-snug text-text-primary md:text-2xl">
            We don&rsquo;t hand it over and disappear.
          </p>
        </div>
        <div className="space-y-8 font-body text-lg leading-relaxed text-text-body md:text-xl md:leading-relaxed lg:space-y-14">
          <p className="cms-reveal">
            Clickmasters is a software development company serving businesses in the UK. Our team builds custom software, web applications, mobile apps and business systems, and supports them after launch with maintenance and technical support.
          </p>
          <p className="cms-reveal">
            Our developers work across the full software lifecycle: planning, UI/UX design, frontend and backend development, API integration, testing and ongoing support. That means the people who build your software also understand how to maintain, fix and improve it as your business grows.
          </p>
          <p className="cms-reveal">
            We work with businesses that need a reliable development partner, whether that is a new product, an existing system that needs improvement, or ongoing support for software already in use.
          </p>
        </div>
      </div>
    </section>
  );
}

function WebDevelopers() {
  return (
    <section
      id="web-developers"
      aria-labelledby="web-developers-title"
      className="relative scroll-mt-16 overflow-clip bg-night py-20 text-white md:py-28 lg:pb-40"
    >
      <p
        aria-hidden="true"
        className="team-outline team-slide pointer-events-none absolute inset-x-0 top-1/2 text-center font-heading text-[8vw] font-bold leading-none whitespace-nowrap opacity-40 select-none"
        style={{ "--slide": "-8%" }}
      >
        WEB DEVELOPERS
      </p>
      <div className={WRAP}>
        <div className="max-w-3xl">
          <h2 id="web-developers-title" className={`${H2} text-white`}>
            The names behind <span className="text-accent-on-dark">the code</span>
          </h2>
          <p className="mt-5 font-body text-lg leading-relaxed text-white/75">
            Every great website has a team you never see. Here is ours: the Clickmasters web developers.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-8">
          {teamMembers.map((member, index) => (
            // The middle column travels further than its neighbours.
            <li key={member.slug} className="team-column" style={{ "--shift": index % 3 === 1 ? "56px" : "12px" }}>
              <article className="group relative aspect-square overflow-clip rounded-3xl border border-accent-on-dark/25 bg-night-card transition-colors duration-300 hover:border-accent-on-dark">
                <ProfilePhoto
                  person={member}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-night via-night/60 via-35% to-transparent to-70%"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transform-none">
                  <h3 className="font-heading text-2xl font-bold text-white">{member.name}</h3>
                  <p className="mt-1 font-body font-medium text-accent-on-dark">{member.role}</p>
                  <p className="mt-1 font-body text-sm text-white/80">{member.focus}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhatWeBuild() {
  return (
    <section aria-labelledby="what-we-build" className="relative overflow-clip bg-white py-20 md:py-28">
      <div className={WRAP}>
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 id="what-we-build" className={`${H2} text-text-primary`}>
            You bring the problem. <span className="text-accent">We build the answer.</span>
          </h2>
          <p className="max-w-xl font-body text-lg leading-relaxed text-text-body">
            One team covers the whole job, from the first screen to the systems running behind it.
          </p>
        </div>

        <ul className="mt-14 border-t border-border">
          {services.map((service) => (
            <li key={service.href} className="cms-reveal border-b border-border">
              <Link
                href={service.href}
                className="group grid items-center gap-x-8 gap-y-2 py-7 transition-colors hover:bg-surface sm:grid-cols-[1fr_1.2fr_auto] sm:px-4 md:py-9"
              >
                <h3 className="font-heading text-2xl font-bold text-text-primary transition-colors group-hover:text-accent md:text-3xl">
                  {service.title}
                </h3>
                <p className="font-body text-base leading-relaxed text-text-body md:text-lg">{service.text}</p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-7 w-7 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none sm:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowWeWork() {
  return (
    <section aria-labelledby="how-we-work" className="relative overflow-clip bg-surface-2 py-20 md:py-28">
      <div className={`${WRAP} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="how-we-work" className={`${H2} text-text-primary`}>
            From blank screen <span className="text-accent">to big launch</span>
          </h2>
          <p className="mt-5 max-w-md font-body text-lg leading-relaxed text-text-body">
            Five steps, one team, and no guessing about what happens next.
          </p>
        </div>

        {/* On large screens each card sticks a little lower than the last, so they stack up. */}
        <ol className="space-y-6">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-3xl border border-border bg-white p-7 shadow-lg shadow-primary/5 sm:p-10 lg:sticky lg:min-h-72"
              style={{ top: `${6.5 + index * 1.25}rem` }}
            >
              <div className="flex items-baseline gap-5">
                <span aria-hidden="true" className="font-heading text-4xl font-bold text-accent md:text-5xl">
                  {index + 1}
                </span>
                <h3 className="font-heading text-2xl font-bold text-text-primary md:text-3xl">{step.title}</h3>
              </div>
              <p className="mt-5 font-heading text-lg font-semibold text-text-primary md:text-xl">{step.line}</p>
              <p className="mt-2 max-w-xl font-body text-base leading-relaxed text-text-body md:text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Belief() {
  return (
    <section aria-labelledby="our-belief" className="relative overflow-clip bg-night py-28 md:py-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="team-parallax absolute top-1/4 -left-32 h-[460px] w-[460px] rounded-full bg-accent/30 blur-[130px]"
          style={{ "--shift": "180px" }}
        />
        <div
          className="team-parallax absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-accent/20 blur-[130px]"
          style={{ "--shift": "-140px" }}
        />
      </div>
      <div className={WRAP}>
        <h2
          id="our-belief"
          className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl lg:leading-[1.1]"
        >
          <span className="team-light-up block">Anyone can write code. </span>
          <span className="team-light-up block">We write what works. </span>
          <span className="team-light-up block text-accent-on-dark">Then we keep it working.</span>
        </h2>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section aria-labelledby="team-cta" className="relative overflow-clip bg-white py-20 md:py-28">
      <div className={WRAP}>
        <div className="relative overflow-clip rounded-3xl bg-accent px-6 py-16 text-center text-white sm:px-12 md:py-24">
          <div
            aria-hidden="true"
            className="team-parallax pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full border-[40px] border-white/10"
            style={{ "--shift": "70px" }}
          />
          <div
            aria-hidden="true"
            className="team-parallax pointer-events-none absolute -right-20 -bottom-28 h-96 w-96 rounded-full border-[48px] border-white/10"
            style={{ "--shift": "-70px" }}
          />
          <div className="relative">
            <h2 id="team-cta" className={`${H2} text-white`}>
              You&rsquo;ve met the team. Now give us a challenge.
            </h2>
            <p className="mx-auto mt-5 max-w-xl font-body text-lg leading-relaxed text-white">
              Tell us what you want to build, fix or improve, and talk it through with Clickmasters.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-body font-semibold text-accent-strong transition-colors hover:bg-surface"
              >
                Start a project
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center rounded-full border border-white/60 px-7 py-3.5 font-body font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                See our projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function OurTeamPage() {
  return (
    <>
      <Hero />
      <PunchLineStrip />
      <CeoVision />
      <WhoWeAre />
      <WebDevelopers />
      <WhatWeBuild />
      <HowWeWork />
      <Belief />
      <CallToAction />
    </>
  );
}
