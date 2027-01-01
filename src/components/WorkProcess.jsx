
import {
  Search,
  Lightbulb,
  Code2,
  Rocket,
  Headset,
  ArrowDown,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description:
      'We start by understanding your business, existing workflows, goals and the challenges you want to solve.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Analyze & Plan',
    description:
      'We evaluate your requirements, identify opportunities and create a practical solution roadmap.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Design & Develop',
    description:
      'We design and build a customized digital solution aligned with your business requirements.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Deploy & Implement',
    description:
      'We launch the solution, configure the system and help your team adopt the new workflow.',
  },
  {
    number: '05',
    icon: Headset,
    title: 'Support & Improve',
    description:
      'We provide ongoing technical support, maintenance and improvements as your business grows.',
  },
]

export default function WorkProcess() {
  return (
    <section className="relative overflow-hidden bg-[#080d18] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-20 dc-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
            Our Approach
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
            From Business Challenges
            <span className="mt-1 block text-blue-400">
              To Digital Solutions.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            A structured approach that ensures every solution is
            carefully planned, developed and supported around your
            business goals.
          </p>
        </div>

        {/* Desktop process */}
        <div className="hidden md:block">
          <div className="relative grid grid-cols-5 gap-5">
            {/* Connecting line */}
            <div className="absolute left-[10%] right-[10%] top-8 h-px bg-gradient-to-r from-blue-500/10 via-blue-400/60 to-blue-500/10" />

            {steps.map((step, index) => {
              const Icon = step.icon

              return (
                <div
                  key={step.number}
                  style={{ animationDelay: `${index * 120}ms` }}
                  className="group relative dc-fade-up"
                >
                  {/* Icon */}
                  <div className="relative z-10 mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-[#111a2b] text-blue-400 shadow-lg shadow-blue-950/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-blue-400/70 group-hover:bg-[#111a2b]">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-bold tracking-[0.18em] text-blue-400">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-3 text-lg font-semibold text-white transition-colors group-hover:text-blue-300 lg:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile and tablet process */}
        <div className="md:hidden">
          <div className="relative space-y-7">
            {/* Vertical connecting line */}
            <div className="absolute bottom-12 left-6 top-8 w-px bg-gradient-to-b from-blue-400/60 via-blue-500/30 to-transparent" />

            {steps.map((step, index) => {
              const Icon = step.icon

              return (
                <div
                  key={step.number}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="relative flex gap-4 dc-fade-up"
                >
                  {/* Icon */}
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-[#111a2b] text-blue-400">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#111a2b]/80 p-4 sm:p-5">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-blue-400">
                      STEP {step.number}
                    </span>

                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom message */}
        <div className="mt-14 border-t border-white/10 pt-8 text-center sm:mt-16">
          <p className="text-sm text-slate-400 sm:text-base">
            Every successful digital transformation starts with a conversation.
          </p>

          <a
            href="#contact"
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-blue-400 transition hover:gap-3 hover:text-blue-300"
          >
            Start Your Project
            <ArrowDown size={17} />
          </a>
        </div>

      </div>
    </section>
  )
}
