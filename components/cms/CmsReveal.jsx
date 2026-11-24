// components/cms/CmsReveal.jsx
// Scroll reveal for ERP sections (settings.motion), in pure CSS
// (.cms-reveal in app/globals.css, scroll-driven animations). No JavaScript
// ever hides content: browsers without scroll-driven animations, users who
// prefer reduced motion, and the ERP Page Editing selectors all see the
// section as rendered on the server.
import { cn } from "@/lib/utils";

const KINDS = new Set(["fade-up", "fade", "zoom", "slide-in"]);

export default function CmsReveal({ motion: kind, className, children }) {
    return (<div className={cn(KINDS.has(kind) && `cms-reveal cms-reveal-${kind}`, className)}>
      {children}
    </div>);
}
