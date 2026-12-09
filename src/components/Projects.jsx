import { ArrowDownRight, ArrowUpRight, Mountain, ShieldAlert } from 'lucide-react';
import { novaMind } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const Detail = ({ title, children }) => (
  <article className="rounded-xl border border-white/10 bg-zinc-950/55 p-5 transition-colors hover:border-cyan-400/30">
    <h3 className="text-sm font-semibold text-zinc-100">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{children}</p>
  </article>
);

export default function Projects() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="projects" className="relative overflow-hidden border-b border-zinc-900 py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-3xl" />
      <div ref={ref} className={`reveal relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${isVisible ? 'reveal-visible' : ''}`}>
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">03. Featured project</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Built around a real-world challenge.</h2>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/25 bg-amber-300/[0.08] px-3 py-1.5 font-mono text-xs text-amber-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" /> Prototype · SIH26001
          </span>
        </div>

        <article className="overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-zinc-900 via-zinc-900 to-cyan-950/35 shadow-2xl shadow-cyan-950/20">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-6 sm:p-9 lg:p-11">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-300"><Mountain className="h-4 w-4" />{novaMind.eyebrow}</div>
              <h3 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">{novaMind.title}</h3>
              <p className="mt-5 text-sm leading-7 text-zinc-300">{novaMind.overview}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-lg border border-dashed border-zinc-700 bg-zinc-950/50 px-3 py-1.5 font-mono text-xs text-zinc-400">Tools used: to be confirmed</span>
              </div>
              <a href="#project-details" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-white">Explore the project <ArrowDownRight className="h-4 w-4" /></a>
            </div>

            <div className="relative flex min-h-72 items-center justify-center overflow-hidden border-t border-white/10 bg-zinc-950/35 p-8 lg:border-l lg:border-t-0">
              <div className="absolute inset-0 bg-grid-subtle opacity-50" />
              <div className="absolute h-52 w-52 rounded-full border border-cyan-300/10" />
              <div className="absolute h-36 w-36 rounded-full border border-cyan-300/15" />
              <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-950/85 p-5 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-3"><span className="font-mono text-xs text-zinc-500">risk_monitor / prototype</span><ShieldAlert className="h-4 w-4 text-cyan-300" /></div>
                <div className="mt-5 flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10"><Mountain className="h-6 w-6 text-cyan-300" /></div><div><p className="text-sm font-semibold text-white">Landslide risk monitoring</p><p className="mt-1 text-xs text-zinc-500">Exploratory prototype concept</p></div></div>
                <div className="mt-5 space-y-2"><div className="h-2 w-full rounded-full bg-zinc-800"><div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-cyan-500/50 to-cyan-300/80" /></div><div className="flex justify-between font-mono text-[10px] text-zinc-600"><span>INPUTS &amp; MODEL: TO CONFIRM</span><span>DEMO</span></div></div>
              </div>
            </div>
          </div>

          <div id="project-details" className="border-t border-white/10 bg-zinc-950/35 p-6 sm:p-9 lg:p-11">
            <div className="mb-6 flex items-center justify-between gap-4"><div><p className="font-mono text-xs uppercase tracking-widest text-cyan-400">Project brief</p><h3 className="mt-1 text-xl font-semibold text-white">Problem, approach &amp; next steps</h3></div><span className="hidden font-mono text-xs text-zinc-600 sm:block">NOVA MIND / 01</span></div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Detail title="Why it matters">{novaMind.importance}</Detail>
              <Detail title="Geographic focus">{novaMind.geography}</Detail>
              <Detail title="Prediction approach">{novaMind.approach}</Detail>
              <Detail title="Prototype implementation">{novaMind.implementation}</Detail>
              <Detail title="My contribution & collaboration">{novaMind.contribution}</Detail>
              <Detail title="Potential applications">{novaMind.applications}</Detail>
            </div>
            <details className="group mt-4 rounded-xl border border-white/10 bg-zinc-950/50 p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-zinc-200">Future improvements <ArrowUpRight className="h-4 w-4 text-cyan-300 transition-transform group-open:rotate-45" /></summary>
              <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-zinc-400 sm:grid-cols-3">{novaMind.nextSteps.map((step) => <li key={step} className="flex gap-2"><span className="text-cyan-400">↗</span>{step}</li>)}</ul>
            </details>
          </div>
        </article>
      </div>
    </section>
  );
}
