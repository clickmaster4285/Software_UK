import Image from "next/image";
import { metadataConfig } from "@/app/metadata-config";
import { ceo, teamMembers } from "@/data/team";

export const dynamic = "force-static";

const intro = "The people behind Clickmasters software projects for UK businesses.";

export const metadata = metadataConfig.serviceDetail("Meet Our Team", intro, "our-team");

// A real <img> even while it only shows initials, so the ERP page editor can
// replace it with an uploaded photo (see data/team.js).
function ProfilePhoto({ person, className, priority = false }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-accent ring-2 ring-accent/60 ring-offset-4 ring-offset-night-card ${className}`}
    >
      <Image
        id={`team-photo-${person.slug}`}
        src={person.image}
        alt={person.name}
        fill
        unoptimized
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}

export default function OurTeamPage() {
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
            Meet Our <span className="text-accent">Team</span>
          </h1>
          <p className="mt-6 font-body text-lg text-white/75 md:text-xl">{intro}</p>
        </header>

        <section aria-labelledby="ceo-vision" className="mt-16 md:mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="ceo-vision" className="font-heading text-3xl font-bold text-white md:text-4xl">
              CEO <span className="text-accent">Vision</span>
            </h2>
            <p className="mt-5 font-body text-base leading-relaxed text-white/75 md:text-lg">
              To build scalable, intelligent software solutions that empower businesses to grow, automate, and transform in a digital-first world.
            </p>
          </div>

          <article className="mx-auto mt-10 max-w-6xl rounded-3xl border border-accent/30 bg-night-card/70 p-6 backdrop-blur-sm sm:p-10 lg:p-12">
            <div className="flex flex-col items-center gap-8 text-center md:flex-row md:gap-12 md:text-left">
              <ProfilePhoto person={ceo} priority className="h-44 w-44 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />
              <div className="min-w-0">
                <blockquote className="font-body text-lg italic leading-relaxed text-white/90 md:text-xl lg:text-2xl">
                  &ldquo;We are not building software. We are architecting the infrastructure of tomorrow—systems that think, adapt, and grow alongside the businesses they power.&rdquo;
                </blockquote>
                <h3 className="mt-6 font-heading text-2xl font-bold text-white">{ceo.name}</h3>
                <p className="mt-1 font-body text-accent-on-dark">{ceo.role}</p>
              </div>
            </div>

            <dl className="mt-10 flex flex-wrap justify-center gap-y-6 rounded-2xl border border-accent/30 bg-accent/5 py-6">
              {ceo.stats.map((stat) => (
                <div key={stat.label} className="flex w-1/2 flex-col-reverse px-2 text-center sm:w-1/3 lg:w-1/5">
                  <dt className="mt-1 font-body text-sm text-white/70">{stat.label}</dt>
                  <dd className="font-heading text-2xl font-bold text-white md:text-3xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </section>

        <section aria-labelledby="our-software-team" className="mt-20 md:mt-28">
          <div className="mx-auto max-w-4xl text-center">
            <h2 id="our-software-team" className="font-heading text-3xl font-bold text-white md:text-4xl">
              Our Software <span className="text-accent">Team</span>
            </h2>
            <div className="mt-6 space-y-4 font-body text-base leading-relaxed text-white/75 md:text-lg">
              <p>
                Clickmasters is a software development company serving businesses in the UK. Our team builds custom software, web applications, mobile apps and business systems, and supports them after launch with maintenance and technical support.
              </p>
              <p>
                Our developers work across the full software lifecycle: planning, UI/UX design, frontend and backend development, API integration, testing and ongoing support. That means the people who build your software also understand how to maintain, fix and improve it as your business grows.
              </p>
              <p>
                We work with businesses that need a reliable development partner, whether that is a new product, an existing system that needs improvement, or ongoing support for software already in use.
              </p>
            </div>
          </div>

          {/* 1 / 2 / 4 per row; flex rather than grid so a part-filled last row is centred. */}
          <ul className="mt-14 flex flex-wrap justify-center gap-6">
            {teamMembers.map((member) => (
              <li
                key={member.slug}
                className="flex w-full flex-col items-center rounded-3xl border border-accent/30 bg-night-card/70 px-5 py-9 text-center backdrop-blur-sm transition-colors hover:border-accent/60 sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
              >
                <ProfilePhoto person={member} className="h-36 w-36" />
                <h3 className="mt-7 font-heading text-xl font-bold text-white">{member.name}</h3>
                <p className="mt-1 font-body text-sm text-accent-on-dark">{member.role}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
