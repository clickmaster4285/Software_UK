'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { selectedWork } from './homeContent';

export default function SelectedWork() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-[96vw] lg:max-w-[90vw] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight">
            Selected <span className="text-accent">Work</span>
          </h2>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 font-body font-bold text-accent hover:text-accent-hover transition-colors"
          >
            Explore all case studies <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {selectedWork.map((work, i) => (
            <motion.div
              key={work.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
            >
              <Link
                href={work.href}
                className="group relative flex flex-col h-full rounded-[2rem] bg-primary p-8 md:p-10 overflow-hidden text-white hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500"
              >
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-[90px] group-hover:bg-accent/30 transition-colors pointer-events-none" />
                <div className="relative z-10 flex items-center justify-between mb-8">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-widest">
                    {work.sector}
                  </span>
                  <ArrowUpRight className="w-6 h-6 text-accent group-hover:rotate-45 transition-transform duration-300" />
                </div>
                <h3 className="relative z-10 font-heading font-bold text-2xl md:text-3xl mb-2">{work.title}</h3>
                <p className="relative z-10 font-body text-accent font-bold mb-4">{work.client}</p>
                <p className="relative z-10 font-body text-white/80 leading-relaxed">{work.text}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
