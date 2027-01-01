
import {
  Target,
  Puzzle,
  TrendingUp,
  Handshake,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Target,
    number: '01',
    title: 'Business-First Approach',
    description:
      'We understand your business challenges before recommending technology. Every solution starts with your actual requirements.',
  },
  {
    icon: Puzzle,
    number: '02',
    title: 'Customized Solutions',
    description:
      'Your business is unique. We build solutions around your workflows instead of forcing you to adapt to generic software.',
  },
  {
    icon: TrendingUp,
    number: '03',
    title: 'Built to Scale',
    description:
      'Our solutions are designed to grow with your business, allowing you to expand functionality as your needs evolve.',
  },
  {
    icon: Handshake,
    number: '04',
    title: 'Long-Term Partnership',
    description:
      'Our relationship does not end at delivery. We support, maintain and continuously improve your digital systems.',
  },
]

const highlights = [
  'Solutions based on your business needs',
  'Practical and scalable technology',
  'Support beyond project delivery',
]

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080d18] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">

        {/* Left content */}
        <div className="dc-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
            More Than Technology.
            <span className="mt-1 block text-blue-400">
              A Partner in Progress.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            Technology should solve problems, not create more of them.
            We focus on practical digital solutions that make everyday
            business operations simpler, smarter and more efficient.
          </p>

          {/* Highlights */}
          <div className="mt-7 space-y-4 sm:mt-8">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-blue-400"
                />
                <span className="text-sm text-slate-300 sm:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-900/30 sm:mt-10 sm:w-auto sm:rounded-full sm:px-7"
          >
            Let's Discuss Your Business
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* Right feature cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                style={{ animationDelay: `${index * 120}ms` }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111a2b]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#142039] hover:shadow-xl hover:shadow-blue-950/20 sm:rounded-3xl sm:p-7 dc-fade-up"
              >
                {/* Number */}
                <span className="absolute right-5 top-5 text-xs font-medium tracking-wider text-slate-700">
                  {feature.number}
                </span>

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/10 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:bg-blue-500/20 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white transition-colors group-hover:text-blue-300 sm:mt-6 sm:text-xl">
                  {feature.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-5 h-1 w-10 rounded-full bg-blue-500/50 transition-all duration-300 group-hover:w-16 group-hover:bg-blue-400" />
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
