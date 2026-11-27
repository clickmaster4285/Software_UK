'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Server, CheckCircle2 } from 'lucide-react';
import { technologies, securityControls } from './homeContent';

export default function TechSecurity() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-[96vw] lg:max-w-[90vw] mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-8">
            Technology <span className="text-accent">&amp; Security</span>
          </h2>
          <p className="font-body text-text-body text-lg mb-6">Technologies we use:</p>
          <ul className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {technologies.map((tech) => (
              <li
                key={tech}
                className="px-5 py-2 rounded-full border border-border bg-surface font-body font-bold text-primary text-sm hover:border-accent hover:text-accent transition-colors"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] bg-primary text-white p-8 md:p-10"
          >
            <ShieldCheck className="w-10 h-10 text-accent mb-6" />
            <h3 className="font-heading font-bold text-2xl mb-4">Security is built in from the start</h3>
            <p className="font-body text-white/80 leading-relaxed mb-6">
              We design for UK GDPR and the Data Protection Act 2018, with data protection by design, role-based access, encryption in transit and at rest, audit logs, and data retention and deletion rules. We conduct tests against the OWASP Top 10 before launch and ensure that our design and testing meet the WCAG 2.2 AA standards as a standard practice.
            </p>
            <ul className="space-y-2">
              {securityControls.map((c) => (
                <li key={c} className="flex items-start gap-2 font-body text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" /> {c}
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-border bg-surface/50 p-8 md:p-10"
          >
            <Lock className="w-10 h-10 text-accent mb-6" />
            <h3 className="font-heading font-bold text-2xl text-primary mb-4">Data protection by design</h3>
            <p className="font-body text-text-body leading-relaxed">
              Data protection by design means considering privacy and personal information requirements when planning and developing a system, then continuing to address them throughout its lifecycle. This includes understanding what personal information the system processes, why it is needed, the risks involved, and the technical and organisational safeguards required. We limit data collection to what is necessary, control access to personal information, and establish appropriate retention and deletion arrangements.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-border bg-surface/50 p-8 md:p-10"
          >
            <Server className="w-10 h-10 text-accent mb-6" />
            <h3 className="font-heading font-bold text-2xl text-primary mb-4">UK hosting &amp; shared responsibility</h3>
            <p className="font-body text-text-body leading-relaxed">
              Where required, we can configure hosting in suitable UK cloud regions, subject to the selected architecture and service configuration. Any transfer outside the UK is documented and covered by appropriate safeguards. The development agreement establishes which security responsibilities belong to the software provider and which remain with the business operating the application.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
