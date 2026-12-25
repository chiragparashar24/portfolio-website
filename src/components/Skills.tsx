import { skills } from '@/data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-20 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl opacity-20" />
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white text-center mb-16">
          Technical Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, idx) => (
            <div
              key={skill.id}
              className="p-6 rounded-2xl bg-white border border-slate-100 shadow-[0_12px_35px_rgba(15,23,42,0.05)] hover:-translate-y-2 hover:border-accent/20 transition-all duration-300 transform group dark:bg-white/[0.06] dark:border-white/10"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 group-hover:text-accent transition-colors">{skill.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-slate-50 text-slate-600 rounded-full text-sm font-medium border border-slate-100 hover:border-accent/40 hover:bg-accent/10 hover:text-accent hover:scale-105 transition-all duration-200 transform dark:bg-white/[0.06] dark:text-white/70 dark:border-white/10"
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
