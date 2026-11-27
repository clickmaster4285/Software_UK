'use client';

import { motion } from 'framer-motion';
import { Search, PenTool, Code2, ShieldCheck, Rocket, Wrench, Package, Puzzle } from 'lucide-react';
import { lifecycleSteps } from './homeContent';

const STEP_ICONS = [Search, PenTool, Code2, ShieldCheck, Rocket, Wrench];

export default function WhatWeDo() {
  return (
    <section className="relative py-24 bg-surface overflow-hidden">
      <div className="absolute top-0 right-0 w-[40%] h-[50%] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-[96vw] lg:max-w-[90vw] mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">
          {/* Left: explanation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-28"
          >
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-6">
              What a Software Development Company <span className="text-accent">Does for Your Business</span>
            </h2>
            <p className="font-body text-lg text-text-body leading-relaxed mb-8">
              A software development company plans, designs, builds, tests and maintains software made for a specific business. That covers customer portals, internal tools, mobile apps, SaaS products and integrations between existing systems.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border bg-white p-6">
                <div className="flex items-center gap-3 mb-3 text-text-muted">
                  <Package className="w-5 h-5" />
                  <span className="font-heading font-bold text-sm uppercase tracking-widest">Off-the-shelf</span>
                </div>
                <p className="font-body text-text-body">Off-the-shelf software makes you change how you work to fit it.</p>
              </div>
              <div className="rounded-2xl border-2 border-accent/40 bg-accent/5 p-6">
                <div className="flex items-center gap-3 mb-3 text-accent">
                  <Puzzle className="w-5 h-5" />
                  <span className="font-heading font-bold text-sm uppercase tracking-widest">Bespoke</span>
                </div>
                <p className="font-body text-text-body">Bespoke software is built around how your business already operates.</p>
              </div>
            </div>
          </motion.div>

          {/* Right: lifecycle */}
          <div>
            <p className="font-heading font-bold text-primary text-xl mb-8">
              In practice, a successful partner covers the whole software development lifecycle:
            </p>
            <ol className="relative space-y-5">
              <div className="absolute left-7 top-6 bottom-6 w-px bg-linear-to-b from-accent/60 via-border to-primary/30" aria-hidden="true" />
              {lifecycleSteps.map((step, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <motion.li
                    key={step.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    viewport={{ once: true }}
                    className="relative flex gap-5 items-start bg-white rounded-2xl border border-border p-5 pl-4 hover:border-accent/40 hover:shadow-lg transition-all"
                  >
                    <div className="relative z-10 w-14 h-14 shrink-0 rounded-xl bg-primary text-white flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-primary mb-1">{step.title}</h3>
                      <p className="font-body text-text-body leading-relaxed">{step.text}</p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
