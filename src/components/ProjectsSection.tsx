import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-slate-50 dark:bg-[#06070d] border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-700 dark:text-sky-400">
              Featured Projects
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Software, computer vision, and systems research.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Every project documents its real implementation status, repository visibility, and
              verified technology stack. Select any card to view its architecture and workflow.
            </p>
          </div>
          <p className="text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            Showing {filteredProjects.length} of {projects.length}
          </p>
        </div>

        {/* Interactive category filter controls */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4"
        >
          {projectCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-white dark:bg-[#0c1120] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-500/60'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.03, 0.18),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1120] hover:border-violet-400/80 dark:hover:border-violet-500/60 transition-colors"
            >
              {/* Thumbnail schematic (click to inspect details) */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="block w-full text-left overflow-hidden focus-visible:outline-offset-[-2px] cursor-pointer"
              >
                <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                  <ProjectArtwork visualKey={project.visualKey} title={project.title} />
                </div>
              </button>

              <div className="flex flex-1 flex-col p-6">
                {/* Clean unboxed metadata kicker */}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">
                    {project.number} · {project.primaryCategory}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left hover:text-violet-700 dark:hover:text-violet-300 transition-colors cursor-pointer"
                  >
                    {project.shortTitle}
                  </button>
                </h3>

                {/* Status line as unboxed text */}
                <p
                  className={`mt-1.5 text-xs font-medium ${
                    project.status === 'Live Application'
                      ? 'text-sky-700 dark:text-sky-300'
                      : project.status === 'In Development'
                        ? 'text-amber-700 dark:text-amber-300'
                        : 'text-violet-700 dark:text-violet-300'
                  }`}
                >
                  Status: {project.status}
                  {project.repoVisibility === 'Private' && (
                    <span className="ml-1.5 inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-normal">
                      · <Lock className="h-3 w-3" /> Private Repo
                    </span>
                  )}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                  {project.summary}
                </p>

                {/* Unboxed tech stack text separated with middle dots */}
                <p className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {project.technologies.slice(0, 5).join(' · ')}
                  {project.technologies.length > 5 && ` · +${project.technologies.length - 5} more`}
                </p>

                {/* Card actions */}
                <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-700 dark:hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 dark:border-sky-500/40 bg-sky-50 dark:bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-800 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-500/20 transition-colors whitespace-nowrap shrink-0"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap shrink-0 ml-auto"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {project.repoVisibility === 'Private' ? 'Repo (Private)' : 'GitHub'}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
