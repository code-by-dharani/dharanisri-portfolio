import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { resolveAsset } from '../utils/assets';

interface HeroProps {
  onExploreProjects: () => void;
  onContact: () => void;
  onResume: () => void;
}

export function Hero({ onExploreProjects, onContact, onResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.animatedRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const portraitUrl = resolveAsset(profile.photoPath);
  const resumeUrl = resolveAsset(profile.resume.pdfPath);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#06070d] bg-subtle-grid"
    >
      {/* Ambient lighting gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-violet-500/15 dark:bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-sky-500/10 dark:bg-sky-500/15 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Personal identity, animated roles, intro, actions */}
          <motion.div
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Unboxed availability metadata line */}
            <p className="text-sm font-medium text-violet-700 dark:text-sky-300 tracking-tight mb-4">
              {profile.availabilityLabel}
              <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
                ·
              </span>
              <span className="text-slate-600 dark:text-slate-400">{profile.location}</span>
            </p>

            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] max-w-2xl"
            >
              {profile.heroHeading}
            </h1>

            {/* Animated cycling role line */}
            <div className="mt-4 h-8 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={profile.animatedRoles[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-lg sm:text-xl font-semibold bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-600 dark:from-violet-400 dark:via-indigo-300 dark:to-sky-300 bg-clip-text text-transparent"
                >
                  {profile.animatedRoles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-xl">
              {profile.departmentWording} · {profile.institution}
            </p>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300 max-w-2xl">
              {profile.heroIntro}
            </p>

            <p className="mt-4 text-sm font-medium text-slate-900 dark:text-slate-200">
              {profile.brandStatement}{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                {profile.heroSubnote}
              </span>
            </p>

            {/* Primary & secondary action buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-violet-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore My Projects
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {profile.resume.isUploaded ? (
                <a
                  href={resumeUrl}
                  download={profile.resume.downloadFilename}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1120] px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : profile.resume.isImageUploaded ? (
                <a
                  href={resolveAsset(profile.resume.imagePath)}
                  download={profile.resume.imageDownloadFilename}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1120] px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1120] px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>
              )}

              <button
                type="button"
                onClick={onContact}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-[#0c1120]/70 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 dark:hover:border-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </button>
            </div>

            {/* Secondary profile links row */}
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" />
                GitHub Profile
              </a>

              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn Profile
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onContact();
                  }}
                  title="Add your LinkedIn URL in src/data/profile.ts"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-500 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn (Add Link)
                </a>
              )}
            </div>
          </motion.div>

          {/* RIGHT: Prominent authentic portrait frame */}
          <motion.div
            initial={{ opacity: 1, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Soft purple-blue backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-sky-500/25 blur-2xl"
              />

              {/* Subtle precision frame corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 h-16 w-16 rounded-tr-3xl border-t-2 border-r-2 border-sky-400/50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 h-16 w-16 rounded-bl-3xl border-b-2 border-l-2 border-violet-500/50"
              />

              {/* Gradient border ring around real photograph */}
              <div className="relative rounded-[1.75rem] p-[2px] portrait-ring shadow-2xl shadow-violet-950/20 dark:shadow-violet-950/50">
                <div className="overflow-hidden rounded-[calc(1.75rem-2px)] bg-slate-200 dark:bg-[#0c1120] aspect-[4/5]">
                  {!photoFailed ? (
                    <img
                      src={portraitUrl}
                      alt={profile.photoAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200">
                      <span className="font-display text-4xl font-bold text-violet-300 mb-3">
                        DD
                      </span>
                      <p className="text-sm font-medium">{profile.name}</p>
                      <p className="mt-2 text-xs text-slate-400">
                        Place your portrait at public/{profile.photoPath}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width concise identity strip below the hero split */}
        <div className="mt-14 pt-6 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Degree</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{profile.degree}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Institution</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
              {profile.institution}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Focus</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
              AI/ML · Computer Vision · Software &amp; Research
            </p>
          </div>
        </div>

        {/* Subtle scroll indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
