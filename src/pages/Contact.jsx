import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
    { icon: Mail, label: 'Email', value: 'hello@thecarewing.com' },
    { icon: MapPin, label: 'Address', value: 'Bangalore, Karnataka, India' },
    { icon: Clock, label: 'Hours', value: 'Mon - Sat: 9AM - 8PM' },
  ]

  return (
    <div className="overflow-hidden">
      <section className="section-padding pt-12 pb-16">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-semibold text-cw-primary uppercase tracking-wider">Get In Touch</span>
            <h1 className="heading-xl text-cw-text mt-3 mb-4">Contact Us</h1>
            <p className="body-text">
              Have questions? We're here to help. Fill in the form and our team will get back to you quickly.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <AnimatedSection>
                <div className="glass-card rounded-3xl p-8 mb-6">
                  <h3 className="heading-md text-cw-text mb-2">Your Health. Our Priority.</h3>
                  <p className="body-text text-sm mb-6">
                    Verified healthcare partners, guided appointment support, and questions answered quickly.
                  </p>
                  <div className="space-y-4">
                    {contactInfo.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="flex items-center gap-4"
                      >
                        <div className="w-10 h-10 rounded-xl bg-cw-primary/10 flex items-center justify-center shrink-0">
                          <item.icon className="w-4 h-4 text-cw-primary" />
                        </div>
                        <div>
                          <div className="text-xs text-cw-muted">{item.label}</div>
                          <div className="text-sm font-medium text-cw-text">{item.value}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="glass-card rounded-3xl p-6">
                  <h4 className="font-semibold text-cw-text mb-2 text-sm">Emergency?</h4>
                  <p className="text-xs text-cw-muted mb-3">
                    For medical emergencies, please call your local emergency services or visit the nearest hospital.
                  </p>
                  <a href="tel:108" className="inline-flex items-center gap-2 text-sm font-medium text-red-500">
                    <Phone className="w-4 h-4" /> Dial 108
                  </a>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-3">
              <AnimatedSection delay={0.1}>
                <div className="glass-card rounded-3xl p-8 sm:p-10">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 rounded-full bg-cw-primary/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-cw-primary" />
                      </div>
                      <h3 className="heading-md text-cw-text mb-2">Message Sent!</h3>
                      <p className="body-text text-sm">We'll get back to you within 24 hours.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-cw-text mb-2">Full Name</label>
                          <input required type="text" placeholder="John Doe"
                            className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-cw-primary/30 transition-all"
                            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-cw-text mb-2">Email</label>
                          <input required type="email" placeholder="john@example.com"
                            className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-cw-primary/30 transition-all"
                            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-cw-text mb-2">Phone</label>
                          <input type="tel" placeholder="+91 98765 43210"
                            className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-cw-primary/30 transition-all"
                            value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-cw-text mb-2">Service Needed</label>
                          <select
                            className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-cw-primary/30 transition-all appearance-none"
                            value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                            <option value="">Select a service</option>
                            <option>Dental Care</option>
                            <option>Diagnostics</option>
                            <option>Skin & Hair</option>
                            <option>ENT Care</option>
                            <option>Orthopedics</option>
                            <option>Eye Care</option>
                            <option>Pharmacy</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-cw-text mb-2">Message</label>
                        <textarea required rows={4} placeholder="Tell us what you need..."
                          className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-cw-primary/30 transition-all resize-none"
                          value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                      </div>
                      <button type="submit" className="pill-btn-primary w-full flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" /> Send Message
                      </button>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
