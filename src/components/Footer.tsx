import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#06070d] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-slate-900 dark:text-white">
            {profile.name}
          </p>
          <p className="text-xs mt-0.5">
            {profile.degree} · {profile.institution} · © {year}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          {profile.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
