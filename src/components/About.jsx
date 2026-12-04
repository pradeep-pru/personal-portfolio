import { GraduationCap, Mail, Phone, User } from 'lucide-react';
import { aboutContent, educationList, personalInfo } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const { ref, isVisible } = useReveal();
  const edu = educationList[0];

  return (
    <section id="about" className="border-b border-zinc-900 py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
            01. About
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            About Me
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-zinc-300 lg:col-span-7">
            <p>{aboutContent.summary}</p>
            <p className="text-zinc-400">{aboutContent.focus}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="divide-y divide-zinc-800/80 rounded-xl border border-zinc-800/80 bg-zinc-900/40">
              <div className="flex items-start gap-3 p-4">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Role</p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-200">{personalInfo.role}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Education</p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-200">{edu.degree}</p>
                  <p className="text-xs text-zinc-400">
                    {edu.institution} · {edu.expectedGraduation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-zinc-200 transition-colors hover:text-cyan-300"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Phone</p>
                  <a
                    href={personalInfo.phoneHref}
                    className="mt-0.5 block text-sm font-medium text-zinc-200 transition-colors hover:text-cyan-300"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
