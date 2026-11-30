'use client';

import { motion } from 'framer-motion';
import { PoundSterling } from 'lucide-react';
import { startingPrices, costDrivers } from './homeContent';

export default function AffordablePricing() {
  return (
    <section id="starting-prices" className="relative py-24 bg-white overflow-hidden scroll-mt-24">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-200 h-200 bg-accent/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-[96vw] lg:max-w-[90vw] mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-14">
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-6">
            Affordable Software Development <span className="text-accent">Company in the UK</span>
          </h2>
          <p className="font-body text-lg text-text-body leading-relaxed">
            Clickmasters is an affordable software development company UK businesses turn to for clear starting prices. Software development costs vary significantly depending on project scope, complexity, integrations, security requirements and delivery approach. Clickmasters&apos; indicative starting prices are listed below. A tailored estimate depends on your specific requirements.
          </p>
        </div>

        {/* Starting prices table */}
        <div className="max-w-4xl mx-auto mb-6 rounded-[2rem] border border-border overflow-hidden shadow-xl bg-white">
          <table className="w-full text-left font-body">
            <caption className="bg-primary text-white font-heading font-bold text-lg px-6 md:px-8 py-5 text-left">
              Clickmasters software development starting prices
            </caption>
            <thead className="bg-surface">
              <tr>
                <th scope="col" className="px-6 md:px-8 py-4 text-sm uppercase tracking-widest text-text-muted font-bold">Service</th>
                <th scope="col" className="px-6 md:px-8 py-4 text-sm uppercase tracking-widest text-text-muted font-bold text-right">Starting Price</th>
              </tr>
            </thead>
            <tbody>
              {startingPrices.map((row) => (
                <tr key={row.service} className="border-t border-border hover:bg-accent/5 transition-colors">
                  <th scope="row" className="px-6 md:px-8 py-5 font-heading font-bold text-primary text-lg">{row.service}</th>
                  <td className="px-6 md:px-8 py-5 text-right">
                    <span className="text-text-muted text-sm mr-2">From</span>
                    <span className="font-heading font-black text-2xl text-accent">{row.price}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-4xl mx-auto text-center font-body text-sm text-text-muted mb-20">
          These are Clickmasters&apos; stated starting prices. They are not final project quotations.
        </p>

        {/* Cost drivers */}
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          <div>
            <h3 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-5">What drives the cost?</h3>
            <p className="font-body text-text-body leading-relaxed mb-5">
              The cost is driven by factors such as the number of user roles and workflows, required integrations, compliance and security needs, the choice of platforms (whether web only or including iOS and Android), data migration, and the location and seniority of the team.
            </p>
            <p className="font-body text-text-body leading-relaxed">
              There is no reliable universal price for custom software because two projects described as a web application or mobile app can involve very different technical requirements. A straightforward application with a limited number of functions is fundamentally different from a multi-user enterprise platform involving complex integrations, sensitive information and extensive administrative functionality.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {costDrivers.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-surface/50 p-6 hover:border-accent/40 hover:bg-white transition-all"
              >
                <PoundSterling className="w-5 h-5 text-accent mb-3" />
                <h4 className="font-heading font-bold text-primary mb-2">{d.title}</h4>
                <p className="font-body text-sm text-text-body leading-relaxed">{d.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
