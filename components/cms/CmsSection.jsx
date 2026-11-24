// components/cms/CmsSection.jsx
// Shared shell for every ERP section: Clickmasters backgrounds (white,
// surface, navy primary, brand gradient), spacing, container widths and reveal
// animation, driven by the ERP section settings.
import { cn } from "@/lib/utils";
import CmsReveal from "./CmsReveal";
export const TONE_CLASSES = {
    light: "bg-white text-text-primary",
    muted: "bg-surface text-text-primary",
    dark: "bg-primary text-white",
    // The site's page-hero gradient (globals.css .page-hero).
    gold: "bg-linear-to-br from-primary via-primary-mid to-accent text-white",
};
// Every section uses the site container (globals.css .container, 1200px), so
// ERP pages line up with the Navbar, Footer and the site's own pages whatever
// width the ERP template asks for. Only "narrow" keeps a reading column.
const SITE_CONTAINER = "max-w-[1200px]";
const WIDTH_CLASSES = {
    narrow: "max-w-3xl",
    default: SITE_CONTAINER,
    wide: SITE_CONTAINER,
    superWide: SITE_CONTAINER,
    full: SITE_CONTAINER,
    // Full browser width with wide side gutters, 112px (px-28) on desktop
    // (used by the rich-text section; replaces the container's px-6).
    edge: "max-w-none px-6 md:px-12 lg:px-28",
};
/** Tone-aware text colours shared by section components. */
export function toneText(tone) {
    const onDark = tone === "dark" || tone === "gold";
    return {
        onDark,
        heading: onDark ? "text-white" : "text-text-primary",
        body: onDark ? "text-white/80" : "text-text-body",
        accent: "text-accent",
        border: onDark ? "border-white/15" : "border-border",
        card: onDark
            ? "bg-white/5 border border-white/10 backdrop-blur-sm"
            : "bg-white border border-border shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:border-accent/35",
    };
}
export default function CmsSection({ layout, children, className, defaultPadding = "py-16 md:py-24", bleed }) {
    const style = layout.padding
        ? { "--cms-pt": `${layout.padding[0]}px`, "--cms-pb": `${layout.padding[1]}px` }
        : undefined;
    const padding = layout.padding
        ? "pt-[calc(var(--cms-pt)*0.6)] pb-[calc(var(--cms-pb)*0.6)] md:pt-[var(--cms-pt)] md:pb-[var(--cms-pb)]"
        : defaultPadding;
    return (<section className={cn("relative overflow-x-clip", TONE_CLASSES[layout.tone], padding, className)} style={style}>
      {bleed ? (children) : (<CmsReveal motion={layout.motion} className={cn("mx-auto w-full px-6", WIDTH_CLASSES[layout.width])}>
          {children}
        </CmsReveal>)}
    </section>);
}
