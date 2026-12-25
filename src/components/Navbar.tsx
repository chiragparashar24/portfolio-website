interface NavbarProps {
  onThemeToggle: () => void
  isDark: boolean
}

const navLinks = ['Home', 'Projects', 'Leadership', 'Skills', 'Contact']

export default function Navbar({ onThemeToggle, isDark }: NavbarProps) {
  return (
    <nav className="site-nav fixed top-0 z-50 w-full border-b border-white/[0.06] bg-[#090d18]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#home" className="site-brand font-black text-xl tracking-tight text-white">
          <span className="text-[#7dd3fc]">C</span>hirag<span className="text-[#7dd3fc]">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="site-nav-link text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={onThemeToggle}
          className="theme-toggle h-10 w-10 grid place-items-center rounded-full border border-white/10 bg-white/[0.04] text-lg shadow-sm transition-all hover:border-sky-300/30 hover:bg-sky-300/[0.08]"
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={isDark}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  )
}
