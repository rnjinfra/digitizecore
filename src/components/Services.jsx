
import {
  Globe,
  BarChart3,
  Workflow,
  Layers3,
  Users,
  Database,
  ArrowUpRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const services = [
  {
    number: '01',
    slug: 'website-development',
    icon: Globe,
    title: 'Web Development',
    description:
      'Professional websites and digital platforms that strengthen your online presence and help you reach more customers.',
    tags: ['Business Websites', 'Web Applications', 'Landing Pages'],
  },
  {
    number: '02',
    slug: 'business-dashboards',
    icon: BarChart3,
    title: 'Business Intelligence',
    description:
      'Turn business data into meaningful insights with interactive dashboards, analytics and performance reporting.',
    tags: ['Power BI', 'Data Analytics', 'KPI Dashboards'],
  },
  {
    number: '03',
    slug: 'business-automation',
    icon: Workflow,
    title: 'Business Automation',
    description:
      'Simplify repetitive tasks, connect workflows and reduce manual effort through intelligent automation.',
    tags: ['Workflow Automation', 'Automated Reports', 'Integrations'],
  },
  {
    number: '04',
    slug: 'custom-business-systems',
    icon: Layers3,
    title: 'Custom Business Systems',
    description:
      'Purpose-built management systems to organize inventory, sales, customers, employees and daily operations.',
    tags: ['Inventory Systems', 'Management Software', 'Custom Solutions'],
  },
  {
    number: '05',
    slug: 'crm-solutions',
    icon: Users,
    title: 'CRM Solutions',
    description:
      'Organize customer information, manage enquiries and improve customer relationships with tailored CRM solutions.',
    tags: ['Customer Management', 'Enquiry Tracking', 'CRM Systems'],
  },
  {
    number: '06',
    slug: 'data-analytics',
    icon: Database,
    title: 'Data Analytics',
    description:
      'Transform business data into useful insights through data analysis, reporting and performance monitoring.',
    tags: ['Data Analysis', 'Business Reports', 'Data Insights'],
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0c1423] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 max-w-2xl sm:mb-16 dc-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
            What We Do
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
            Technology Solutions
            <span className="mt-1 block text-blue-400">
              Built Around Your Business.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            From building your digital presence to transforming everyday
            operations, we develop practical technology solutions that help
            businesses work smarter and grow confidently.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <div
                key={service.number}
                style={{ animationDelay: `${index * 100}ms` }}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111a2b]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#142039] hover:shadow-xl hover:shadow-blue-950/20 sm:rounded-3xl sm:p-7 lg:p-8 dc-fade-up"
              >
                {/* Icon and number */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/10 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500/20 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-medium tracking-wider text-slate-600 sm:text-sm">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-6 text-xl font-semibold text-white transition-colors group-hover:text-blue-300 sm:mt-8 sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-slate-400 sm:mt-4 sm:text-base">
                  {service.description}
                </p>

                {/* Service tags */}
                <div className="mt-5 flex flex-wrap gap-2 sm:mt-7">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-[11px] text-slate-400 sm:px-3 sm:text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Service link */}
                <Link
                  to={`/${service.slug}`}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-blue-400 transition-all duration-300 hover:gap-3 hover:text-blue-300 sm:mt-8"
                >
                  Explore Service
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            )
          })}
        </div>

        {/* Bottom message */}
        <div className="mt-12 text-center sm:mt-16 dc-fade-up">
          <p className="text-sm text-slate-400 sm:text-base">
            Looking for something specific?
          </p>
          <Link
            to="/#contact"
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-blue-400 transition hover:gap-3 hover:text-blue-300"
          >
            Let's discuss your project
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  )
}
