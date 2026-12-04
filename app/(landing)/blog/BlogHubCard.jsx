import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Tag } from 'lucide-react';

// "03 Dec" style date badge text.
function badgeDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleDateString('en-GB', { month: 'short' });
  return `${day} ${month}`;
}

// Blog hub card: image with date badge, category, title, excerpt, Read More.
export function BlogHubCard({ title, excerpt, category, image, imageFit = 'cover', createdAt, href }) {
  const date = badgeDate(createdAt);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
      <Link href={href} className="relative block aspect-video overflow-hidden bg-linear-to-br from-primary/10 via-accent/10 to-primary-mid/20" tabIndex={-1} aria-hidden>
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
            className={`${imageFit === 'contain' ? 'object-contain p-4' : 'object-cover'} transition-transform duration-700 group-hover:scale-105`}
            unoptimized={/^https?:\/\//.test(image)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/20">
              <Tag className="h-8 w-8 text-accent" />
            </div>
          </div>
        )}
        {date && (
          <span className="absolute top-4 left-4 rounded-lg bg-accent px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
            {date}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-7">
        {category && (
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{category}</span>
        )}
        <h3 className="mt-3 font-heading text-xl font-bold leading-tight text-primary">
          <Link href={href} className="hover:text-accent transition-colors">{title}</Link>
        </h3>
        {excerpt && (
          <p className="mt-4 text-sm leading-relaxed text-slate-600 line-clamp-4">{excerpt}</p>
        )}
        <div className="mt-auto pt-6">
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent-hover"
            aria-label={`Read More: ${title}`}
          >
            Read More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
