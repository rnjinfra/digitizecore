
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  const stats = [
    ['Total Revenue', '₹8,45,000', '+12.8%'],
    ['Total Orders', '1,284', '+8.4%'],
    ['Inventory Items', '3,620', '+5.2%'],
    ['Growth Rate', '24.6%', '+4.3%'],
  ]

  const bars = [35, 55, 42, 75, 60, 90, 70, 100, 80, 95, 65, 88]

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:px-8 lg:pt-32">

      {/* Background Effects */}
      <div className="dc-float pointer-events-none absolute -left-40 top-32 h-72 w-72 rounded-full bg-blue-600/20 blur-[110px] sm:h-96 sm:w-96" />
      <div className="dc-float pointer-events-none absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-indigo-600/20 blur-[110px] sm:h-96 sm:w-96" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 py-10 sm:gap-16 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">

        {/* Hero Content */}
        <div className="min-w-0">

          {/* Tagline */}
          <div className="dc-fade-up mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-xs leading-relaxed text-blue-300 sm:mb-8 sm:px-4 sm:text-sm">
            <Sparkles size={15} className="shrink-0" />
            <span>Technology That Moves Business Forward</span>
          </div>

          {/* Main Heading */}
          <h1 className="dc-fade-up dc-delay-1 text-[2.65rem] font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Transform Your Business.
            <span className="mt-1 block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Digitally.
            </span>
          </h1>

          {/* Description */}
          <p className="dc-fade-up dc-delay-2 mt-5 max-w-xl text-base leading-7 text-slate-400 sm:mt-7 sm:text-lg sm:leading-8">
            We help businesses simplify operations, automate workflows
            and make smarter decisions through innovative digital solutions.
          </p>

          {/* Action Buttons */}
          <div className="dc-fade-up dc-delay-3 mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-10 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-500 sm:px-7 sm:py-4 sm:text-base"
            >
              Start a Project <ArrowRight size={18} />
            </a>

            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400 sm:px-7 sm:py-4 sm:text-base"
            >
              Explore Services
            </a>
          </div>

          {/* Key Benefits */}
          <div className="dc-fade-up dc-delay-4 mt-9 flex flex-col gap-3 text-sm text-slate-400 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:gap-x-6 sm:mt-14">
            <span>✓ Business-Focused Solutions</span>
            <span>✓ Customized Technology</span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="dc-fade-right relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none">

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-blue-950/40 backdrop-blur-xl transition duration-500 hover:border-blue-500/20 sm:rounded-3xl sm:p-5">

            {/* Dashboard Header */}
            <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
              <div className="min-w-0">
                <p className="text-xs text-slate-400 sm:text-sm">Business Overview</p>
                <h3 className="mt-1 text-lg font-semibold sm:text-xl">
                  Growth Dashboard
                </h3>
              </div>

              <span className="dc-pulse shrink-0 rounded-full bg-green-500/10 px-2 py-1 text-[10px] text-green-400 sm:px-3 sm:text-xs">
                ● Live Preview
              </span>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {stats.map(([label, value, growth], i) => (
                <div
                  key={label}
                  className={`dc-fade-up dc-delay-${i + 1} min-w-0 rounded-xl border border-white/10 bg-[#111a2b] p-3 transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 sm:rounded-2xl sm:p-5`}
                >
                  <p className="text-[10px] leading-relaxed text-slate-400 sm:text-xs">
                    {label}
                  </p>

                  <h4 className="mt-2 break-words text-lg font-bold sm:mt-3 sm:text-2xl">
                    {value}
                  </h4>

                  <p className="mt-1 text-[10px] text-green-400 sm:mt-2 sm:text-xs">
                    {growth}
                  </p>
                </div>
              ))}
            </div>

            {/* Performance Chart */}
            <div className="mt-3 rounded-xl border border-white/10 bg-[#111a2b] p-3 sm:mt-4 sm:rounded-2xl sm:p-5">
              <p className="text-xs text-slate-400 sm:text-sm">
                Business Performance
              </p>

              <div className="mt-5 flex h-24 items-end gap-1.5 sm:mt-6 sm:h-28 sm:gap-3">
                {bars.map((height, i) => (
                  <div
                    key={i}
                    className="dc-grow flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-blue-400"
                    style={{
                      height: `${height}%`,
                      animationDelay: `${0.8 + i * 0.08}s`,
                    }}
                  />
                ))}
              </div>

              <div className="mt-3 flex justify-between text-[10px] text-slate-500 sm:text-xs">
                <span>Jan</span>
                <span>Apr</span>
                <span>Aug</span>
                <span>Dec</span>
              </div>
            </div>
          </div>

          {/* Decorative Glow */}
          <div className="dc-float pointer-events-none absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-blue-600/30 blur-3xl sm:h-40 sm:w-40" />
        </div>
      </div>
    </section>
  )
}
