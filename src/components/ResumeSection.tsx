import { Download, ExternalLink, FileText, Printer } from 'lucide-react';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { skillCategories } from '../data/skills';
import { resolveAsset } from '../utils/assets';

export function ResumeSection() {
  const resumePdfUrl = resolveAsset(profile.resume.pdfPath);
  const resumeImageUrl = resolveAsset(profile.resume.imagePath);

  return (
    <section
      id="resume"
      className="py-20 sm:py-24 bg-slate-50 dark:bg-[#06070d] border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-700 dark:text-sky-400">Resume</p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Curriculum vitae preview &amp; download.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              {profile.resume.isUploaded
                ? 'Hosted as a static PDF asset directly inside the repository for instant zero-cost access by recruiters and hiring managers.'
                : profile.resume.isImageUploaded
                  ? `${profile.resume.lastUpdatedLabel} preview hosted directly inside the repository. Replace with a PDF anytime under public/${profile.resume.pdfPath}.`
                  : 'Hosted as a static asset directly inside the repository for instant zero-cost access by recruiters and hiring managers.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {profile.resume.isUploaded ? (
              <>
                <a
                  href={resumePdfUrl}
                  download={profile.resume.downloadFilename}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-violet-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
                <a
                  href={resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1120] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open PDF
                </a>
              </>
            ) : profile.resume.isImageUploaded ? (
              <>
                <a
                  href={resumeImageUrl}
                  download={profile.resume.imageDownloadFilename}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-violet-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <a
                  href={resumeImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1120] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Full Size
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1120] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1120] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                Print Summary
              </button>
            )}
          </div>
        </div>

        <div className="mt-10">
          {profile.resume.isUploaded ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1120]">
              <iframe
                src={resumePdfUrl}
                title={`${profile.name} Resume PDF Preview`}
                className="h-[640px] w-full bg-slate-100 dark:bg-slate-900"
              />
            </div>
          ) : profile.resume.isImageUploaded ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1120] p-4 sm:p-8 flex justify-center">
              <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white shadow-lg">
                <img
                  src={resumeImageUrl}
                  alt={`${profile.name} — Resume 2026`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1120] overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-6 py-4 bg-slate-100/80 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-sm">
                <FileText className="h-4 w-4 shrink-0 text-violet-700 dark:text-sky-400" />
                <p className="text-slate-700 dark:text-slate-300">
                  Resume PDF placeholder active. Save your file as{' '}
                  <code className="font-mono text-xs text-violet-700 dark:text-violet-300">
                    public/{profile.resume.pdfPath}
                  </code>{' '}
                  and set <code className="font-mono text-xs">resume.isUploaded: true</code> in{' '}
                  <code className="font-mono text-xs">src/data/profile.ts</code> to enable inline
                  PDF preview and direct download.
                </p>
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-6 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {profile.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {profile.degree} · {profile.institution} · {profile.location}
                    </p>
                  </div>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-violet-700 dark:text-sky-400 hover:underline"
                  >
                    github.com/{profile.githubHandle}
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Education
                    </h4>
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      {profile.degree}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      {profile.institution} ({profile.departmentWording})
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Training &amp; Experience
                    </h4>
                    {experiences.map((exp) => (
                      <div key={exp.id} className="mb-2 last:mb-0">
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {exp.role} · {exp.organization}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">{exp.duration}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Technical Areas
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    {skillCategories.map((cat) => (
                      <div key={cat.id}>
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {cat.title}
                        </p>
                        <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                          {cat.items.join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
