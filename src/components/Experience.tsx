import { experiences, certifications } from '@/data/portfolio'

export default function Experience() {
  return (
    <>
      <section id="leadership" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="section-kicker mb-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Community</p>
          <h2 className="mb-14 text-4xl font-black tracking-tight sm:text-5xl">Leadership & Community</h2>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className="experience-card min-h-[260px] bg-[#0d1322] p-8 transition-colors hover:bg-sky-300/[0.04]"
                >
                <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <h3 className="mb-3 text-xl font-bold text-white">
                    {exp.title}
                  </h3>
                  <p className="role-name mb-2 font-semibold text-sky-300">{exp.role}</p>
                  {exp.duration && <p className="mb-4 text-sm text-slate-500">{exp.duration}</p>}
                  <p className="experience-description leading-7 text-slate-400">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="px-6 py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl opacity-20" />
        </div>

        <div className="mx-auto max-w-7xl">
          <p className="section-kicker mb-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Credentials</p>
          <h2 className="mb-14 text-4xl font-black tracking-tight sm:text-5xl">Professional Certifications</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <div
                key={cert.id}
                className="certification-card rounded-2xl border border-white/[0.08] bg-[#0d1322] p-7 transition-all hover:-translate-y-1 hover:border-sky-300/20"
                style={{ animationDelay: `${0.15 + idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="role-name mb-3 text-sm font-semibold text-sky-300">{cert.role}</p>
                  <p className="experience-description leading-7 text-slate-400">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
