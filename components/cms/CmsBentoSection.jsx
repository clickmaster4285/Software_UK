// components/cms/CmsBentoSection.jsx
// ERP "bento": mixed-size tiles; image tiles get the hero overlay treatment.
import Image from "next/image";
import { cn } from "@/lib/utils";
import CmsSection, { toneText } from "./CmsSection";
import CmsSectionHeading from "./CmsSectionHeading";
import { isExternal } from "./cmsContent";
// "2x2" → spans two columns and two rows on desktop.
const SPANS = {
    "2x2": "md:col-span-2 md:row-span-2",
    "2x1": "md:col-span-2",
    "1x2": "md:row-span-2",
    "3x1": "md:col-span-3",
};
export default function CmsBentoSection({ data, layout }) {
    const t = toneText(layout.tone);
    return (<CmsSection layout={layout}>
      <CmsSectionHeading heading={data.heading} tone={layout.tone}/>
      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[minmax(12rem,auto)] gap-4 md:gap-5">
        {data.items.map((item, i) => (<div key={i} className={cn("group relative isolate overflow-hidden rounded-2xl p-6 md:p-8 flex flex-col justify-end transition-all duration-300", SPANS[item.span], item.image ? "text-white" : t.onDark ? t.card : "border border-border bg-linear-to-br from-white to-surface hover:border-accent/40 hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)]")}>
            {!item.image && (<>
                <span className="absolute top-6 left-6 md:top-8 md:left-8 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 font-heading text-sm font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-accent/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"/>
              </>)}
            {item.image && (<>
                <Image src={item.image} alt={item.title} fill unoptimized={isExternal(item.image)} sizes="(min-width: 768px) 60vw, 90vw" className="object-cover -z-10"/>
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-transparent"/>
              </>)}
            <div className="relative">
              <h3 className={cn("font-heading font-bold text-xl md:text-2xl", item.image ? "text-white" : t.heading)}>{item.title}</h3>
              {item.description && (<p className={cn("mt-2 text-sm leading-relaxed", item.image ? "text-white/80" : t.body)}>{item.description}</p>)}
            </div>
          </div>))}
      </div>
    </CmsSection>);
}
