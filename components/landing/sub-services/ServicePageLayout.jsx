// components/landing/sub-services/ServicePageLayout.jsx
// Small shared blocks for the 16 child pages listed in data/service-hubs.js, so
// they look the same on every page. Each page keeps its own copy and sections.
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getHubChild } from '@/data/service-hubs';

const EMAIL = 'sales@clickmasterssoftwaredevelopmentcompany.co.uk';
const PHONE_LABEL = '+44 7988 576086';
const PHONE_HREF = 'tel:+447988576086';

const WIDE = 'mx-auto max-w-[96vw] lg:max-w-[90vw] px-4 sm:px-6 lg:px-8';
const contactLink = 'underline decoration-accent underline-offset-4 hover:text-accent transition-colors';

const heroGradient = {
  background:
    'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 55%, color-mix(in oklch, var(--accent) 70%, var(--primary)) 100%)',
};

function H2({ children, className = 'text-primary' }) {
  return <h2 className={`font-heading text-3xl md:text-4xl font-bold tracking-tight ${className}`}>{children}</h2>;
}

// Breadcrumb (matches the BreadcrumbList schema). The only link to the parent page.
export function ServiceBreadcrumb({ path }) {
  const page = getHubChild(path);
  return (
    <div className="relative z-20 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className={`${WIDE} py-4`}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-medium">
            <li>
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors font-body">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <ChevronRight className="h-4 w-4 text-border" aria-hidden />
              <Link
                href={page.parent.path}
                className="text-muted-foreground hover:text-primary transition-colors font-body"
              >
                {page.parent.name}
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <ChevronRight className="h-4 w-4 text-border" aria-hidden />
              <span className="text-foreground font-heading font-semibold" aria-current="page">
                {page.name}
              </span>
            </li>
          </ol>
        </nav>
      </div>
    </div>
  );
}

// Contact button in the hero. The only link to the contact page in the page body.
export function HeroContactButton() {
  return (
    <p className="mt-8">
      <Link
        href="/contact"
        className="inline-flex items-center rounded-full bg-white px-8 py-4 font-heading text-base font-semibold text-primary shadow-lg transition hover:bg-white/90"
      >
        Contact Clickmasters
      </Link>
    </p>
  );
}

// Confirmed tools only.
export function Technologies({ items }) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className={WIDE}>
        <H2>Technologies We Use</H2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {items.map((name) => (
            <li
              key={name}
              className="rounded-full border border-slate-200 bg-white px-5 py-2 font-heading text-base font-semibold text-primary shadow-sm"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DataProtection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className={WIDE}>
        <H2>Data Protection</H2>
        <p className="mt-5 max-w-5xl font-body text-lg leading-8 text-slate-600">
          We use only the data needed for the work. Access is limited to the people who need it. We agree data access,
          retention and deletion with you before work starts.
        </p>
      </div>
    </section>
  );
}

// Closing contact after the FAQs. `children` is the page's own closing text, if it has any.
export function ClosingContact({ heading = 'Contact Clickmasters', children }) {
  return (
    <section className="relative overflow-hidden py-16 md:py-24" style={heroGradient}>
      <div className={`${WIDE} relative`}>
        <div className="max-w-4xl">
          <H2 className="text-white">{heading}</H2>
          {children && <div className="mt-5 space-y-5 font-body text-lg leading-8 text-white">{children}</div>}
          <div className="mt-6 space-y-2 font-body text-lg leading-8 text-white">
            <p>
              {'Phone: '}
              <a href={PHONE_HREF} className={contactLink}>
                {PHONE_LABEL}
              </a>
            </p>
            <p>
              {'Email: '}
              <a href={`mailto:${EMAIL}`} className={`break-all ${contactLink}`}>
                {EMAIL}
              </a>
            </p>
            <p>
              <Link href="/case-studies" className={contactLink}>
                View Our Case Studies
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
