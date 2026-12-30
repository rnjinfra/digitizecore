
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
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Brand Logo */}
<a href="#" aria-label="DigitizeCore Home" className="flex items-center">
  <img
    src="/digitizecore-og.png"
    alt="DigitizeCore - Digital Transformation Agency"
    className="h-10 w-auto object-contain sm:h-12"
  />
</a>
        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-slate-300 transition hover:text-[#B94725]"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-[#B94725] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a33d20] md:flex"
        >
          Let's Talk <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#080d18] px-6 py-6 md:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-slate-300 transition hover:text-[#B94725]"
            >
              {label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="font-semibold text-[#B94725]"
          >
            Let's Talk →
          </a>
        </div>
      )}
    </nav>
  )
}
