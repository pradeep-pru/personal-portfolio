import { Code2, Cpu, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const categoryIcons = {
  'Programming Languages': Code2,
  'Libraries & Frameworks': Cpu,
  'Developer Tools': Wrench,
};

export default function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="skills" className="border-b border-zinc-900 py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
            02. Skills
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical Skills
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Core languages, data &amp; machine learning libraries, and development tools I work with.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.title] || Code2;
            return (
              <div
                key={category.title}
                className="group rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-semibold text-zinc-100">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors group-hover:border-zinc-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
