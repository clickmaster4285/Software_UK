'use client';

import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin, Globe, Building2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { CONTACT } from "./homeContent";

export default function FinalCTA() {
  const details = [
    { icon: Building2, label: "Company", value: "Clickmasters" },
    { icon: MapPin, label: "Location", value: CONTACT.location },
    { icon: Globe, label: "Website", value: CONTACT.website, href: CONTACT.website },
    { icon: Phone, label: "Telephone", value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-primary">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], x: [0, 100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0], x: [0, -100, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-white/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-[96vw] lg:max-w-[90vw] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div className="text-center lg:text-left">
            <h2 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6 tracking-tight">
              Ready to Talk About <span className="text-accent">Your Project?</span>
            </h2>
            <p className="text-white/80 font-body text-lg md:text-xl leading-relaxed mb-10">
              Tell us what you are trying to fix, whether that is a slow manual process, an ageing system or a product idea. You will get a straight answer on whether bespoke software is the right fit, a rough budget range in GBP, and what we would do first. There is no obligation and no hard sell.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center lg:items-start justify-center lg:justify-start gap-4">
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-heading font-bold rounded-2xl overflow-hidden shadow-2xl shadow-accent/20 hover:-translate-y-1 transition-all"
              >
                <span>Book a free discovery call</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-500" />
              </Link>
              <a
                href={`mailto:${CONTACT.email}?subject=Project%20brief`}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 text-white font-heading font-bold rounded-2xl border border-white/15 hover:bg-white/10 transition-all"
              >
                <Mail className="w-5 h-5" /> Email us your brief
              </a>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 text-white font-heading font-bold rounded-2xl border border-white/15 hover:bg-white/10 transition-all"
              >
                <Phone className="w-5 h-5" /> Call {CONTACT.phoneDisplay}
              </a>
            </div>

            <p className="mt-10 flex items-start justify-center lg:justify-start gap-2 text-white/70 font-body">
              <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              No obligation, no hard sell. If off-the-shelf software would serve you better, we will let you know.
            </p>
          </div>

          <address className="not-italic bg-white/5 backdrop-blur-sm border border-white/10 rounded-[2rem] p-8 space-y-5">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-white/50 font-body text-xs uppercase tracking-widest mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="text-white font-body font-bold break-all hover:text-accent transition-colors">{value}</a>
                  ) : (
                    <div className="text-white font-body font-bold">{value}</div>
                  )}
                </div>
              </div>
            ))}
          </address>
        </div>
      </div>
    </section>
  );
}
