
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    ['Services', '#services'],
    ['Solutions', '#solutions'],
    ['About', '#about'],
    ['Contact', '#contact'],
  ]

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080d18]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="text-2xl font-bold tracking-tight">
          Digitize<span className="text-blue-500">Core</span>
          <span className="ml-1 text-blue-500">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href}
              className="text-sm text-slate-300 transition hover:text-blue-400">
              {label}
            </a>
          ))}
        </div>

        <a href="#contact"
          className="hidden items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500 md:flex">
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#080d18] px-6 py-6 md:hidden">
          {links.map(([label, href]) => (
            <a key={label} href={href}
              onClick={() => setMenuOpen(false)}
              className="text-slate-300 hover:text-blue-400">
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}
            className="font-semibold text-blue-400">
            Let's Talk →
          </a>
        </div>
      )}
    </nav>
  )
}
