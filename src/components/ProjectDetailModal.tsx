import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Info, Lock, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090d19] shadow-2xl"
          >
            {/* Sticky modal top bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#090d19]/95 backdrop-blur-md px-6 py-4">
              <div className="min-w-0">
                <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  Project {project.number} · {project.primaryCategory} · {project.status}
                </p>
                <h2
                  id="project-detail-title"
                  className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white truncate"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Visual schematic preview + primary links */}
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <ProjectArtwork visualKey={project.visualKey} title={project.title} />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:from-violet-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0"
                  >
                    Open Live Application
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0c1120] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    {project.repoVisibility === 'Private' ? (
                      <Lock className="h-4 w-4" />
                    ) : (
                      <Github className="h-4 w-4" />
                    )}
                    {project.repoVisibility === 'Private'
                      ? 'Repository (Private)'
                      : 'View GitHub Repository'}
                  </a>
                )}
              </div>

              {project.note && (
                <div className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0c1120] p-4 text-sm text-slate-700 dark:text-slate-300">
                  <Info className="h-4 w-4 mt-0.5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <p>{project.note}</p>
                </div>
              )}

              {/* Problem / Objective / Solution */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div>
                  <h3 className="font-display text-sm font-semibold text-violet-700 dark:text-violet-400">
                    Problem Statement
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.problemStatement}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-sky-700 dark:text-sky-400">
                    Objective
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.objective}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    Proposed Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              {/* Architecture Diagram */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Architecture Diagram
                </h3>
                <div className="mt-4 flex flex-col sm:flex-row sm:items-stretch gap-3">
                  {project.architecture.map((node, index) => (
                    <div key={node.label} className="flex flex-1 items-center gap-3">
                      <div className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1120] p-4 h-full">
                        <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          0{index + 1}
                        </p>
                        <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                          {node.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {node.sublabel}
                        </p>
                      </div>
                      {index < project.architecture.length - 1 && (
                        <ArrowRight
                          aria-hidden="true"
                          className="hidden sm:block h-4 w-4 shrink-0 text-violet-500 dark:text-sky-400"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Workflow Diagram */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Workflow
                </h3>
                <ol className="mt-4 space-y-3">
                  {project.workflow.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <span className="font-mono tabular-nums text-xs font-medium text-violet-700 dark:text-sky-400 mt-0.5 w-6 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Implemented Features & Technology Stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Documented Features
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                    {project.implementedFeatures.map((feat) => (
                      <li key={feat} className="leading-relaxed">
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Technology Stack
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.technologies.join(' · ')}
                  </p>
                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    Categories: {project.categories.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Challenges, Outcomes, Future Improvements */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Challenges
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-400 list-disc pl-4">
                    {project.challenges.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Learning Outcomes
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-400 list-disc pl-4">
                    {project.learningOutcomes.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Future Improvements
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-400 list-disc pl-4">
                    {project.futureImprovements.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
