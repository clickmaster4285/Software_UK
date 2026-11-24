// components/cms/CmsCtaSection.jsx
// ERP "cta": the ReserveSection band (sand background, centred Cormorant
// heading). ERP buttons link where the ERP says; they never replace the
// site's own booking buttons or tracking.
import CmsSection, { toneText } from "./CmsSection";
import { DisplayHeading, Eyebrow } from "./CmsSectionHeading";
import { CmsButtons } from "./CmsButton";
export default function CmsCtaSection({ data, layout }) {
    const t = toneText(layout.tone);
    return (<CmsSection layout={{ ...layout, width: "wide" }} defaultPadding="py-20 md:py-28">
      {t.onDark && (<>
          <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }}/>
          <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl"/>
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-white/5 blur-3xl"/>
        </>)}
      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          {data.eyebrow && <Eyebrow text={data.eyebrow} tone={layout.tone} className="mb-6"/>}
          <DisplayHeading text={data.heading} tone={layout.tone} className="text-4xl md:text-5xl"/>
          {data.description && (<p className={`mt-6 font-body text-lg md:text-xl max-w-xl leading-relaxed ${t.onDark ? "text-white/80" : t.body}`}>{data.description}</p>)}
        </div>
        <CmsButtons primary={data.cta} secondary={data.secondaryCta} tone={layout.tone} className="lg:justify-end"/>
      </div>
    </CmsSection>);
}
