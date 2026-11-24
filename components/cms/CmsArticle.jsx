// components/cms/CmsArticle.jsx
// ERP-created blog pages rendered in the site's own blog article layout (the
// same UI as app/(landing)/blog/[id]): breadcrumbs, category badge, title,
// author / published / reading-time card, featured image, white content card,
// FAQ band, CTA band and "Back to all articles". ERP section JSON only
// supplies the content; every bit of styling is the site's.
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, ChevronRight, Clock } from "lucide-react";
import { absoluteUrl } from "@/lib/cms";
import CmsRichText, { headingId } from "./CmsRichText";
import CmsFaqAccordion from "./CmsFaqAccordion";
import CmsJsonLd from "./CmsJsonLd";
import { SITE_CHROME, postCards, renderSection } from "./CmsSectionRenderer";
import { button, isExternal, items, pick, safeImage } from "./cmsContent";

/** ERP page types shown in the blog article layout. */
const ARTICLE_TYPES = new Set(["blog", "article", "post", "news"]);
export function isArticlePage(page) {
    return ARTICLE_TYPES.has(page.pageType.toLowerCase());
}
/** Sections that become part of the article body, not full-width bands. */
const BODY_TYPES = new Set(["richText", "customContent", "text", "image", "imageText"]);
const HANDLED_TYPES = new Set([...BODY_TYPES, "hero", "author", "faq", "cta", "blogPosts", "relatedPosts"]);
const stripTags = (html) => html.replace(/<[^>]*>/g, " ");
const longDate = (iso) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};
const initials = (name) => name.split(/\s+/).map((n) => n[0]).join("").toUpperCase().slice(0, 2);

function ActionLink({ link, primary }) {
    const className = primary
        ? "group inline-flex h-14 items-center gap-2 rounded-xl bg-accent px-10 font-semibold text-white shadow-xl shadow-accent/20 transition-all duration-300 hover:bg-accent-hover"
        : "inline-flex h-14 items-center rounded-xl border border-white/30 px-10 font-semibold text-white transition-colors hover:bg-white hover:text-primary";
    const label = (<>
      {link.text}
      {primary && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1"/>}
    </>);
    return isExternal(link.link) ? (<a href={link.link} className={className} target="_blank" rel="noopener noreferrer">{label}</a>) : (<Link href={link.link} className={className}>{label}</Link>);
}

/** One body section in the article card, in ERP order. */
function BodyBlock({ section }) {
    const c = section.content;
    const heading = section.type === "image" ? "" : pick(c, "heading");
    const html = section.type === "text" ? "" : pick(c, "bodyHtml");
    const body = section.type === "text" ? pick(c, "body") : "";
    const image = safeImage(pick(c, "image"));
    const caption = pick(c, "caption");
    if (!heading && !html && !body && !image)
        return null;
    return (<section className="mt-12 first:mt-0">
      {heading && (<h2 id={headingId(heading)} className="font-heading scroll-mt-28 text-2xl md:text-3xl font-bold tracking-tight text-primary">
          {heading}
        </h2>)}
      {image && (<figure className="mt-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface">
            <Image src={image} alt={pick(c, "alt") || heading || caption || ""} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 800px" unoptimized={isExternal(image)}/>
          </div>
          {caption && <figcaption className="mt-2 text-sm text-text-muted">{caption}</figcaption>}
        </figure>)}
      {body &&
            body
                .split(/\n{2,}|\r\n\r\n/)
                .map((p) => p.trim())
                .filter(Boolean)
                .map((p, i) => (<p key={i} className="mt-5 whitespace-pre-line font-body text-lg leading-8 text-slate-600">
              {p}
            </p>))}
      {html && <CmsRichText html={html} variant="article" className={heading || image ? "mt-5" : ""}/>}
    </section>);
}

export default function CmsArticle({ page }) {
    const sections = page.sections.filter((s) => !SITE_CHROME.has(s.type));
    const hero = sections.find((s) => s.type === "hero")?.content ?? {};
    const body = sections.filter((s) => BODY_TYPES.has(s.type));
    const author = sections.find((s) => s.type === "author")?.content;
    const faqSection = sections.find((s) => s.type === "faq");
    const cta = sections.find((s) => s.type === "cta")?.content;
    const related = sections.find((s) => s.type === "relatedPosts" || s.type === "blogPosts");
    // Anything else the ERP adds (gallery, video, stats, ...) still renders,
    // as the site's full-width CMS sections below the article.
    const extras = sections
        .filter((s) => !HANDLED_TYPES.has(s.type))
        .map((s) => ({ section: s, node: renderSection(s, page) }))
        .filter((s) => s.node !== null);

    const title = pick(hero, "heading", "title") || page.title;
    const intro = pick(hero, "description");
    const category = pick(hero, "eyebrow", "subtitle") || "Insights";
    const cover = safeImage(pick(hero, "image", "backgroundImage")) || safeImage(page.featuredImage);
    const date = longDate(page.publishedAt);
    const words = [intro, ...body.map((s) => [pick(s.content, "heading"), pick(s.content, "body"), stripTags(pick(s.content, "bodyHtml"))].join(" "))]
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length;
    const readMinutes = Math.max(1, Math.round(words / 200));
    const faqs = faqSection
        ? items(faqSection.content)
            .map((i) => ({ question: pick(i, "question", "q"), answer: pick(i, "answer", "a") }))
            .filter((i) => i.question && i.answer)
        : [];
    const actions = cta ? [button(cta, "primary"), button(cta, "secondary")].filter(Boolean) : [];
    const buttons = actions.length ? actions : [{ text: "Start Your Project", link: "/contact" }];
    const relatedPosts = related ? postCards(related, page) : [];
    const authorName = (author && pick(author, "name")) || "Engineering Team";
    const authorImage = author ? safeImage(pick(author, "image")) : "";

    // Schema entered in the ERP replaces the generated one (no duplicate BlogPosting / FAQPage).
    const jsonLd = page.seo.schema.length
        ? page.seo.schema
        : [
            {
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: title,
                ...(intro ? { description: intro } : {}),
                ...(cover ? { image: absoluteUrl(cover) } : {}),
                ...(page.publishedAt ? { datePublished: page.publishedAt } : {}),
                author: { "@type": author ? "Person" : "Organization", name: authorName },
                mainEntityOfPage: absoluteUrl(page.slug),
            },
            ...(faqs.length
                ? [
                    {
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: faqs.map((f) => ({
                            "@type": "Question",
                            name: f.question,
                            acceptedAnswer: { "@type": "Answer", text: f.answer },
                        })),
                    },
                ]
                : []),
        ];

    return (<div data-cms-page={page.slug}>
      <CmsJsonLd items={jsonLd}/>
      {/* Navy band behind the transparent Navbar so its white links stay readable. */}
      <div className="h-20 md:h-24 bg-primary" aria-hidden/>
      <div className="bg-linear-to-b from-white to-slate-50 min-h-screen pt-16 pb-24">
        <article className="container max-w-4xl">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-12" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4"/>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4"/>
            <span className="text-slate-900 font-medium truncate">{title}</span>
          </nav>

          {/* Header */}
          <header className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <span className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-sm font-bold text-white">{category}</span>
              <div className="h-px bg-slate-200 flex-1"/>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-8 leading-[1.1] tracking-tight">
              {title}
            </h1>
            {intro && <p className="font-body text-xl leading-relaxed text-text-body mb-8">{intro}</p>}

            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full bg-linear-to-br from-primary to-primary-mid overflow-hidden border-2 border-white shadow-lg">
                    {authorImage ? (<Image src={authorImage} alt={authorName} fill sizes="48px" className="object-cover" unoptimized={isExternal(authorImage)}/>) : (<div className="w-full h-full flex items-center justify-center text-accent font-bold">{initials(authorName)}</div>)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Author</div>
                    <div className="text-lg font-bold text-slate-900">{authorName}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  {date && (<div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary"/>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Published</div>
                        <div className="text-sm font-bold text-slate-900">{date}</div>
                      </div>
                    </div>)}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary"/>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Reading Time</div>
                      <div className="text-sm font-bold text-slate-900">{readMinutes} min</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          {cover && (<div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 mb-16 aspect-video">
              <Image src={cover} alt={pick(hero, "alt") || title} fill priority sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" unoptimized={isExternal(cover)}/>
              <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent z-10"/>
            </div>)}

          {/* Content */}
          {body.length > 0 && (<div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 shadow-lg mb-16">
              {body.map((s) => (<BodyBlock key={s.id} section={s}/>))}
            </div>)}

          {/* About the author */}
          {author && pick(author, "bioHtml") && (<section className="bg-slate-50 rounded-2xl p-8 mb-16">
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-4">{pick(author, "heading", "label") || "About the author"}</h3>
              <p className="font-heading text-xl font-bold text-primary">{authorName}</p>
              {pick(author, "role") && <p className="mt-1 text-sm text-text-muted">{pick(author, "role")}</p>}
              <CmsRichText html={pick(author, "bioHtml")} variant="article" className="mt-4"/>
            </section>)}

          {/* FAQs */}
          {faqs.length > 0 && (<section className="bg-linear-to-br from-primary to-primary-mid rounded-3xl p-8 md:p-16 text-white mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12">
                {pick(faqSection.content, "heading") || "Frequently Asked Questions"}
              </h2>
              <CmsFaqAccordion items={faqs} onDark/>
            </section>)}

          {/* Related posts */}
          {relatedPosts.length > 0 && (<section className="mb-16">
              <h2 className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-primary mb-6">
                {pick(related.content, "heading") || "Related articles"}
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {relatedPosts.map((p) => (<li key={p.url}>
                    <Link href={p.url} className="group block h-full rounded-2xl border border-border bg-white p-6 transition-all hover:border-accent/35 hover:shadow-lg">
                      <span className="font-heading font-semibold text-primary group-hover:text-accent transition-colors">{p.title}</span>
                      {p.excerpt && <span className="mt-2 block text-sm text-text-body line-clamp-2">{p.excerpt}</span>}
                    </Link>
                  </li>))}
              </ul>
            </section>)}

          {/* CTA */}
          <div className="bg-primary text-white p-12 md:p-20 rounded-[4rem] text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"/>
            <div className="relative z-10">
              <h3 className="font-heading text-3xl md:text-4xl font-bold mb-6">{(cta && pick(cta, "heading")) || "Have a project in mind?"}</h3>
              <p className="text-white/70 mb-10 max-w-md mx-auto">
                {(cta && pick(cta, "description")) || "Talk to our engineers about building software that moves your business forward."}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {buttons.map((b, i) => (<ActionLink key={i} link={b} primary={i === 0}/>))}
              </div>
            </div>
          </div>

          {/* Back */}
          <div className="mt-20 text-center">
            <Link href="/blog" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2"/> Back to all articles
            </Link>
          </div>
        </article>
      </div>

      {extras.map(({ section, node }) => (<div key={section.id} data-cms-section={section.type}>
          {node}
        </div>))}
    </div>);
}
