import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">01. About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Bridging Machine Learning, Data Analytics, and Software Engineering
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Bio Narrative */}
            <div className="lg:col-span-6 space-y-5 text-base leading-relaxed text-slate-300">
              {portfolioData.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">Languages</h3>
                  <p className="mt-1.5 text-sm text-slate-400">
                    {portfolioData.about.languages.join(' · ')}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Personal Interests</h3>
                  <p className="mt-1.5 text-sm text-slate-400">
                    {portfolioData.about.interests.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Focus Areas & Soft Skills */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Core Technical Focus
                </h3>
                <ul className="mt-5 divide-y divide-slate-800/70">
                  {portfolioData.about.highlights.map((item, idx) => (
                    <li key={idx} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 text-sm text-slate-300">
                      <span className="font-mono text-xs text-blue-400 pt-0.5 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80">
                <h3 className="text-sm font-semibold text-white">Engineering Mindset</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {portfolioData.about.softSkills.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
