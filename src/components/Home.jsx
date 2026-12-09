import { ArrowRight, Download, Mail, Phone, Sparkles, Trophy } from 'lucide-react';
import { educationList, personalInfo } from '../data/portfolioData';

export default function Home() {
  const currentEdu = educationList[0];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-zinc-900 pt-20"
    >
      {/* Subtle developer grid & radial glow */}
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        {/* Left: Intro & Actions */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{personalInfo.role}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-white via-zinc-100 to-cyan-300 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {personalInfo.headlineSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
            >
              Contact Me
            </a>

            <a
              href="#achievements"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/80 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <Trophy className="h-4 w-4" />
              Hackathon highlights
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/80 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-900 pt-6 text-sm text-zinc-400">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
            >
              <Mail className="h-4 w-4 text-zinc-500" />
              <span>{personalInfo.email}</span>
            </a>
            <a
              href={personalInfo.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
            >
              <Phone className="h-4 w-4 text-zinc-500" />
              <span>{personalInfo.phone}</span>
            </a>
          </div>
        </div>

        {/* Right: PR Monogram Brand Emblem (replaces profile picture) */}
        <div
          className="animate-fade-up flex justify-center lg:col-span-5 lg:justify-end"
          style={{ animationDelay: '120ms' }}
        >
          <div className="relative w-full max-w-sm rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-6 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-500/70" />
              </div>
              <span className="font-mono text-xs text-zinc-500">identity.config</span>
            </div>

            <div className="my-7 flex flex-col items-center justify-center">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-zinc-900 via-zinc-900 to-cyan-950/50 shadow-inner">
                <span className="font-mono text-4xl font-bold tracking-widest text-cyan-300">
                  {personalInfo.initials}
                </span>
                <span className="pointer-events-none absolute -inset-1 rounded-2xl border border-cyan-400/10" />
              </div>
              <p className="mt-4 text-sm font-semibold text-zinc-100">{personalInfo.name}</p>
              <p className="text-xs text-cyan-400/90">{personalInfo.role}</p>
            </div>

            <div className="space-y-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-4 font-mono text-xs text-zinc-400">
              <div className="flex items-center justify-between gap-2">
                <span className="text-zinc-500">program</span>
                <span className="text-right text-zinc-200">{currentEdu.degree}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-zinc-500">graduating</span>
                <span className="text-cyan-300">2029</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
