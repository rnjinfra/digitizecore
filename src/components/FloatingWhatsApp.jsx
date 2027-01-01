
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

const WHATSAPP_NUMBER = '918888538108'

const enquiryOptions = [
  'Website Development',
  'Business Dashboards',
  'Business Automation',
  'CRM Solutions',
  'Data Analytics',
  'Custom Business Solutions',
  'General Enquiry',
]

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedEnquiry, setSelectedEnquiry] = useState('')
  const [details, setDetails] = useState('')

  const openWhatsApp = () => {
    if (!selectedEnquiry) return

    const message = `Hello DigitizeCore,

I would like to enquire about: ${selectedEnquiry}

Additional Details:
${details.trim() || 'Not provided'}

Please share more information about your services.

Thank you.`

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  const togglePopup = () => {
    setIsOpen((prev) => !prev)
  }

  return createPortal(
    <>
      {/* WhatsApp Enquiry Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 z-[9999] flex max-h-[calc(100dvh-8rem)] w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:right-6">

          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                How can we help you?
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Select the type of enquiry you'd like to make.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close enquiry popup"
              className="shrink-0 rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          {/* Enquiry Options */}
          <div className="space-y-2 overflow-y-auto p-5">
            {enquiryOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedEnquiry(option)}
                aria-pressed={selectedEnquiry === option}
                className={`w-full rounded-xl border p-3 text-left text-sm font-medium transition ${
                  selectedEnquiry === option
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-slate-200 text-slate-700 hover:border-green-400 hover:bg-green-50'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  {option}
                  {selectedEnquiry === option && (
                    <span className="text-green-600">✓</span>
                  )}
                </span>
              </button>
            ))}

            {/* Additional Details */}
            <div className="pt-2">
              <label
                htmlFor="whatsapp-details"
                className="mb-2 block text-sm font-semibold text-slate-800"
              >
                Additional Requirements
                <span className="font-normal text-slate-400"> (Optional)</span>
              </label>

              <textarea
                id="whatsapp-details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell us briefly about your project or requirements..."
                rows={3}
                maxLength={1000}
                className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div className="border-t border-slate-100 bg-white p-5">
            <button
              type="button"
              onClick={openWhatsApp}
              disabled={!selectedEnquiry}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white transition hover:bg-[#20BA5A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                fill="currentColor"
                className="h-6 w-6 shrink-0"
              >
                <path d="M16 3C8.83 3 3 8.83 3 16c0 2.3.6 4.55 1.74 6.53L3 29l6.66-1.7A12.93 12.93 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16 3Zm0 23.6c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.95 1.01 1.05-3.84-.27-.42A10.55 10.55 0 1 1 16 26.6Zm5.79-7.91c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.84 1.04-1.03 1.25-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.61-1.58-.97-.86-1.62-1.93-1.81-2.25-.19-.32-.02-.5.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.1 1.32 3.31c.16.22 2.27 3.47 5.5 4.86.77.33 1.37.52 1.84.67.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
              </svg>

              Continue to WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <button
        type="button"
        onClick={togglePopup}
        aria-label={isOpen ? 'Close WhatsApp enquiry' : 'Open WhatsApp enquiry'}
        aria-expanded={isOpen}
        className="whatsapp-floating fixed bottom-5 right-4 z-[99999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-colors hover:bg-[#20BA5A] sm:bottom-6 sm:right-6"
      >
        {isOpen ? (
          <X size={28} />
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="currentColor"
            className="h-9 w-9"
          >
            <path d="M16 3C8.83 3 3 8.83 3 16c0 2.3.6 4.55 1.74 6.53L3 29l6.66-1.7A12.93 12.93 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16 3Zm0 23.6c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.95 1.01 1.05-3.84-.27-.42A10.55 10.55 0 1 1 16 26.6Zm5.79-7.91c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.84 1.04-1.03 1.25-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.61-1.58-.97-.86-1.62-1.93-1.81-2.25-.19-.32-.02-.5.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.1 1.32 3.31c.16.22 2.27 3.47 5.5 4.86.77.33 1.37.52 1.84.67.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
          </svg>
        )}
      </button>
    </>
    , document.body
  )
}
