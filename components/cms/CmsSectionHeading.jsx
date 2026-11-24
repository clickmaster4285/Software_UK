// components/cms/CmsSectionHeading.jsx
// Clickmasters section header (same as the main-service sections): accent
// uppercase eyebrow, bold Sora heading whose last words are in the accent
// colour, optional supporting text.
import { cn } from "@/lib/utils";
import { toneText } from "./CmsSection";
/** "Why Choose Our Software Team" → head "Why Choose Our", tail "Software Team". */
export function splitHeading(heading) {
    const words = heading.trim().split(/\s+/).filter(Boolean);
    if (words.length < 4)
        return { head: words.join(" "), tail: "" };
    return { head: words.slice(0, -2).join(" "), tail: words.slice(-2).join(" ") };
}
export function DisplayHeading({ text, tone, as: Tag = "h2", className, }) {
    const { head, tail } = splitHeading(text);
    const t = toneText(tone);
    return (<Tag className={cn("font-heading font-bold tracking-tight leading-tight", t.heading, className)}>
      {head}
      {tail && (<>
          {" "}
          <span className={t.accent}>{tail}</span>
        </>)}
    </Tag>);
}
/** The site's pill label (globals.css .section-label), e.g. "OVERVIEW", "CAPABILITIES". */
export function Eyebrow({ text, tone, className }) {
    const onDark = tone === "dark" || tone === "gold";
    return (<span className={cn("section-label", onDark && "bg-white/10 text-white border-white/20", className)}>
      {text}
    </span>);
}
export default function CmsSectionHeading({ eyebrow, heading, description, tone, align = "center", }) {
    if (!eyebrow && !heading && !description)
        return null;
    const t = toneText(tone);
    return (<div className={cn("mb-10 md:mb-14", align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl")}>
      {eyebrow && <Eyebrow text={eyebrow} tone={tone} className="mb-4"/>}
      {heading && <DisplayHeading text={heading} tone={tone} className="text-3xl md:text-4xl lg:text-5xl"/>}
      {description && (<p className={cn("mt-4 font-body text-lg leading-relaxed", t.body, align === "center" && "mx-auto max-w-2xl")}>
          {description}
        </p>)}
    </div>);
}
