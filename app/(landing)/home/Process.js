'use client';

import { motion } from 'framer-motion';
import { processSteps } from './homeContent';

export default function Process() {
  return (
    <section className="relative py-24 bg-primary overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[60%] bg-accent/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-[96vw] lg:max-w-[90vw] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-white tracking-tight">
            How We Work: <span className="text-accent-on-dark">Our Software Development Process</span>
          </h2>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/15 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <span className="w-12 h-12 shrink-0 rounded-full bg-accent text-white font-heading font-black text-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  {i + 1}
                </span>
                <h3 className="font-heading font-bold text-xl text-white">{step.title}</h3>
              </div>
              <p className="font-body text-gray-100 leading-relaxed">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
