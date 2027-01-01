
export default function Footer() {
  const services = [
    { name: 'Website Development', path: '/website-development' },
    { name: 'Business Dashboards', path: '/business-dashboards' },
    { name: 'Business Automation', path: '/business-automation' },
    { name: 'Custom Business Systems', path: '/custom-business-systems' },
    { name: 'CRM Solutions', path: '/crm-solutions' },
    { name: 'Data Analytics', path: '/data-analytics' },
  ]

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '#services' },
    { name: 'Solutions', path: '#solutions' },
    { name: 'About Us', path: '#about' },
    { name: 'Contact Us', path: '#contact' },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080d18] px-5 pt-14 text-white sm:px-8 sm:pt-16 lg:px-10">

      <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#B94725]/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 pb-12 sm:gap-x-12 sm:gap-y-12 lg:grid-cols-4 lg:gap-10">

        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <a href="/" className="inline-flex items-center">
            <img
              src="/digitizecore-logo.png"
              alt="DigitizeCore"
              className="h-11 w-auto max-w-[190px] object-contain sm:h-12"
            />
          </a>

          <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
            Your partner in digital transformation. We help businesses
            simplify operations, improve efficiency and grow through
            modern technology and practical digital solutions.
          </p>

          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Follow Us
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
  <a
    href="https://www.instagram.com/digitize_core/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-pink-500 hover:text-pink-400"
  >
    Instagram ↗
  </a>

  <a
    href="https://www.facebook.com/profile.php?id=61598130730905"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
  >
    Facebook ↗
  </a>
</div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-semibold sm:text-base">
            Quick Links
          </h3>

          <div className="mt-5 flex flex-col gap-3">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="w-fit text-sm leading-6 text-slate-400 transition hover:text-[#B94725]"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-semibold sm:text-base">
            Our Services
          </h3>

          <div className="mt-5 flex flex-col gap-3">
            {services.map((service) => (
              <a
                key={service.name}
                href={service.path}
                className="w-fit text-sm leading-6 text-slate-400 transition hover:text-[#B94725]"
              >
                {service.name}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="text-sm font-semibold sm:text-base">
            Let's Connect
          </h3>

          <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
            Have a business challenge or a project idea?
            Let's discuss how technology can help your business grow.
          </p>

          <div className="mt-6 space-y-5">

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email
              </p>
              <p className="mt-2 break-all text-sm text-slate-300">
                digitizecoreofficial@gmail.com
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Contact Number
              </p>
              <p className="mt-2 text-sm text-slate-300">
                +91 88885 38108
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Service Area
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Serving Businesses Across India
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 py-6 text-center sm:flex-row sm:justify-between sm:text-left">

          <p className="text-xs leading-6 text-slate-500">
            © {new Date().getFullYear()} DigitizeCore. All rights reserved.
          </p>

          <p className="text-xs leading-6 tracking-wide text-slate-500">
            Transforming Business. Empowering Growth.
          </p>

        </div>
      </div>

    </footer>
  )
}
