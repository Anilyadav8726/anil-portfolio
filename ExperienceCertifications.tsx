import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ExperienceCertifications() {
  return (
    <section id="experience" className="border-b border-slate-800/70 py-16 sm:py-20 bg-[#070B16]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">
              04. Certifications &amp; Practical Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Industry Simulations &amp; Machine Learning Credentials
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {portfolioData.certifications.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 transition-colors duration-200 hover:border-blue-500/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-mono text-slate-400 tabular-nums">
                      <span className="text-blue-400">{cert.issuer}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                      <span>{cert.date}</span>
                    </p>
                    <Award className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-white leading-snug">
                    {cert.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {cert.credentialType}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-800/70 pt-4 text-sm leading-relaxed text-slate-300">
                    {cert.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-blue-400 pt-1 shrink-0">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
