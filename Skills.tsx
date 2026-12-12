import { useState } from 'react';
import { motion } from 'motion/react';
import { portfolioData, type SkillGroup } from '../data/portfolioData';

type SkillFilter = 'All' | SkillGroup['category'];

const FILTER_OPTIONS: SkillFilter[] = [
  'All',
  'Programming & Web',
  'AI & Data',
  'Cloud & DevOps',
  'Security & Tools',
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const visibleGroups =
    activeFilter === 'All'
      ? portfolioData.skillGroups
      : portfolioData.skillGroups.filter((group) => group.category === activeFilter);

  return (
    <section id="skills" className="border-b border-slate-800/70 py-16 sm:py-20 bg-[#070B16]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-blue-400">02. Technical Skills</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Tools, Languages &amp; Engineering Stack
              </h2>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/80 bg-[#0B1020] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option)}
                    className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="group rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 transition-colors duration-200 hover:border-blue-500/40"
              >
                <p className="text-xs font-medium text-blue-400">{group.category}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {group.title}
                </h3>

                <ul className="mt-5 divide-y divide-slate-800/60">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="py-2 first:pt-0 last:pb-0 text-sm text-slate-300 flex items-center justify-between"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
