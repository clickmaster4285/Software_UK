"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ProjectResultCard({ project }) {
  const { name, category, description, image, imageAlt, highlights, modules } = project;
  const cardImageRef = useRef(null);
  const [fullImage, setFullImage] = useState(image);

  // Pictures uploaded in the ERP are swapped into the card's <img> in the browser
  // (ErpPageEdits sets src and drops srcset), so `image` may not be what is shown.
  // Open whatever picture this card is displaying.
  const handleOpenChange = (open) => {
    if (!open) return;
    const cardImage = cardImageRef.current;
    const replaced = cardImage && !cardImage.hasAttribute("srcset");
    setFullImage((replaced && cardImage.getAttribute("src")) || image);
  };

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <article className="flex h-full flex-col rounded-3xl border border-accent/30 bg-night-card/70 p-5 backdrop-blur-sm transition-colors hover:border-accent/60 sm:p-7">
        <DialogTrigger
          aria-label={`Open full ${name} screenshot`}
          className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-accent/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
        >
          <Image
            ref={cardImageRef}
            src={image}
            alt={imageAlt}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </DialogTrigger>

        <div className="mt-6 text-center">
          <span className="inline-block rounded-full border border-accent px-4 py-1 font-body text-xs font-semibold text-accent-on-dark">
            {category}
          </span>
          <h2 className="mt-4 font-heading text-2xl font-bold text-white md:text-3xl">{name}</h2>
          <p className="mt-2 font-body text-white/70">{description}</p>
        </div>

        <dl className="mt-6 grid grid-cols-3 divide-x divide-accent/30 rounded-2xl border border-accent/30 bg-accent/5 py-4 text-center">
          {highlights.map((item) => (
            <div key={item.value} className="flex flex-col justify-center px-2">
              <dt className="font-heading text-sm font-bold text-white sm:text-lg">{item.value}</dt>
              <dd className="mt-1 font-body text-xs text-white/70 sm:text-sm">{item.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 mb-7">
          <h3 className="font-heading text-sm font-semibold text-accent-on-dark">Modules delivered</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {modules.map((module) => (
              <li
                key={module}
                className="rounded-lg border border-accent/20 bg-accent/10 px-3 py-1.5 font-body text-sm text-white/85"
              >
                {module}
              </li>
            ))}
          </ul>
        </div>

        <DialogTrigger className="mt-auto w-full cursor-pointer rounded-xl bg-accent px-6 py-4 font-body font-bold text-white shadow-xl shadow-accent/20 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark">
          View project screenshot <span aria-hidden="true">↗</span>
        </DialogTrigger>
      </article>

      <DialogContent
        showCloseButton={false}
        className="border border-accent/30 bg-night p-4 text-white ring-0 sm:max-w-[min(94vw,1400px)]"
      >
        <div className="flex items-center justify-between gap-4">
          <DialogTitle className="text-lg font-bold text-white">{name}</DialogTitle>
          <DialogClose
            aria-label="Close screenshot"
            className="cursor-pointer rounded-lg bg-accent p-2 text-white hover:brightness-110"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </DialogClose>
        </div>
        <DialogDescription className="sr-only">Full screenshot of {name}</DialogDescription>
        <div className="relative h-[75vh] w-full">
          <Image src={fullImage} alt={imageAlt} fill unoptimized className="rounded-lg object-contain" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
