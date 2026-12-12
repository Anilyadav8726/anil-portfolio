import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">05. Education</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Academic Foundation
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {portfolioData.education.map((edu) => (
              <article
                key={edu.id}
                className="rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-blue-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-mono text-blue-400 tabular-nums">
                      {edu.period}
                    </p>
                    <GraduationCap className="h-5 w-5 text-violet-400 shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-200">
                    {edu.field}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/70 space-y-1 text-sm text-slate-400">
                  <p className="font-medium text-slate-300">{edu.institution}</p>
                  <p>
                    {edu.affiliation ? `${edu.affiliation} · ` : ''}
                    {edu.location}
                    {edu.grade ? ` · ${edu.grade}` : ''}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
