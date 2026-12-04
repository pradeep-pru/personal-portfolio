import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950/90 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300">
            {personalInfo.initials}
          </span>
          <p className="text-xs text-zinc-400">
            &copy; {year} {personalInfo.name} &middot; {personalInfo.role}
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs text-zinc-400">
          <a
            href={`mailto:${personalInfo.email}`}
            className="transition-colors hover:text-cyan-300"
          >
            {personalInfo.email}
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
