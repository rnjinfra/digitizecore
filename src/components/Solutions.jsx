
import {
  Package,
  Factory,
  ShoppingCart,
  Users,
  ArrowUpRight
} from 'lucide-react'

const solutions = [
  {
    icon: Package,
    title: 'Inventory & Sales Management',
    description:
      'Manage stock, purchases, sales, orders and customer payments through a centralized business system.',
    category: 'FOR WHOLESALERS & RETAILERS',
  },
  {
    icon: Factory,
    title: 'Production Management',
    description:
      'Track daily production, monitor resources, manage workforce activities and understand operational performance.',
    category: 'FOR MANUFACTURERS',
  },
  {
    icon: ShoppingCart,
    title: 'Business Operations',
    description:
      'Connect business workflows, organize daily activities and simplify repetitive operational tasks.',
    category: 'FOR GROWING BUSINESSES',
  },
  {
    icon: Users,
    title: 'Customer Management',
    description:
      'Organize customer information, track enquiries, manage follow-ups and improve customer relationships.',
    category: 'FOR SERVICE BUSINESSES',
  },
]

export default function Solutions() {
  return (
    <section id="solutions" className="bg-[#0c1423] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Solutions We Build
          </span>

          <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
            Solving Real Business
            <span className="block text-blue-400">
              Challenges Through Technology.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Every business has different challenges. We develop practical
            digital systems designed around the way your business operates.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {solutions.map((solution, index) => {
            const Icon = solution.icon

            return (
              <div
                key={solution.title}
                className="group rounded-3xl border border-white/10 bg-[#111a2b] p-8 transition duration-300 hover:border-blue-500/50 hover:bg-[#142039]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                    <Icon size={27} />
                  </div>

                  <span className="text-sm text-slate-600">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-8 text-xs font-semibold tracking-widest text-blue-400">
                  {solution.category}
                </p>

                <h3 className="mt-3 text-2xl font-semibold">
                  {solution.title}
                </h3>

                <p className="mt-4 max-w-xl leading-7 text-slate-400">
                  {solution.description}
                </p>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-blue-400"
                >
                  Discuss Your Requirements
                  <ArrowUpRight size={17} />
                </a>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
