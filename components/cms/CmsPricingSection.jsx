// components/cms/CmsPricingSection.jsx
// ERP "pricing": package cards in the corporate/murree-packages style.
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import CmsSection, { toneText } from "./CmsSection";
import CmsSectionHeading from "./CmsSectionHeading";
import { CmsButton } from "./CmsButton";
export default function CmsPricingSection({ data, layout, }) {
    const t = toneText(layout.tone);
    const cols = data.items.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : data.items.length === 2 ? "md:grid-cols-2 max-w-4xl mx-auto" : "max-w-md mx-auto";
    return (<CmsSection layout={layout}>
      <CmsSectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} tone={layout.tone}/>
      <div className={cn("grid gap-6 md:gap-8 items-stretch", cols)}>
        {data.items.map((item, i) => (<div key={i} className={cn("relative flex flex-col rounded-xl p-8 transition-all duration-300", t.card, item.featured && "border-2 border-accent! shadow-xl shadow-accent/10")}>
            {item.featured && (<span className="absolute -top-3 right-6 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-white">
                Most popular
              </span>)}
            <h3 className={cn("font-heading font-semibold text-xl", t.heading)}>{item.name}</h3>
            {item.price && (<p className="mt-4">
                <span className={cn("font-heading font-bold text-3xl md:text-4xl", t.onDark ? "text-white" : "text-primary")}>{item.price}</span>
                {item.period && <span className={cn("ml-1 text-sm", t.body)}>{item.period}</span>}
              </p>)}
            {item.description && <p className={cn("mt-3 text-sm leading-relaxed", t.body)}>{item.description}</p>}
            {item.features.length > 0 && (<ul className={cn("mt-6 pt-6 border-t space-y-3 flex-1", t.onDark ? "border-white/10" : "border-border")}>
                {item.features.map((feature, f) => (<li key={f} className={cn("flex items-start gap-2 text-sm", t.body)}>
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden/>
                    {feature}
                  </li>))}
              </ul>)}
            {item.cta && (<div className="mt-8 [&>*]:w-full">
                <CmsButton cta={item.cta} tone={layout.tone} variant={item.featured ? "primary" : "secondary"}/>
              </div>)}
          </div>))}
      </div>
    </CmsSection>);
}
