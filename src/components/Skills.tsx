import { skills } from '@/data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <p className="section-kicker mb-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Capabilities</p>
        <h2 className="mb-14 text-4xl font-black tracking-tight sm:text-5xl">Technical Skills</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((skill, idx) => (
            <div
              key={skill.id}
              className="skills-card rounded-2xl border border-white/[0.08] bg-[#0d1322] p-7 transition-all hover:-translate-y-1 hover:border-sky-300/20"
            >
              <h3 className="mb-6 text-lg font-bold text-white">{skill.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="skill-chip rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-300 transition-all hover:border-sky-300/30 hover:bg-sky-300/[0.08] hover:text-sky-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
