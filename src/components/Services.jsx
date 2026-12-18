
import {
  Globe,
  BarChart3,
  Workflow,
  Layers3,
  ArrowUpRight
} from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Globe,
    title: 'Web Development',
    description:
      'Professional websites and digital platforms that strengthen your online presence and help you reach more customers.',
    tags: ['Business Websites', 'Web Applications', 'Landing Pages'],
  },
  {
    number: '02',
    icon: BarChart3,
    title: 'Business Intelligence',
    description:
      'Turn business data into meaningful insights with interactive dashboards, analytics and performance reporting.',
    tags: ['Power BI', 'Data Analytics', 'KPI Dashboards'],
  },
  {
    number: '03',
    icon: Workflow,
    title: 'Business Automation',
    description:
      'Simplify repetitive tasks, connect workflows and reduce manual effort through intelligent automation.',
    tags: ['Workflow Automation', 'Automated Reports', 'Integrations'],
  },
  {
    number: '04',
    icon: Layers3,
    title: 'Custom Business Systems',
    description:
      'Purpose-built management systems to organize inventory, sales, customers, employees and daily operations.',
    tags: ['Inventory Systems', 'Management Software', 'Custom Solutions'],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-[#0c1423] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            What We Do
          </span>

          <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
            Technology Solutions
            <span className="block text-blue-400">
              Built Around Your Business.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            From building your digital presence to transforming everyday
            operations, we develop solutions that help businesses work smarter.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.number}
                className="group rounded-3xl border border-white/10 bg-[#111a2b] p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#142039]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                    <Icon size={27} />
                  </div>

                  <span className="text-sm text-slate-600">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-blue-400 transition group-hover:gap-3">
                  Explore Service <ArrowUpRight size={17} />
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
