// components/landing/ServiceHubLinks.jsx
// Cards on a parent page that link to its child service pages
// (data/service-hubs.js plus data/service-card-links.js).
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServiceHub } from '@/data/service-hubs';
import { serviceCardLinks } from '@/data/service-card-links';

export default function ServiceHubLinks({ parentPath }) {
  const hub = getServiceHub(parentPath);
  const extra = serviceCardLinks[parentPath];
  if (!hub && !extra) return null;

  const cards = [
    ...(hub?.children || []).map((child) => ({ ...child, href: `${hub.path}/${child.slug}` })),
    ...(extra?.cards || []),
  ];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">
          {`Explore Our ${(hub || extra).name} Services`}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            // exactAnchor: only the card name is link text; its ::after still
            // makes the whole card clickable.
            const Card = extra?.exactAnchor ? 'div' : Link;
            return (
              <Card
                key={card.href}
                {...(extra?.exactAnchor ? {} : { href: card.href })}
                className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-accent/50 hover:shadow-md"
              >
                <h3 className="flex items-center justify-between gap-3 font-heading text-xl font-bold text-primary">
                  {extra?.exactAnchor ? (
                    <Link href={card.href} className="after:absolute after:inset-0 after:rounded-2xl">
                      {card.name}
                    </Link>
                  ) : (
                    card.name
                  )}
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </h3>
                <p className="mt-3 font-body text-base leading-7 text-slate-600">{card.summary}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
