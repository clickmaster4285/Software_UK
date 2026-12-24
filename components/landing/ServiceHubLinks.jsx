// components/landing/ServiceHubLinks.jsx
// Cards on a parent page that link to its child service pages (data/service-hubs.js).
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServiceHub } from '@/data/service-hubs';

export default function ServiceHubLinks({ parentPath }) {
  const hub = getServiceHub(parentPath);
  if (!hub) return null;

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-primary">
          {`Explore Our ${hub.name} Services`}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hub.children.map((child) => (
            <Link
              key={child.slug}
              href={`${hub.path}/${child.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-accent/50 hover:shadow-md"
            >
              <h3 className="flex items-center justify-between gap-3 font-heading text-xl font-bold text-primary">
                {child.name}
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </h3>
              <p className="mt-3 font-body text-base leading-7 text-slate-600">{child.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
