import { projects } from '@/data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-20 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl opacity-20" />
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white text-center mb-16">
          Featured Projects
        </h2>

        <div className="space-y-6">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="p-8 rounded-2xl bg-white border border-slate-100 shadow-[0_12px_35px_rgba(15,23,42,0.05)] hover:-translate-y-2 hover:border-accent/20 hover:shadow-[0_18px_45px_rgba(255,107,53,0.10)] transition-all duration-300 transform group overflow-hidden relative dark:bg-white/[0.06] dark:border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                {project.featured && (
                  <span className="inline-block px-4 py-1 mb-4 text-xs font-bold bg-gradient-to-r from-accent to-orange-500 text-white rounded-full uppercase tracking-wider animate-pulse">
                    ⭐ Featured
                  </span>
                )}

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-accent/80 font-semibold mb-4 group-hover:text-accent transition-colors">
                  {project.tech.join(' • ')}
                </p>

                <p className="text-slate-500 dark:text-white/70 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-gradient-to-r from-accent to-orange-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-accent/50 hover:scale-110 transition-all transform"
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
