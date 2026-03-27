import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
            Contact
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Get In Touch
          </h2>
          <p className="mt-4 text-dark-300 max-w-2xl mx-auto">
            Call, email, or fill out the form below for a free estimate.
            We respond to all inquiries within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-6">
            <a
              href="tel:5208911004"
              className="flex items-start gap-4 group p-4 rounded-xl hover:bg-dark-800/50 transition-colors"
            >
              <div className="w-12 h-12 shrink-0 bg-brand-500/10 rounded-lg flex items-center justify-center text-brand-400 group-hover:bg-brand-500/20 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Phone</h3>
                <p className="text-dark-400 text-sm mt-1">(520) 891-1004</p>
              </div>
            </a>

            <a
              href="mailto:onestophandymanservice@yahoo.com"
              className="flex items-start gap-4 group p-4 rounded-xl hover:bg-dark-800/50 transition-colors"
            >
              <div className="w-12 h-12 shrink-0 bg-brand-500/10 rounded-lg flex items-center justify-center text-brand-400 group-hover:bg-brand-500/20 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Email</h3>
                <p className="text-dark-400 text-sm mt-1">onestophandymanservice@yahoo.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-4">
              <div className="w-12 h-12 shrink-0 bg-brand-500/10 rounded-lg flex items-center justify-center text-brand-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Service Area</h3>
                <p className="text-dark-400 text-sm mt-1">
                  Tucson, AZ &amp; surrounding areas
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-dark-800/50 border border-brand-500/30 rounded-xl p-8 sm:p-10 text-center">
                <div className="w-16 h-16 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="mt-2 text-dark-400">
                  Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-dark-300 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                      placeholder="(xxx) xxx-xxxx"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-2">
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors resize-none"
                    placeholder="Describe your project or issue..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-500 hover:bg-brand-400 text-white font-bold py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
