
import { useState } from 'react'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageSquare,
  Send
} from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Contact form design is ready. We will connect it to our enquiry backend next.')
  }

  return (
    <section id="contact" className="bg-[#0c1423] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Get In Touch
          </span>

          <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
            Let's Build Something
            <span className="block text-blue-400">Meaningful Together.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Have a business challenge or a project idea?
            Tell us about it. Let's explore how technology
            can help your business move forward.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">

          <div className="space-y-8 lg:col-span-2">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Mail size={23} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">Email Us</h3>
              <p className="mt-2 text-sm text-slate-400">
                Have a question? Let's discuss your requirements.
              </p>
              <p className="mt-3 text-sm text-blue-400">
                Contact email coming soon
              </p>
            </div>

            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <MessageSquare size={23} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">Project Discussion</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                Tell us about your business challenges and the
                digital solution you are looking for.
              </p>
            </div>

            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <MapPin size={23} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">Our Location</h3>
              <p className="mt-2 text-sm text-slate-400">
                India · Serving businesses digitally
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7 sm:p-9 lg:col-span-3">
            <h3 className="text-2xl font-semibold">Tell Us About Your Project</h3>
            <p className="mt-2 text-sm text-slate-400">
              Share a few details so we can understand your requirements.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Your Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-[#0c1423] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0c1423] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Company Name
                  </label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your business name"
                    className="w-full rounded-xl border border-white/10 bg-[#0c1423] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Service Required *
                  </label>
                  <select
                    required
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#0c1423] px-4 py-3 text-white outline-none focus:border-blue-500"
                  >
                    <option value="">Select a service</option>
                    <option>Website Development</option>
                    <option>Business Intelligence</option>
                    <option>Business Automation</option>
                    <option>Custom Business Systems</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Tell Us About Your Requirements *
                </label>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Describe your business, current challenges and what you want to achieve..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0c1423] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold transition hover:bg-blue-500"
              >
                Submit Enquiry
                <Send size={18} />
              </button>

              <p className="text-center text-xs text-slate-500">
                Your project details will help us understand your requirements.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
