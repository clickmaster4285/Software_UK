'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Code2, Globe2, Smartphone, BrainCircuit, Cloud, Database, Palette, ChartNetwork, ScanEye, ShieldCheck,
  ClipboardCheck, Layers, Phone, Mail,
} from 'lucide-react';
import { homeServices, CONTACT } from './homeContent';

const ICONS = {
  Code2, Globe2, Smartphone, BrainCircuit, Cloud, Database, Palette, ChartNetwork, ScanEye, ShieldCheck, ClipboardCheck,
  Layers,
};

function ServiceCard({ service, index }) {
  const Icon = ICONS[service.icon] || Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: (index % 3) * 0.08 }}
      viewport={{ once: true }}
      className={`group relative flex flex-col rounded-[2rem] border border-border bg-white/70 backdrop-blur-xl p-8 overflow-hidden transition-all duration-500 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-1`}
    >
      <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-accent/10 blur-[80px] opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500">
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-primary mb-4 tracking-tight">{service.title}</h3>
        <p className="font-body text-text-body leading-relaxed mb-8 grow">{service.description}</p>
        <Link
          href={service.href}
          className="inline-flex items-center gap-2 self-start font-body font-bold text-accent hover:text-accent-hover transition-colors"
        >
          Explore {service.title}
          <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
        </Link>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-background overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="relative w-full px-6 max-w-[96vw] lg:max-w-[90vw] mx-auto">
        <div className="text-center flex flex-col items-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary tracking-tight">
            Our Software Development <span className="text-accent">Services</span>
          </h2>
          <p className="mt-6 text-lg max-w-3xl text-text-body font-body">
            Clickmasters provides software development services UK companies trust, from custom business software to AI-powered tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {homeServices.map((service, i) => (
            <ServiceCard key={service.key} service={service} index={i} />
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] bg-primary text-white p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl shadow-primary/20">
          <p className="font-heading text-xl md:text-2xl font-bold text-center lg:text-left">
            Ready to discuss your project? <span className="text-accent-on-dark">Book a free 30-minute discovery call.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent rounded-xl font-body font-bold hover:bg-accent-hover transition-colors">
              <Phone className="w-5 h-5" /> Call {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/30 rounded-xl font-body font-bold hover:bg-white/10 transition-colors">
              <Mail className="w-5 h-5" /> Email us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
