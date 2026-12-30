import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from 'lucide-react';
import {
  CERTIFICATES_REPO_URL,
  certificationCategories,
  certifications,
  type CertificationCategory,
  type CertificationItem,
} from '../data/certifications';

function CertificateThumbnail({
  item,
  onOpen,
}: {
  item: CertificationItem;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Enlarge certificate: ${item.title}`}
      className="group relative block w-full overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#060913] aspect-[4/3] cursor-pointer focus-visible:outline-offset-[-2px]"
    >
      {!failed ? (
        <img
          src={item.imagePath}
          alt={`${item.title} — ${item.issuer}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-slate-500 dark:text-slate-400">
          <Award className="h-7 w-7 mb-2 text-violet-500" />
          <p className="text-xs font-medium">{item.title}</p>
        </div>
      )}

      {/* Subtle hover enlarge cue */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CertificationCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return certifications;
    return certifications.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeCert = lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (activeCert === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeCert, filtered.length]);

  const categoryCount = (category: 'All' | CertificationCategory) => {
    if (category === 'All') return certifications.length;
    return certifications.filter((c) => c.category === category).length;
  };

  const handleSelectCategory = (category: 'All' | CertificationCategory) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 bg-white dark:bg-[#090d19] border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-700 dark:text-violet-400">
              Certifications &amp; Achievements
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Certificates, coursework, and participation records.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Browse all {certifications.length} certificate and participation images organised
              across six folders. Select any card to inspect the full image.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <p className="text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Showing {filtered.length} of {certifications.length}
            </p>
            <a
              href={CERTIFICATES_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0c1120] px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400 transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" />
              Certificates Repo
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter certifications by category"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => handleSelectCategory('All')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-[#0c1120] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-500/60'
            }`}
          >
            All ({categoryCount('All')})
          </button>
          {certificationCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-[#0c1120] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-500/60'
                }`}
              >
                {cat} ({categoryCount(cat)})
              </button>
            );
          })}
        </div>

        {/* Certificate gallery grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.3,
                delay: Math.min(idx * 0.02, 0.14),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1120] hover:border-violet-400/80 dark:hover:border-violet-500/60 transition-colors"
            >
              <CertificateThumbnail item={item} onOpen={() => setLightboxIndex(idx)} />

              <div className="p-5 flex flex-1 flex-col">
                <p className="text-xs font-medium text-violet-700 dark:text-sky-400">
                  {item.category}
                  {item.date ? (
                    <>
                      <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {item.date}
                      </span>
                    </>
                  ) : null}
                </p>

                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white leading-snug">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="text-left hover:text-violet-700 dark:hover:text-violet-300 transition-colors cursor-pointer"
                  >
                    {item.title}
                  </button>
                </h3>

                {item.issuer && (
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{item.issuer}</p>
                )}

                <div className="mt-auto pt-4 flex items-center justify-between gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Preview Image
                  </button>

                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    GitHub
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
          Categories follow the folder structure of the public{' '}
          <a
            href={CERTIFICATES_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-violet-600 dark:hover:text-violet-300"
          >
            code-by-dharani/certificates
          </a>{' '}
          repository for organisation only and do not imply external accreditation or credit level.
        </p>
      </div>

      {/* Click-to-enlarge Lightbox Modal */}
      <AnimatePresence>
        {activeCert && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-white dark:bg-[#090d19] shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {lightboxIndex + 1} / {filtered.length} · {activeCert.category}
                    {activeCert.date ? ` · ${activeCert.date}` : ''}
                  </p>
                  <h3
                    id="certificate-lightbox-title"
                    className="mt-0.5 font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug"
                  >
                    {activeCert.title}
                  </h3>
                  {activeCert.issuer && (
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                      {activeCert.issuer}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image stage */}
              <div className="relative flex-1 overflow-auto bg-slate-100 dark:bg-[#05070e] flex items-center justify-center p-4 sm:p-6 min-h-[260px]">
                <img
                  src={activeCert.imagePath}
                  alt={`${activeCert.title} — ${activeCert.issuer}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-md"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                      }
                      aria-label="Previous certificate"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-white hover:border-violet-500 transition-colors shadow-sm cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                      aria-label="Next certificate"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-white hover:border-violet-500 transition-colors shadow-sm cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Footer actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 px-5 py-3 text-xs sm:text-sm">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate max-w-full">
                  {activeCert.folder}/{activeCert.filename}
                </span>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={activeCert.imagePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-violet-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                  >
                    Open Full Image
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
