import { Award } from 'lucide-react';
import { achievementsList } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Achievements() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="achievements" className="border-b border-zinc-900 py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
            05. Achievements
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Achievements &amp; Certifications
          </h2>
        </div>

        {achievementsList.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {achievementsList.map((item) => (
              <div
                key={`${item.title}-${item.year}`}
                className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100">{item.title}</h3>
                      {item.issuer && <p className="text-xs text-zinc-400">{item.issuer}</p>}
                    </div>
                  </div>
                  {item.year && (
                    <span className="font-mono text-xs text-zinc-500">{item.year}</span>
                  )}
                </div>
                {item.description && (
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-zinc-800 bg-zinc-900/25 p-8 sm:flex-row sm:items-center">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-cyan-400">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-medium text-zinc-200">
                Milestones &amp; Certifications Coming Soon
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Verified certifications, hackathon recognitions, and academic highlights will be added here as they are completed.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
