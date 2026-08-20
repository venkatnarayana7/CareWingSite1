import { motion } from 'framer-motion'
import { Search, MessageCircle, Calendar, Stethoscope, CheckCircle, ArrowRight } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import StepCard from '../components/StepCard'
import { Link } from 'react-router-dom'

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      number: '01',
      title: 'Search',
      description: 'Choose the healthcare service you need from our wide range of specialties. Use our smart search to filter by location, symptoms, or provider type.',
    },
    {
      icon: MessageCircle,
      number: '02',
      title: 'Connect',
      description: 'Our team helps you find the right healthcare provider based on your needs, budget, and location. We verify every partner before recommending.',
    },
    {
      icon: Calendar,
      number: '03',
      title: 'Book',
      description: 'Schedule your appointment at your preferred time. Receive instant confirmation and reminders so you never miss a visit.',
    },
    {
      icon: Stethoscope,
      number: '04',
      title: 'Get Treated',
      description: 'Visit the clinic or hospital and receive quality healthcare. We follow up to ensure your experience was smooth and satisfactory.',
    },
  ]

  const benefits = [
    'No more calling multiple clinics for availability',
    'Compare prices and packages transparently',
    'Verified reviews from real patients',
    'End-to-end care coordination',
    'Post-appointment follow-up support',
    'Exclusive discounts for CareWing users',
  ]

  return (
    <div className="overflow-hidden">
      {/* Header */}
      <section className="section-padding pt-12 pb-16">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center max-w-2xl mx-auto">
            <h1 className="heading-xl text-cw-text mt-3 mb-4">How It Works</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Steps */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <StepCard key={i} {...step} delay={i * 0.12} />
            ))}
          </div>

          {/* Connector line - desktop only */}
          <div className="hidden lg:block mt-8">
            <div className="glass-card rounded-3xl p-8">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-cw-primary/30 via-cw-primary to-cw-primary/30 -translate-y-1/2" />
                {steps.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
                    className="relative z-10 w-10 h-10 rounded-full bg-cw-primary flex items-center justify-center shadow-glow"
                  >
                    <CheckCircle className="w-5 h-5 text-white" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-sm font-semibold text-cw-primary uppercase tracking-wider">Benefits</span>
              <h2 className="heading-lg text-cw-text mt-2 mb-6">Why patients love our process</h2>
              <div className="space-y-4">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-cw-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-cw-primary" />
                    </div>
                    <span className="text-cw-text text-sm">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-cw-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="text-6xl font-bold text-cw-primary/10 mb-4">"</div>
                  <p className="text-cw-text text-lg leading-relaxed mb-6 -mt-8">
                    I used to spend hours calling clinics for appointments. With CareWing, I found a 
                    verified dermatologist, compared prices, and booked — all in under 10 minutes.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cw-primary/10 flex items-center justify-center">
                      <span className="text-sm font-bold text-cw-primary">RP</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-cw-text">Rahul Patel</div>
                      <div className="text-xs text-cw-muted">Bangalore</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cw-primary/10 via-transparent to-cw-accent/10" />
              <div className="relative z-10">
                <h2 className="heading-lg text-cw-text mb-4">Start Your Healthcare Journey</h2>
                <p className="body-text mb-8 max-w-lg mx-auto">
                  Experience the simplest way to find and book quality healthcare in your city.
                </p>
                <Link to="/services" className="pill-btn-primary inline-flex items-center gap-2">
                  Find a Doctor <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default HowItWorks

