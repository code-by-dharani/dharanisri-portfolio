import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Info, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';

const opportunityOptions = [
  'Paid Internship Opportunity',
  'Software Development Role',
  'AI / Machine Learning Role',
  'Research Collaboration',
  'Project Collaboration',
  'General Inquiry',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [opportunityType, setOpportunityType] = useState(opportunityOptions[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const buildEmailBody = () => {
    return [
      `Hello ${profile.shortName},`,
      '',
      message.trim() || 'I would like to connect regarding an opportunity.',
      '',
      '---',
      `Name: ${name.trim() || 'Not provided'}`,
      `Organization: ${organization.trim() || 'Not provided'}`,
      `Reply Email: ${senderEmail.trim() || 'Not provided'}`,
      `Opportunity Type: ${opportunityType}`,
    ].join('\n');
  };

  const buildSubject = () =>
    `${opportunityType}${organization.trim() ? ` — ${organization.trim()}` : ''}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const recipient = profile.email || '';
    const subject = encodeURIComponent(buildSubject());
    const body = encodeURIComponent(buildEmailBody());
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    const formatted = `Subject: ${buildSubject()}\n\n${buildEmailBody()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-white dark:bg-[#090d19] border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Heading + direct links */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-violet-700 dark:text-violet-400">Contact Me</p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                Let&apos;s Connect and Build Something Meaningful.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Interested in paid internships, technical opportunities, research collaborations or
                innovative projects? I&apos;d love to connect.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-violet-600 dark:text-violet-400 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                  {profile.email ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-medium text-slate-900 dark:text-white hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
                    >
                      {profile.email}
                    </a>
                  ) : (
                    <p className="text-slate-600 dark:text-slate-400">
                      Add your email in{' '}
                      <code className="font-mono text-xs text-violet-700 dark:text-violet-300">
                        src/data/profile.ts
                      </code>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Linkedin className="h-4 w-4 mt-0.5 text-sky-600 dark:text-sky-400 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">LinkedIn</p>
                  {profile.linkedinUrl ? (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-slate-900 dark:text-white hover:text-sky-700 dark:hover:text-sky-300 transition-colors break-all"
                    >
                      {profile.linkedinUrl}
                    </a>
                  ) : (
                    <p className="text-slate-600 dark:text-slate-400">
                      Add your LinkedIn link in{' '}
                      <code className="font-mono text-xs text-violet-700 dark:text-violet-300">
                        src/data/profile.ts
                      </code>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Github className="h-4 w-4 mt-0.5 text-slate-700 dark:text-slate-300 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">GitHub</p>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-slate-900 dark:text-white hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
                  >
                    github.com/{profile.githubHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1120] p-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" />
              <p>
                This portfolio uses zero-cost static hosting with no backend mail server. Submitting
                this form opens your default email application with the prepared message — nothing is
                stored or sent in the background.
              </p>
            </div>
          </div>

          {/* Right: Mailto-based recruiter contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1120] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Recruiter / Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#06070d] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or institution"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#06070d] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#06070d] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Opportunity Type
                  </label>
                  <select
                    id="contact-type"
                    value={opportunityType}
                    onChange={(e) => setOpportunityType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#06070d] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-violet-500 focus:outline-none"
                  >
                    {opportunityOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the internship, role, research topic, or project..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#06070d] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-violet-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Open in Email App
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#06070d] px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-violet-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4 text-sky-500" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied Draft' : 'Copy Draft'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
