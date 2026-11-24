// components/cms/CmsStatsSection.jsx
// ERP "stats": gold figures on the estate's forest-green band by default.
import { cn } from "@/lib/utils";
import CmsSection, { toneText } from "./CmsSection";
import CmsSectionHeading from "./CmsSectionHeading";
const COLS = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-4",
};
export default function CmsStatsSection({ data, layout }) {
    const t = toneText(layout.tone);
    const cols = layout.columns ?? Math.min(data.items.length, 4);
    return (<CmsSection layout={layout} defaultPadding="py-12 md:py-16">
      <CmsSectionHeading heading={data.heading} description={data.description} tone={layout.tone}/>
      <div className={cn("grid gap-6 text-center rounded-2xl px-6 py-8 md:px-10", COLS[cols], t.onDark ? "border border-white/10 bg-white/5" : "border border-border bg-white shadow-[0_2px_16px_rgba(0,0,0,0.05)]")}>
        {data.items.map((item, i) => (<div key={i}>
            <div className={cn("font-heading font-bold text-3xl md:text-4xl", t.onDark ? "text-white" : "text-primary")}>
              {item.value}
            </div>
            {item.label && <div className={cn("mt-1 text-[11px] font-medium uppercase tracking-[0.08em] font-body", t.onDark ? "text-white/60" : "text-text-muted")}>{item.label}</div>}
          </div>))}
      </div>
    </CmsSection>);
}
