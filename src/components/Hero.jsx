
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28">
      <div className="absolute -left-40 top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-indigo-600/20 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 py-20 lg:grid-cols-2">

        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <Sparkles size={15} />
            Technology That Moves Business Forward
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Transform Your Business.
            <span className="block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Digitally.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            We help businesses simplify operations, automate workflows
            and make smarter decisions through innovative digital solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500">
              Start a Project <ArrowRight size={18} />
            </a>

            <a href="#services"
              className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-blue-400 hover:text-blue-400">
              Explore Services
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-8 text-sm text-slate-400">
            <span>✓ Business-Focused Solutions</span>
            <span>✓ Customized Technology</span>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Business Overview</p>
                <h3 className="mt-1 text-xl font-semibold">Growth Dashboard</h3>
              </div>
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                ● Live Preview
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ['Total Revenue', '₹8,45,000', '+12.8%'],
                ['Total Orders', '1,284', '+8.4%'],
                ['Inventory Items', '3,620', '+5.2%'],
                ['Growth Rate', '24.6%', '+4.3%'],
              ].map(([label, value, growth]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
                  <p className="text-xs text-slate-400">{label}</p>
                  <h4 className="mt-3 text-2xl font-bold">{value}</h4>
                  <p className="mt-2 text-xs text-green-400">{growth}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#111a2b] p-5">
              <p className="text-sm text-slate-400">Business Performance</p>
              <div className="mt-6 flex h-28 items-end gap-3">
                {[35, 55, 42, 75, 60, 90, 70, 100, 80, 95, 65, 88].map((height, i) => (
                  <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-blue-400"
                    style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-xs text-slate-500">
                <span>Jan</span><span>Apr</span><span>Aug</span><span>Dec</span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 -z-10 h-40 w-40 rounded-full bg-blue-600/30 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
