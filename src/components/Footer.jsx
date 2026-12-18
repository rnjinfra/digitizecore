
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d18] px-6 pt-16 text-white">

      <div className="mx-auto grid max-w-7xl gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand Section */}
        <div className="lg:col-span-1">

          <a href="#" className="text-3xl font-bold tracking-tight">
            Digitize<span className="text-blue-500">Core</span>.
          </a>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            Transforming business operations through technology.
            We build practical digital solutions that help businesses
            simplify workflows, make smarter decisions and grow.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-blue-500 hover:text-blue-400"
            >
              LinkedIn
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-pink-500 hover:text-pink-400"
            >
              Instagram
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-white hover:text-white"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* Quick Links */}
        <div>

          <h3 className="text-base font-semibold">Quick Links</h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-slate-400">

            <a href="#" className="transition hover:text-blue-400">
              Home
            </a>

            <a href="#services" className="transition hover:text-blue-400">
              Services
            </a>

            <a href="#solutions" className="transition hover:text-blue-400">
              Solutions
            </a>

            <a href="#about" className="transition hover:text-blue-400">
              About Us
            </a>

            <a href="#contact" className="transition hover:text-blue-400">
              Contact
            </a>

          </div>

        </div>

        {/* Our Services */}
        <div>

          <h3 className="text-base font-semibold">Our Services</h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-slate-400">

            <span>Web Development</span>

            <span>Business Intelligence</span>

            <span>Business Automation</span>

            <span>Custom Business Systems</span>

          </div>

        </div>

        {/* Contact */}
        <div>

          <h3 className="text-base font-semibold">Let's Connect</h3>

          <p className="mt-6 text-sm leading-7 text-slate-400">
            Have a business challenge or a project idea?
            Let's discuss how technology can help your business grow.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
          >
            Start a Project
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 py-7 text-xs text-slate-500 sm:flex-row">

          <p>
            © {new Date().getFullYear()} DigitizeCore. All rights reserved.
          </p>

          <p>
            Transforming Business. Empowering Growth.
          </p>

        </div>

      </div>

    </footer>
  )
}
