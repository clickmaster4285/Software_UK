// components/cms/CmsRichTextSection.jsx
// ERP "richText" / "customContent": sanitized HTML in an editorial column.
import { cn } from "@/lib/utils";
import CmsRichText, { richTextHeadings } from "./CmsRichText";
import CmsSection, { toneText } from "./CmsSection";
import { DisplayHeading } from "./CmsSectionHeading";
// Full browser width (side gutters only), text straight on the section
// background (no card). Long texts (3+ headings) get a sticky "On this page"
// contents bar beside the text on large screens, and a row of jump links
// above it on smaller screens.
export default function CmsRichTextSection({ data, layout, }) {
    const t = toneText(layout.tone);
    const headings = richTextHeadings(data.html);
    const toc = headings.length >= 3;
    const link = cn("group flex gap-3 rounded-lg px-2 py-2 text-sm leading-snug transition-colors", t.onDark ? "text-white/75 hover:bg-white/10 hover:text-white" : "text-text-body hover:bg-surface hover:text-accent");
    return (<CmsSection layout={{ ...layout, width: "edge" }}>
      <div className={cn("grid gap-10 xl:gap-16", toc && "lg:grid-cols-[minmax(0,1fr)_300px]")}>
        <div className="min-w-0">
          {data.heading && (<div className="mb-8">
              <DisplayHeading text={data.heading} tone={layout.tone} className="text-3xl md:text-4xl"/>
              <div className="mt-4 h-1 w-12 rounded-full bg-accent" aria-hidden/>
            </div>)}
          {toc && (<nav aria-label="On this page" className={cn("mb-10 pb-8 border-b lg:hidden", t.onDark ? "border-white/15" : "border-border")}>
              <p className="section-label mb-4">On this page</p>
              <ol className="flex flex-wrap gap-2">
                {headings.map((h, i) => (<li key={h.id}>
                    <a href={`#${h.id}`} className={cn("inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors", t.onDark ? "border-white/15 text-white/80 hover:border-accent" : "border-border bg-surface text-text-body hover:border-accent hover:text-accent")}>
                      <span className="font-heading text-xs font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                      {h.text}
                    </a>
                  </li>))}
              </ol>
            </nav>)}
          <CmsRichText html={data.html} onDark={t.onDark} anchors={toc}/>
        </div>
        {toc && (<aside className="hidden lg:block">
            <nav aria-label="On this page" className={cn("sticky top-28 rounded-2xl border p-6", t.onDark ? "border-white/10 bg-white/5" : "border-border bg-white shadow-[0_2px_16px_rgba(0,0,0,0.05)]")}>
              <p className={cn("section-label mb-4", t.onDark && "bg-white/10 text-white border-white/20")}>On this page</p>
              <ol className="max-h-[calc(100vh-12rem)] space-y-1 overflow-y-auto pr-1">
                {headings.map((h, i) => (<li key={h.id}>
                    <a href={`#${h.id}`} className={link}>
                      <span className="font-heading text-xs font-bold text-accent pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                      <span>{h.text}</span>
                    </a>
                  </li>))}
              </ol>
            </nav>
          </aside>)}
      </div>
    </CmsSection>);
}
