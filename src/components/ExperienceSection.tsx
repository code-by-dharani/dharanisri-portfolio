import { motion } from 'framer-motion';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';
import { experiences } from '../data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-slate-50 dark:bg-[#06070d] border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-sky-400">Experience</p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Training and professional experience.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Verified timeline entries maintained cleanly in{' '}
            <code className="font-mono text-xs text-violet-700 dark:text-violet-300">
              src/data/experience.ts
            </code>
            . Additional details and future internships can be appended directly as they are
            completed.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {experiences.map((exp) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1120] p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-violet-700 dark:text-violet-400">
                    {exp.statusLabel}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <Briefcase className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
                    {exp.organization}
                  </p>
                </div>

                <p className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap shrink-0">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  {exp.duration}
                </p>
              </div>

              {(exp.responsibilities.length > 0 ||
                exp.technologies.length > 0 ||
                exp.mentorDetails ||
                exp.learningOutcomes.length > 0 ||
                exp.achievements.length > 0) ? (
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-700 dark:text-slate-300">
                  {exp.responsibilities.length > 0 && (
                    <div>
                      <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-2">
                        Responsibilities
                      </h4>
                      <ul className="list-disc pl-5 space-y-1.5">
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.learningOutcomes.length > 0 && (
                    <div>
                      <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-2">
                        Learning Outcomes
                      </h4>
                      <ul className="list-disc pl-5 space-y-1.5">
                        {exp.learningOutcomes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.technologies.length > 0 && (
                    <div>
                      <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-2">
                        Technologies
                      </h4>
                      <p>{exp.technologies.join(' · ')}</p>
                    </div>
                  )}

                  {exp.achievements.length > 0 && (
                    <div>
                      <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-2">
                        Achievements
                      </h4>
                      <ul className="list-disc pl-5 space-y-1.5">
                        {exp.achievements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.mentorDetails && (
                    <div>
                      <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-1">
                        Mentor Details
                      </h4>
                      <p>{exp.mentorDetails}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
                  Responsibilities, technologies, mentor details, learning outcomes, achievements,
                  and supporting certificate links are intentionally left editable in{' '}
                  <code className="font-mono text-xs text-violet-700 dark:text-violet-300">
                    src/data/experience.ts
                  </code>{' '}
                  so only confirmed details are published.
                </p>
              )}

              {exp.certificateUrl && (
                <div className="mt-5">
                  <a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-sky-400 hover:underline"
                  >
                    View Supporting Certificate
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
