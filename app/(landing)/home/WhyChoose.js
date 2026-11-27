'use client';

import { motion } from 'framer-motion';
import { Target, Puzzle, KeyRound, MessagesSquare, TrendingUp, LifeBuoy } from 'lucide-react';
import { whyChoose } from './homeContent';

const ICONS = { Target, Puzzle, KeyRound, MessagesSquare, TrendingUp, LifeBuoy };

export default function WhyChoose() {
  return (
    <section className="relative py-24 bg-surface overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[45%] h-[50%] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-[96vw] lg:max-w-[90vw] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight">
            Why Choose <span className="text-accent">Clickmasters?</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoose.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07 }}
                viewport={{ once: true }}
                className="group p-8 rounded-[2rem] bg-white border border-border hover:border-accent/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-500">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-bold text-xl text-primary mb-3">{item.title}</h3>
                <p className="font-body text-text-body leading-relaxed">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
