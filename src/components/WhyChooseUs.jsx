
import {
  Target,
  Puzzle,
  TrendingUp,
  Handshake,
  ArrowUpRight
} from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Business-First Approach',
    description:
      'We understand your business challenges before recommending technology. Every solution starts with your actual requirements.',
  },
  {
    icon: Puzzle,
    title: 'Customized Solutions',
    description:
      'Your business is unique. We build solutions around your workflows instead of forcing you to adapt to generic software.',
  },
  {
    icon: TrendingUp,
    title: 'Built to Scale',
    description:
      'Our solutions are designed to grow with your business, allowing you to expand functionality as your needs evolve.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Partnership',
    description:
      'Our relationship does not end at delivery. We support, maintain and continuously improve your digital systems.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-[#080d18] px-6 py-28">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
            More Than Technology.
            <span className="block text-blue-400">
              A Partner in Progress.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Technology should solve problems, not create more of them.
            We focus on practical digital solutions that make everyday
            business operations simpler, smarter and more efficient.
          </p>

          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
          >
            Let's Discuss Your Business
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#111a2b] p-7 transition hover:border-blue-500/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Icon size={24} />
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
