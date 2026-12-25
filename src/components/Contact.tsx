import { useState } from 'react'
import { socialLinks } from '@/data/portfolio'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'd487ed1b-0ec8-4922-ab63-8bc6304dc1b9',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setFormData({ name: '', email: '', phone: '', message: '' })
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
      } else {
        setError('Failed to send message. Please try again.')
      }
    } catch (err) {
      setError('Error sending message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="border-t border-white/[0.06] px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="section-kicker mb-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Let's connect</p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Have an idea worth building?</h2>
          <p className="contact-description mt-5 text-lg leading-8 text-slate-400">
            Whether you have a project, a collaboration, or a role in mind, I'd be glad to hear about it.
          </p>
        </div>

        {/* Contact Form & Social Links Side by Side */}
        <div className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact-input w-full rounded-lg border border-white/[0.08] bg-[#0d1322] px-5 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-sky-300/50"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact-input rounded-lg border border-white/[0.08] bg-[#0d1322] px-5 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-sky-300/50"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone (Optional)"
                  value={formData.phone}
                  onChange={handleChange}
                  className="contact-input rounded-lg border border-white/[0.08] bg-[#0d1322] px-5 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-sky-300/50"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="contact-input w-full resize-none rounded-lg border border-white/[0.08] bg-[#0d1322] px-5 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-sky-300/50"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-sky-300 px-8 py-4 font-bold text-[#09111f] transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>

              {submitted && (
                <p className="text-center text-accent font-medium">
                  ✅ Message sent successfully! I'll get back to you soon.
                </p>
              )}

              {error && (
                <p className="text-center text-red-400 font-medium">
                  ❌ {error}
                </p>
              )}
            </form>
          </div>

          {/* Social Links Sidebar */}
          <div className="md:col-span-1 flex flex-col gap-4 justify-start">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card rounded-lg border border-white/[0.08] bg-[#0d1322] px-5 py-4 text-center font-bold text-slate-300 transition-all hover:-translate-y-1 hover:border-sky-300/30 hover:text-sky-200"
              >
                {link.icon} <br /> {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
