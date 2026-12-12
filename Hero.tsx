import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Eye, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProfileAvatarPlaceholder } from './ProfileAvatarPlaceholder';

interface HeroProps {
  onOpenResumePreview: () => void;
}

export function Hero({ onOpenResumePreview }: HeroProps) {
  const roles = portfolioData.personal.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayedText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 38 : 65;
      timeoutId = window.setTimeout(() => {
        const nextText = isDeleting
          ? currentRole.slice(0, displayedText.length - 1)
          : currentRole.slice(0, displayedText.length + 1);
        setDisplayedText(nextText);
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern"
    >
      {/* Subtle electric blue & violet atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/6 h-[340px] w-[340px] rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Split-screen Hero Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Primary Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-blue-400">
              B.Tech CSE (AI &amp; ML) <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
              <span className="text-slate-300">{portfolioData.personal.location}</span>
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] text-balance">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                {portfolioData.personal.name}
              </span>
            </h1>

            {/* Typing role animation + clear role subtitle */}
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-base sm:text-lg text-slate-100 min-h-[1.75rem]">
                <span className="text-blue-400" aria-hidden="true">&gt;</span>
                <span aria-live="polite">{displayedText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-5 w-[2px] bg-blue-400 animate-pulse"
                />
              </div>
              <p className="text-sm font-medium text-slate-400">
                {portfolioData.personal.tagline}
              </p>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
              {portfolioData.personal.intro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={portfolioData.personal.resumePdfUrl}
                download={portfolioData.personal.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B1020] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-blue-500/60 hover:bg-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>Preview PDF</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-6 pt-6 border-t border-slate-800/70">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                aria-label="Anil Kumar Yadav on GitHub"
              >
                <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>github.com/Anilyadav8726</span>
              </a>

              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                aria-label="Anil Kumar Yadav on LinkedIn"
              >
                <Linkedin className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <ProfileAvatarPlaceholder />
          </motion.div>
        </div>

        {/* Full-Width Key Highlights Strip below the Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-4">
          {portfolioData.heroMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="text-xs font-medium text-slate-400">{metric.label}</p>
              <p className="font-display text-base sm:text-lg font-semibold text-white tabular-nums">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
