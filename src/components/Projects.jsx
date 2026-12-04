import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { projectsList } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Projects() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="projects" className="border-b border-zinc-900 py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
            03. Projects
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Selected Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Focused work exploring practical problem solving and intelligent systems.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projectsList.map((project, index) => {
            const hasLinks = Boolean(project.githubUrl || project.liveUrl);

            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900/70"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                      <FolderGit2 className="h-5 w-5" />
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-zinc-500">
                        0{index + 1}
                      </span>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live preview`}
                          className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-cyan-300"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-800/70 pt-4">
                  {project.tags.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="font-mono text-xs text-zinc-500">
                      {hasLinks ? 'Links available above' : 'Details & repository links to be updated'}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
