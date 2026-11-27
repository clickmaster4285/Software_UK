// components/cms/CmsButton.jsx
// ERP call-to-action links in the site's button styles (finalCta / hero
// buttons: accent pill with shadow, outlined secondary). Hrefs are already
// validated by safeHref.
import Link from "next/link";
import { cn } from "@/lib/utils";
import { isExternal } from "./cmsContent";
function classes(variant, tone) {
    const base = "inline-flex h-12 items-center justify-center rounded-xl px-8 text-sm font-semibold transition-all duration-300 w-full sm:w-auto text-center";
    const onDark = tone === "dark" || tone === "gold";
    if (variant === "primary")
        return cn(base, "bg-accent text-white hover:bg-accent-hover shadow-xl shadow-accent/20");
    return onDark
        ? cn(base, "border border-white/30 text-white hover:bg-white hover:text-primary")
        : cn(base, "border border-border bg-white text-primary hover:border-accent hover:text-accent");
}
export function CmsButton({ cta, variant = "primary", tone }) {
    const className = classes(variant, tone);
    if (isExternal(cta.link) || /^(mailto:|tel:)/i.test(cta.link)) {
        const newTab = isExternal(cta.link);
        return (<a href={cta.link} className={className} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {cta.text}
      </a>);
    }
    return (<Link href={cta.link} className={className}>
      {cta.text}
    </Link>);
}
export function CmsButtons({ primary, secondary, tone, align = "start", className, }) {
    if (!primary && !secondary)
        return null;
    return (<div className={cn("flex flex-col sm:flex-row gap-4", align === "center" ? "items-center justify-center" : "items-start", className)}>
      {primary && <CmsButton cta={primary} tone={tone}/>}
      {secondary && <CmsButton cta={secondary} variant="secondary" tone={tone}/>}
    </div>);
}
