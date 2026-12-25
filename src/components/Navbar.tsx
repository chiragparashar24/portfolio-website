interface NavbarProps {
  onThemeToggle: () => void
  isDark: boolean
}

export default function Navbar({ onThemeToggle, isDark }: NavbarProps) {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-100/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#111827]/90">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <a href="#home" className="font-black text-3xl leading-none text-accent hover:scale-105 transition-transform">
          CP
        </a>
        <button
          type="button"
          onClick={onThemeToggle}
          className="h-10 w-10 grid place-items-center rounded-full bg-slate-50 text-xl border border-slate-100 hover:border-accent/30 hover:bg-white shadow-sm transition-all dark:bg-white/10 dark:border-white/10"
          aria-label="Toggle theme"
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  )
}
