import { metrics } from '@/data/portfolio'

export default function Hero() {
  return (
    <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-16 px-4 relative overflow-hidden">
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[980px] h-[500px] rounded-full bg-white/40 blur-3xl dark:bg-white/[0.02]" />

      <div className="max-w-5xl w-full text-center relative">
        <div className="mb-8 text-2xl" aria-hidden="true">🚀</div>

        <p className="text-3xl md:text-4xl font-extrabold text-accent mb-5">
          Building AI & Full-Stack Solutions
        </p>

        <p className="text-slate-500 dark:text-white/60 text-base md:text-lg max-w-2xl mx-auto mb-12">
          AI/ML Developer | Full-Stack Engineer | Tech Leader
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-16">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="py-8 px-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-white shadow-[0_12px_35px_rgba(15,23,42,0.05)] hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(255,107,53,0.12)] transition-all duration-300 group dark:bg-white/[0.06] dark:border-white/10"
            >
              <div className="text-3xl md:text-4xl font-black text-accent mb-2 group-hover:scale-125 transition-transform duration-300">{metric.value}</div>
              <div className="text-xs md:text-sm font-semibold text-slate-400 uppercase tracking-wider">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className="flex gap-4 justify-center flex-wrap"
        >
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-accent to-orange-500 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl hover:shadow-accent/50 hover:scale-105 transition-all transform backdrop-blur-sm"
          >
            View My Work
          </a>
          <a
            href="/portfolio-website/resume.pdf"
            download
            className="px-8 py-4 bg-white text-slate-700 font-bold rounded-xl border border-slate-100 shadow-sm hover:border-accent/30 hover:scale-105 transition-all transform dark:bg-white/10 dark:text-white dark:border-white/10"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
