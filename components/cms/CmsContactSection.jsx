// components/cms/CmsContactSection.jsx
// ERP "contact": contact details from the ERP. ERP form actions are not
// rendered: the button always leads to the site's own /contact page.
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import CmsSection, { toneText } from "./CmsSection";
import CmsSectionHeading from "./CmsSectionHeading";
import { CmsButton } from "./CmsButton";
import { isExternal } from "./cmsContent";
const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i;
export default function CmsContactSection({ data, layout }) {
    const t = toneText(layout.tone);
    const email = data.email && EMAIL.test(data.email) ? data.email : "";
    const phoneDigits = (data.phone ?? "").replace(/[^\d+]/g, "");
    const rows = [
        email && { icon: Mail, label: email, href: `mailto:${email}` },
        data.phone && { icon: Phone, label: data.phone, href: phoneDigits.length >= 7 ? `tel:${phoneDigits}` : "" },
        data.address && { icon: MapPin, label: data.address, href: "" },
    ].filter(Boolean);
    return (<CmsSection layout={layout}>
      <div className={cn("grid gap-10 md:gap-16 items-center", data.image && "md:grid-cols-2")}>
        <div className={cn(!data.image && "mx-auto max-w-2xl text-center")}>
          <CmsSectionHeading heading={data.heading} description={data.description} tone={layout.tone} align={data.image ? "left" : "center"}/>
          {rows.length > 0 && (<ul className={cn("space-y-4", !data.image && "inline-block text-left")}>
              {rows.map(({ icon: Icon, label, href }) => (<li key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-accent text-white">
                    <Icon className="h-4 w-4" aria-hidden/>
                  </span>
                  {href ? (<a href={href} className={cn("pt-1.5 text-sm md:text-base hover:text-accent transition-colors", t.heading)}>
                      {label}
                    </a>) : (<span className={cn("pt-1.5 text-sm md:text-base whitespace-pre-line", t.heading)}>{label}</span>)}
                </li>))}
            </ul>)}
          {data.buttonLabel && (<div className={cn("mt-10", !data.image && "flex justify-center")}>
              <CmsButton cta={{ text: data.buttonLabel, link: "/contact" }} tone={layout.tone}/>
            </div>)}
        </div>
        {data.image && (<div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image src={data.image} alt={data.heading || "Clickmasters"} fill unoptimized={isExternal(data.image)} sizes="(min-width: 768px) 45vw, 90vw" className="object-cover"/>
          </div>)}
      </div>
    </CmsSection>);
}
