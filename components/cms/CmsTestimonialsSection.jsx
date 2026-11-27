// components/cms/CmsTestimonialsSection.jsx
// ERP "testimonials": guest quotes in Cormorant italic with gold stars.
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import CmsSection, { toneText } from "./CmsSection";
import CmsSectionHeading from "./CmsSectionHeading";
import { isExternal } from "./cmsContent";
export default function CmsTestimonialsSection({ data, layout }) {
    const t = toneText(layout.tone);
    const cols = data.items.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : data.items.length === 2 ? "md:grid-cols-2" : "max-w-3xl mx-auto";
    return (<CmsSection layout={layout}>
      <CmsSectionHeading eyebrow={data.eyebrow} heading={data.heading} tone={layout.tone}/>
      <div className={cn("grid gap-6 md:gap-8", cols)}>
        {data.items.map((item, i) => (<figure key={i} className={cn("rounded-2xl p-7 flex flex-col transition-all duration-300", t.card)}>
            <div className="mb-5 flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Quote className="h-5 w-5" aria-hidden strokeWidth={1.75}/>
              </span>
              {item.rating > 0 && (<span className="flex gap-0.5 text-accent" aria-label={`${item.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={cn("h-4 w-4", s <= item.rating ? "fill-current" : "opacity-30")} aria-hidden/>)}
                </span>)}
            </div>
            <blockquote className={cn("font-body text-base md:text-lg leading-relaxed flex-1", t.onDark ? "text-white/85" : "text-text-body")}>
              {item.quote}
            </blockquote>
            {(item.name || item.role) && (<figcaption className={cn("mt-6 pt-5 border-t flex items-center gap-4", t.onDark ? "border-white/10" : "border-border/60")}>
                {item.image && (<span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <Image src={item.image} alt={item.name} fill unoptimized={isExternal(item.image)} sizes="48px" className="object-cover"/>
                  </span>)}
                <span>
                  {item.name && <span className={cn("block font-heading font-semibold text-sm", t.heading)}>{item.name}</span>}
                  {item.role && <span className={cn("block text-xs", t.onDark ? "text-white/60" : "text-text-muted")}>{item.role}</span>}
                </span>
              </figcaption>)}
          </figure>))}
      </div>
    </CmsSection>);
}
