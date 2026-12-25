import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'dark'
    setIsDark(theme === 'dark')
    applyTheme(theme === 'dark')
  }, [])

  const applyTheme = (dark: boolean) => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const handleThemeToggle = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
    applyTheme(newIsDark)
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen overflow-hidden bg-[#090d18] text-white transition-colors duration-300 dark:bg-[#090d18] dark:text-white">
        <Navbar onThemeToggle={handleThemeToggle} isDark={isDark} />
        <main className="pt-16">
          <Hero />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <footer
          className="border-t border-white/[0.06] px-6 py-8 text-center text-sm font-medium text-slate-500"
        >
          <p>Made with 🫶🏻 by Chirag Parashar</p>
        </footer>
      </div>
    </div>
  )
}
