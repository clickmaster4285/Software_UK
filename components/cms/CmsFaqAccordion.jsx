"use client";
// components/cms/CmsFaqAccordion.jsx — client accordion for CmsFaqSection.
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
export default function CmsFaqAccordion({ items, onDark, }) {
    return (<Accordion type="single" collapsible className="w-full">
      {items.map((faq, index) => (<AccordionItem key={index} value={`item-${index}`} className={cn("mb-3 rounded-xl border px-5 last:mb-0 transition-colors", onDark ? "border-white/15 bg-white/5" : "border-border bg-white hover:border-accent/35")}>
          <AccordionTrigger className="text-left font-heading text-base font-semibold hover:no-underline hover:text-accent py-5 transition-colors">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className={cn("font-body text-sm lg:text-base leading-relaxed pb-5 whitespace-pre-line", onDark ? "text-white/70" : "text-text-body")}>
            {faq.answer}
          </AccordionContent>
        </AccordionItem>))}
    </Accordion>);
}
