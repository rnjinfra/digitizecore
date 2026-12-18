
import {
  Search,
  Lightbulb,
  Code2,
  Rocket,
  Headset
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
    <section className="bg-[#080d18] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Our Approach
          </span>

          <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
            From Business Challenges
            <span className="block text-blue-400">
              To Digital Solutions.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            A structured approach that ensures every solution is
            built around your business goals.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div key={step.number} className="relative">
                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <Icon size={28} />
                </div>

                <span className="text-sm font-semibold tracking-widest text-blue-400">
                  STEP {step.number}
                </span>

                <h3 className="mt-3 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute left-16 top-8 hidden h-px w-[calc(100%-24px)] bg-gradient-to-r from-blue-500/60 to-transparent md:block" />
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
