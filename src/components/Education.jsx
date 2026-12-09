import { Calendar, GraduationCap } from 'lucide-react';
import { educationList } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="border-b border-zinc-900 py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
            05. Education
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Academic Background
          </h2>
        </div>

        <div className="space-y-4">
          {educationList.map((edu) => (
            <div
              key={`${edu.degree}-${edu.institution}`}
              className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{edu.institution}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start rounded-lg border border-zinc-800 bg-zinc-950/80 px-3.5 py-2 font-mono text-xs text-cyan-300 sm:self-center">
                <Calendar className="h-3.5 w-3.5" />
                <span>{edu.expectedGraduation}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
