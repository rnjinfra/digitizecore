
import {
  Package,
  Factory,
  ShoppingCart,
  Users,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

const solutions = [
  {
    icon: Package,
    number: '01',
    title: 'Inventory & Sales Management',
    description:
      'Manage stock, purchases, sales, orders and customer payments through a centralized business system.',
    category: 'FOR WHOLESALERS & RETAILERS',
    benefits: ['Stock Tracking', 'Sales Monitoring', 'Purchase Management'],
  },
  {
    icon: Factory,
    number: '02',
    title: 'Production Management',
    description:
      'Track daily production, monitor resources, manage workforce activities and understand operational performance.',
    category: 'FOR MANUFACTURERS',
    benefits: ['Production Tracking', 'Resource Management', 'Performance Reports'],
  },
  {
    icon: ShoppingCart,
    number: '03',
    title: 'Business Operations',
    description:
      'Connect business workflows, organize daily activities and simplify repetitive operational tasks.',
    category: 'FOR GROWING BUSINESSES',
    benefits: ['Workflow Management', 'Task Automation', 'Centralized Operations'],
  },
  {
    icon: Users,
    number: '04',
    title: 'Customer Management',
    description:
      'Organize customer information, track enquiries, manage follow-ups and improve customer relationships.',
    category: 'FOR SERVICE BUSINESSES',
    benefits: ['Customer Records', 'Enquiry Tracking', 'Follow-up Management'],
  },
]

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-[#0c1423] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16 dc-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
            Solutions We Build
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
            Solving Real Business
            <span className="mt-1 block text-blue-400">
              Challenges Through Technology.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            Every business has different challenges. We develop practical
            digital systems designed around the way your business operates.
          </p>
        </div>

        {/* Solution cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
          {solutions.map((solution, index) => {
            const Icon = solution.icon

            return (
              <div
                key={solution.number}
                style={{ animationDelay: `${index * 120}ms` }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111a2b]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#142039] hover:shadow-xl hover:shadow-blue-950/20 sm:rounded-3xl sm:p-7 lg:p-8 dc-fade-up"
              >
                {/* Decorative glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-500/0 blur-3xl transition duration-500 group-hover:bg-blue-500/10" />

                {/* Icon and number */}
                <div className="relative flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/10 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:bg-blue-500/20 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-medium tracking-wider text-slate-600 sm:text-sm">
                    {solution.number}
                  </span>
                </div>

                {/* Content */}
                <p className="relative mt-6 text-[10px] font-bold tracking-[0.16em] text-blue-400 sm:mt-8 sm:text-xs sm:tracking-widest">
                  {solution.category}
                </p>

                <h3 className="relative mt-3 text-xl font-semibold text-white transition-colors group-hover:text-blue-300 sm:text-2xl">
                  {solution.title}
                </h3>

                <p className="relative mt-3 flex-grow text-sm leading-7 text-slate-400 sm:mt-4 sm:text-base">
                  {solution.description}
                </p>

                {/* Benefits */}
                <div className="relative mt-5 space-y-3 border-t border-white/10 pt-5 sm:mt-6">
                  {solution.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2.5">
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-blue-400"
                      />
                      <span className="text-xs text-slate-300 sm:text-sm">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="relative mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:text-blue-400 sm:mt-7"
                >
                  Discuss Your Requirements
                  <ArrowUpRight size={17} />
                </a>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center sm:mt-16 dc-fade-up">
          <p className="text-sm text-slate-400 sm:text-base">
            Have a different business challenge?
          </p>

          <a
            href="#contact"
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-blue-400 transition hover:gap-3 hover:text-blue-300"
          >
            Let's find the right solution
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  )
}
