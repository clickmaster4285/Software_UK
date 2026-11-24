// components/cms/CmsHero.jsx
// ERP "hero" in the Clickmasters hero style: navy primary band with the site's
// mesh glow and grid overlay, under the transparent site Navbar. With an image
// it is either a full-bleed photo (layout "background"/default) or a text +
// image split (layout "split"). Every hero is dark, so the Navbar's white
// links stay readable at the top of the page.
import Image from "next/image";
import { cn } from "@/lib/utils";
import CmsReveal from "./CmsReveal";
import { CmsButtons } from "./CmsButton";
import { DisplayHeading, Eyebrow } from "./CmsSectionHeading";
import { isExternal } from "./cmsContent";

function Atmosphere() {
    return (<>
      <div className="pointer-events-none absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-accent/25 blur-[120px]"/>
      <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-80 w-80 rounded-full bg-primary-light/40 blur-[120px]"/>
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }}/>
    </>);
}

export default function CmsHero({ data, layout }) {
    if (layout.layout === "split" && data.image)
        return <SplitHero data={data} layout={layout}/>;
    const hasImage = !!data.image;
    return (<section className={cn("relative isolate flex items-center overflow-hidden bg-primary", hasImage ? "min-h-[70vh] md:min-h-[80vh]" : "min-h-[50vh]")}>
      {hasImage ? (<>
          <Image src={data.image} alt={data.alt || data.heading} fill priority unoptimized={isExternal(data.image)} sizes="100vw" className="object-cover -z-20"/>
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary/95 via-primary/75 to-primary/30"/>
        </>) : (<Atmosphere />)}
      <CmsReveal motion={layout.motion} className="container relative w-full pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-3xl">
          {data.eyebrow && <Eyebrow text={data.eyebrow} tone="dark" className="mb-5"/>}
          <DisplayHeading as="h1" text={data.heading} tone="dark" className="text-4xl md:text-5xl lg:text-6xl"/>
          {data.description && (<p className="mt-6 font-body text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl">{data.description}</p>)}
          <CmsButtons primary={data.cta} secondary={data.secondaryCta} tone="dark" className="mt-10"/>
          {data.meta && <p className="mt-8 text-xs font-medium uppercase tracking-[0.08em] text-white/60">{data.meta}</p>}
        </div>
      </CmsReveal>
    </section>);
}

function SplitHero({ data, layout }) {
    return (<section className="relative isolate overflow-hidden bg-primary pt-32 pb-16 md:pt-40 md:pb-24">
      <Atmosphere />
      <CmsReveal motion={layout.motion} className="container">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            {data.eyebrow && <Eyebrow text={data.eyebrow} tone="dark" className="mb-5"/>}
            <DisplayHeading as="h1" text={data.heading} tone="dark" className="text-4xl md:text-5xl"/>
            {data.description && (<p className="mt-6 font-body text-lg text-white/80 leading-relaxed max-w-xl">{data.description}</p>)}
            {data.meta && <p className="mt-6 text-xs font-medium uppercase tracking-[0.08em] text-white/60">{data.meta}</p>}
            <CmsButtons primary={data.cta} secondary={data.secondaryCta} tone="dark" className="mt-10"/>
          </div>
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-white/10">
            <Image src={data.image} alt={data.alt || data.heading} fill priority unoptimized={isExternal(data.image)} sizes="(min-width: 768px) 45vw, 90vw" className="object-cover"/>
          </div>
        </div>
      </CmsReveal>
    </section>);
}
