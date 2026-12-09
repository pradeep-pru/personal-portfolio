import { Award, Check, Medal, Trophy } from 'lucide-react';
import { hackathonAchievements } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const icons = { 'vsb-hackathon': Trophy, 'adobe-university-hackathon': Check, 'tvs-credit-hackathon': Award, 'smart-india-hackathon': Medal };

export default function Achievements() {
  const { ref, isVisible } = useReveal();
  return (
    <section id="achievements" className="border-b border-zinc-900 py-20 sm:py-24">
      <div ref={ref} className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${isVisible ? 'reveal-visible' : ''}`}>
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">04. Competitive experience</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Hackathons &amp; Achievements</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">A record of building with teams, clearing competitive rounds, and learning through applied problem solving.</p>
        </div>

        <div className="relative grid gap-4 md:grid-cols-2">
          {hackathonAchievements.map((item, index) => {
            const Icon = icons[item.id] || Award;
            return (
              <article key={item.id} className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${item.prominent ? 'border-amber-300/35 bg-gradient-to-br from-amber-400/[0.12] via-zinc-900/90 to-zinc-900/70 shadow-lg shadow-amber-950/10 md:row-span-1' : 'border-zinc-800 bg-zinc-900/45 hover:border-cyan-300/25 hover:bg-zinc-900/70'}`} style={{ transitionDelay: `${index * 70}ms` }}>
                {item.prominent && <div className="absolute right-0 top-0 rounded-bl-xl border-b border-l border-amber-300/20 bg-amber-300/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-amber-200">Featured award</div>}
                <div className="flex items-start gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${item.prominent ? 'border-amber-300/30 bg-amber-300/10 text-amber-200' : 'border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300'}`}><Icon className="h-5 w-5" /></span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2"><span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${item.prominent ? 'border-amber-300/25 bg-amber-300/10 text-amber-200' : 'border-zinc-700 bg-zinc-950/70 text-zinc-400'}`}>{item.badge}</span>{item.id === 'adobe-university-hackathon' && <span className="font-mono text-xs text-zinc-500">2026</span>}</div>
                    <h3 className={`mt-3 text-xl font-semibold tracking-tight ${item.prominent ? 'text-amber-50' : 'text-white'}`}>{item.event}</h3>
                    <p className={`mt-1 text-sm font-medium ${item.prominent ? 'text-amber-200' : 'text-cyan-200'}`}>{item.title}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                    {item.id === 'smart-india-hackathon' && <a href="#projects" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-white">See NOVA MIND project <span aria-hidden="true">→</span></a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
