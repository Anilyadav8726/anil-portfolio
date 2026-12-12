import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

type ProjectFilter = 'All' | ProjectItem['category'];

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Voice & NLP',
  'Computer Vision',
  'AI & ML',
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-blue-400">03. Projects</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Applied AI, Computer Vision &amp; Python Builds
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/80 bg-[#0B1020] p-1"
            >
              {PROJECT_FILTERS.map((option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(option)}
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
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0B1020] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <ProjectVisual type={project.visualType} title={project.title} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-mono text-slate-400 tabular-nums">
                      <span className="text-blue-400">{project.category}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                      <span>{project.roleType}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                      <span>{project.period}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-white leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>

                    <p className="mt-4 pt-4 border-t border-slate-800/70 font-mono text-xs leading-relaxed text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-blue-500/60 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1020] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 px-6 py-5">
              <div>
                <p className="text-xs font-mono text-slate-400 tabular-nums">
                  <span className="text-blue-400">{selectedProject.category}</span>
                  <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                  <span>{selectedProject.roleType}</span>
                  <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                  <span>{selectedProject.period}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm leading-relaxed text-slate-300">
                {selectedProject.summary}
              </p>

              <div>
                <h4 className="text-sm font-semibold text-white">Key Implementation Details</h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {selectedProject.highlights.map((point, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-blue-400 pt-0.5 shrink-0">
                        0{index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <h4 className="text-xs font-medium text-slate-400">Technologies Used</h4>
                <p className="mt-1.5 font-mono text-xs text-slate-200">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View Repository on GitHub</span>
                </a>
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:border-blue-500/60 transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
