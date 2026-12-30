import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-white dark:bg-[#090d19] border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-400">
            Technical Skills
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Languages, frameworks, and research foundations.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Grouped by engineering domain using only demonstrated technologies across coursework,
            repositories, and ongoing research.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col"
            >
              <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-500">
                {String(idx + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {category.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {category.description}
              </p>
              <p className="mt-4 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                {category.items.join(' · ')}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
