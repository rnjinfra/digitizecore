
import { useState } from 'react'
import {
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Phone,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    mobileNumber: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'mobileNumber') {
      const digits = value.replace(/\D/g, '').slice(0, 10)
      setForm((prev) => ({ ...prev, mobileNumber: digits }))
      return
    }

    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFeedback({ type: '', message: '' })

    const mobileRegex = /^[6-9]\d{9}$/

    if (!mobileRegex.test(form.mobileNumber)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid 10-digit Indian mobile number.',
      })
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/enquiries`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit your enquiry.')
      }

      setFeedback({
        type: 'success',
        message: 'Your enquiry has been submitted successfully! We will get in touch with you.',
      })

      setForm({
        name: '',
        mobileNumber: '',
        email: '',
        company: '',
        service: '',
        message: '',
      })
    } catch (error) {
      console.error('Enquiry submission failed:', error)

      setFeedback({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.',
      })
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full min-h-12 rounded-xl border border-white/10 bg-[#0c1423] px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-600 hover:border-white/20 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'

  const labelClass =
    'mb-2 block text-sm font-medium text-slate-300'

const contactCards = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Send your project enquiries and questions.',
    value: 'digitizecoreofficial@gmail.com',
    accent: 'blue',
  },
  {
    icon: Phone,
    title: 'Contact Us',
    description: 'Reach out to us for business enquiries.',
    value: '+91 88885 38108',
    accent: 'green',
  },
  {
    icon: MessageSquare,
    title: 'Project Discussion',
    description:
      "Have an idea or business challenge? Let's discuss the right digital solution.",
    accent: 'blue',
  },
  {
    icon: MapPin,
    title: 'Our Service Area',
    description:
      'Serving businesses across India with digital solutions and technology services.',
    accent: 'blue',
  },
]
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0c1423] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 max-w-2xl sm:mb-16 dc-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
            Get In Touch
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
            Let's Build Something
            <span className="mt-1 block text-blue-400">
              Meaningful Together.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            Have a business challenge or a project idea? Tell us about it.
            Let's explore how technology can help your business move forward.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5 lg:gap-10">

          {/* Contact Information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">

            {contactCards.map((card, index) => {
              const Icon = card.icon
              const isGreen = card.accent === 'green'

              const content = (
                <>
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110 ${
                        isGreen
                          ? 'bg-green-500/10 text-green-400 group-hover:bg-green-500/20'
                          : 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20'
                      }`}
                    >
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-white">
                        {card.title}
                      </h3>

                      {card.value && (
                        <p
                          className={`mt-1 break-all text-sm transition ${
                            isGreen
                              ? 'text-slate-400 group-hover:text-green-400'
                              : 'text-slate-400 group-hover:text-blue-400'
                          }`}
                        >
                          {card.value}
                        </p>
                      )}
                    </div>

                    {card.href && (
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400"
                      />
                    )}
                  </div>

                  <p className="mt-4 text-xs leading-6 text-slate-500">
                    {card.description}
                  </p>
                </>
              )

              const cardClass =
                'group rounded-2xl border border-white/10 bg-[#111a2b]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#152239] sm:p-6'

              return card.href ? (
                <a
                  key={card.title}
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noopener noreferrer' : undefined}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className={cardClass}
                >
                  {content}
                </a>
              ) : (
                <div
                  key={card.title}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className={cardClass}
                >
                  {content}
                </div>
              )
            })}

            {/* Availability note */}
            <div className="flex items-center gap-3 rounded-2xl border border-blue-500/15 bg-blue-500/[0.05] p-4 sm:p-5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
              </span>

              <p className="text-xs leading-5 text-slate-400">
                Ready to discuss your next digital project? Send us an enquiry.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 shadow-2xl shadow-black/10 sm:rounded-3xl sm:p-8 lg:col-span-3 lg:p-9 dc-fade-up">

            <div className="border-b border-white/10 pb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Project Enquiry
              </span>

              <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                Tell Us About Your Project
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Share a few details so we can understand your requirements.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              {/* Name and Mobile */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Your Name <span className="text-blue-400">*</span>
                  </label>

                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Mobile Number <span className="text-blue-400">*</span>
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                      required
                      type="tel"
                      name="mobileNumber"
                      value={form.mobileNumber}
                      onChange={handleChange}
                      autoComplete="tel-national"
                      inputMode="numeric"
                      pattern="[6-9][0-9]{9}"
                      minLength={10}
                      maxLength={10}
                      title="Enter a valid 10-digit Indian mobile number."
                      placeholder="10-digit mobile number"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>
              </div>

              {/* Email and Company */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Email Address <span className="text-blue-400">*</span>
                  </label>

                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Company Name <span className="text-slate-500">(Optional)</span>
                  </label>

                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    autoComplete="organization"
                    placeholder="Your business name"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className={labelClass}>
                  Service Required <span className="text-blue-400">*</span>
                </label>

                <select
                  required
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={`${inputClass} appearance-none`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Website Development</option>
                  <option>Business Intelligence</option>
                  <option>Business Automation</option>
                  <option>Custom Business Systems</option>
                  <option>CRM Solutions</option>
                  <option>Data Analytics</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className={labelClass}>
                  Tell Us About Your Requirements{' '}
                  <span className="text-blue-400">*</span>
                </label>

                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  maxLength={2000}
                  placeholder="Describe your business, current challenges and what you want to achieve..."
                  className={`${inputClass} min-h-32 resize-y leading-7`}
                />

                <p className="mt-2 text-right text-xs text-slate-600">
                  {form.message.length}/2000 characters
                </p>
              </div>

              {/* Feedback */}
              {feedback.message && (
                <div
                  role="alert"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                    feedback.type === 'success'
                      ? 'border-green-500/20 bg-green-500/10 text-green-400'
                      : 'border-red-500/20 bg-red-500/10 text-red-400'
                  }`}
                >
                  {feedback.type === 'success' && (
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                  )}
                  <span>{feedback.message}</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-blue-900/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? 'Submitting Your Enquiry...' : 'Submit Enquiry'}

                {!loading && (
                  <Send
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  />
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                Your information will be used to respond to your project enquiry.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
