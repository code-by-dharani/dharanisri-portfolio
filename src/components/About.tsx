import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationTimeline } from '../data/education';
import { profile } from '../data/profile';
import { resolveAsset } from '../utils/assets';

export function About() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const portraitUrl = resolveAsset(profile.photoPath);

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-white dark:bg-[#090d19] border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-400">About Me</p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Bridging computer science research with practical software engineering.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Small real portrait + academic profile card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1120] p-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 rounded-2xl p-[1.5px] portrait-ring">
                  <div className="h-full w-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-slate-200 dark:bg-slate-900">
                    {!photoFailed ? (
                      <img
                        src={portraitUrl}
                        alt={profile.photoAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-xl font-bold text-violet-400">
                        DD
                      </div>
                    )}
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
                    {profile.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {profile.departmentWording}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 pt-5 border-t border-slate-200 dark:border-slate-800 text-sm">
                <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                  <GraduationCap className="h-4 w-4 mt-0.5 shrink-0 text-violet-600 dark:text-violet-400" />
                  <span>
                    {profile.degree}, {profile.institution}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <span>{profile.location}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                  Core Technical Interests
                </p>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {profile.focusAreas.map((area) => (
                    <li key={area} className="leading-snug">
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right column: Narrative paragraphs + Academic & research timeline */}
          <div className="lg:col-span-8 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 max-w-3xl"
            >
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Academic & Professional Timeline */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-6">
                Academic &amp; Project Timeline
              </h3>
              <ol className="divide-y divide-slate-200 dark:divide-slate-800">
                {educationTimeline.map((item) => (
                  <li
                    key={item.id}
                    className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <div className="sm:col-span-3 text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {item.period}
                    </div>
                    <div className="sm:col-span-9">
                      <p className="text-xs font-medium text-violet-700 dark:text-sky-400">
                        {item.kind}
                        <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-600 dark:text-slate-400">{item.organization}</span>
                      </p>
                      <h4 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
