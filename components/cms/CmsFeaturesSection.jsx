// components/cms/CmsFeaturesSection.jsx
// ERP "features", "services", "benefits", "process" and "cards": the card
// grid used across the estate's landing pages (white cards on cream, gold
// icon/number, Cormorant titles). Process steps get numbered gold badges.
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import CmsSection, { toneText } from "./CmsSection";
import CmsSectionHeading from "./CmsSectionHeading";
import CmsIcon from "./CmsIcon";
import { isExternal } from "./cmsContent";
const COLUMNS = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};
function ItemLink({ item, className }) {
    if (!item.url)
        return null;
    const label = `${item.linkLabel || "Explore"} →`;
    return isExternal(item.url) ? (<a href={item.url} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>) : (<Link href={item.url} className={className}>{label}</Link>);
}
export default function CmsFeaturesSection({ data, layout }) {
    const t = toneText(layout.tone);
    const cols = layout.columns ?? Math.min(Math.max(data.items.length, 1), data.variant === "numbered" ? 4 : 3);
    return (<CmsSection layout={layout}>
      <CmsSectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} tone={layout.tone}/>
      <div className={cn("grid gap-5 md:gap-6", COLUMNS[cols])}>
        {data.items.map((item, i) => (<div key={i} className={cn("group flex flex-col h-full rounded-xl overflow-hidden transition-all duration-300", t.onDark ? "bg-white/5 border border-white/10 hover:border-accent/40" : "bg-white border border-border/80 hover:border-accent/40 hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)]")}>
            {item.image && (<div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image src={item.image} alt={item.title} fill unoptimized={isExternal(item.image)} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105"/>
              </div>)}
            <div className="flex grow flex-col p-6">
              {data.variant === "numbered" ? (<div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 font-heading text-sm font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </div>) : (!item.image && (<div className={cn("mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300", t.onDark ? "bg-white/10 text-white group-hover:bg-accent" : "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white")}>
                    <CmsIcon icon={item.icon} index={i} className="h-5 w-5"/>
                  </div>))}
              <div className="grow">
                <h3 className={cn("font-heading text-lg font-semibold leading-snug mb-2 transition-colors group-hover:text-accent", t.heading)}>{item.title}</h3>
                {item.description && <p className={cn("font-body text-sm leading-relaxed", t.onDark ? "text-white/70" : "text-muted-foreground")}>{item.description}</p>}
              </div>
              {item.url && (<div className={cn("mt-5 pt-4 border-t", t.onDark ? "border-white/10" : "border-border/60")}>
                  <ItemLink item={item} className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"/>
                </div>)}
            </div>
          </div>))}
      </div>
    </CmsSection>);
}
