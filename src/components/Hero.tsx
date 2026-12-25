import { metrics } from '@/data/portfolio'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(56,189,248,0.13),transparent_28%),radial-gradient(circle_at_20%_85%,rgba(99,102,241,0.10),transparent_25%)]" />
      <div className="absolute right-[8%] top-[24%] hidden h-[420px] w-[420px] rounded-full border border-sky-400/10 lg:block">
        <div className="absolute inset-10 rounded-full border border-sky-400/10" />
        <div className="absolute inset-20 rounded-full border border-sky-400/10" />
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_40px_12px_rgba(125,211,252,0.35)]" />
      </div>

      <div className="relative mx-auto max-w-7xl w-full">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-sky-300/15 bg-sky-300/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">
            <span className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.8)]" />
            Available for opportunities
          </div>
          <p className="mb-3 text-lg font-medium text-sky-300">Hi, I'm</p>
          <h1 className="text-6xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-7xl lg:text-[96px]">
            Chirag<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-400">Parashar</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400 sm:text-xl">
            Python Developer working across AI/ML, Data Science, and Full-Stack Development.
          </p>
        </div>

        <div className="mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#0d1322] px-5 py-6 transition-colors hover:bg-sky-300/[0.06]"
            >
              <div className="text-3xl font-black text-white">{metric.value}</div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-sky-300 px-7 py-4 text-sm font-bold text-[#09111f] shadow-[0_12px_40px_rgba(125,211,252,0.16)] transition-all hover:-translate-y-1 hover:bg-white"
          >
            View My Work
          </a>
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-sky-300/25 bg-sky-300/[0.06] px-7 py-4 text-sm font-bold text-sky-200 transition-all hover:-translate-y-1 hover:border-sky-300/50 hover:bg-sky-300/10"
          >
            View Resume
          </a>
          <a
            href="./resume.pdf"
            download="Chirag-Parashar-Resume.pdf"
            className="rounded-lg border border-white/10 px-7 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.04]"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
