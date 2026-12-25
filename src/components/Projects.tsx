import { projects } from '@/data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-end justify-between border-b border-white/[0.08] pb-6">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Selected work</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Featured Projects</h2>
          </div>
          <span className="hidden text-sm text-slate-500 sm:block">0{projects.length} projects</span>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="group relative min-h-[280px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1322] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/25 hover:shadow-[0_24px_70px_rgba(2,132,199,0.08)]"
            >
              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-sky-300/[0.04] blur-2xl transition-all group-hover:bg-sky-300/[0.10]" />
              <div className="relative flex h-full flex-col">
                <span className="mb-8 text-xs font-bold text-slate-600">0{idx + 1}</span>
                {project.featured && (
                  <span className="mb-4 w-fit rounded-full border border-sky-300/20 bg-sky-300/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">Featured</span>
                )}

                <h3 className="mb-3 text-2xl font-bold text-white transition-colors group-hover:text-sky-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {project.title}
                  </a>
                </h3>

                <p className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-sky-300/70">
                  {project.tech.join(' • ')}
                </p>

                <p className="mb-8 leading-7 text-slate-400">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-fit text-sm font-bold text-white transition-colors hover:text-sky-300"
                >
                  {project.linkText} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
