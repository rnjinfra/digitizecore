
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const { pathname } = useLocation()

  const links = [
    ['Services', '#services'],
    ['Solutions', '#solutions'],
    ['About', '#about'],
    ['Contact', '#contact'],
  ]

 return createPortal(
  <nav className="fixed top-0 left-0 right-0 z-[99999] w-full border-b border-white/10 bg-[#080d18]/95 shadow-lg shadow-black/10 backdrop-blur-xl">

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand Logo */}
        <a
          href="/"
          aria-label="DigitizeCore Home"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src="/digitizecore-og.png"
            alt="DigitizeCore - Digital Transformation Agency"
            className="h-11 w-auto object-contain sm:h-14"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {links.map(([label, href]) => (
            <a
              key={label}
             href={pathname === '/' ? href : `/${href}`}
              className="relative py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-[#B94725]"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-[#B94725]/50 hover:text-[#B94725] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-white/10 bg-[#080d18] shadow-xl transition-all duration-300 ease-in-out md:hidden ${
          menuOpen
            ? 'max-h-80 opacity-100 visible'
            : 'max-h-0 opacity-0 invisible'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-6">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={pathname === '/' ? href : `/${href}`}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/5 py-4 text-base font-medium text-slate-300 transition-colors duration-200 hover:pl-2 hover:text-[#B94725]"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

       </nav>,
    document.body
  )
}
