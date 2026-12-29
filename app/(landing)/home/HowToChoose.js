'use client';

import { motion } from 'framer-motion';
import { chooseCriteria } from './homeContent';

export default function HowToChoose() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-[96vw] lg:max-w-[90vw] mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-6">
            How to Choose the Right <span className="text-accent">Software Development Company</span>
          </h2>
          <p className="font-body text-lg text-text-body leading-relaxed">
            Choosing between software development companies in UK requires more consideration than comparing the number of services listed on a website. The company should understand the project, explain technical decisions clearly and establish realistic expectations about delivery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {chooseCriteria.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="group relative rounded-[2rem] border border-border bg-surface/40 p-8 md:p-10 hover:bg-white hover:border-accent/40 hover:shadow-xl transition-all duration-500"
            >
              <span className="block font-heading font-black text-5xl text-accent/20 group-hover:text-accent/40 transition-colors mb-4">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-heading font-bold text-2xl text-primary mb-4">{item.title}</h3>
              <p className="font-body text-text-body leading-relaxed">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
