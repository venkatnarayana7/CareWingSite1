import { motion } from 'framer-motion'
import { 
  Stethoscope, Activity, Shield, Users, Bone, Eye, Pill, HeartPulse, 
  Search, Filter, ArrowRight 
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import ServiceCard from '../components/ServiceCard'

const Services = () => {
  const allServices = [
    {
      icon: Stethoscope,
      title: 'Dental Care',
      description: 'Find experienced dentists for implants, braces, aligners, root canal treatment, smile makeovers, and general dentistry.',
      tag: 'Popular',
    },
    {
      icon: Activity,
      title: 'Diagnostic Centers',
      description: 'Book blood tests, health checkups, imaging services, and preventive health packages from trusted labs.',
      tag: 'From ₹999',
    },
    {
      icon: Shield,
      title: 'Skin & Hair Care',
      description: 'Connect with dermatologists and hair specialists for advanced skin and hair treatments.',
      tag: 'Free Consult',
    },
    {
      icon: Users,
      title: 'ENT Care',
      description: 'Consult experienced ENT specialists for ear, nose, and throat conditions with expert guidance.',
    },
    {
      icon: Bone,
      title: 'Orthopedic Care',
      description: 'Find orthopedic experts for joint pain, fractures, sports injuries, spine care, and physiotherapy.',
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: 'Order prescription medicines, wellness essentials, and healthcare products from trusted pharmacies.',
    },
    {
      icon: Eye,
      title: 'Eye Care',
      description: 'Consult eye specialists for cataract surgery, LASIK, glaucoma care, and routine vision check-ups.',
    },
    {
      icon: HeartPulse,
      title: 'Other Healthcare',
      description: 'Discover healthcare professionals and solutions for a wide range of medical needs beyond the usual.',
    },
  ]

  const categories = ['All', 'Popular', 'Diagnostics', 'Consultation', 'Surgery', 'Wellness']

  return (
    <div className="overflow-hidden">
      {/* Header */}
      <section className="section-padding pt-12 pb-16">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center max-w-2xl mx-auto">
            <h1 className="heading-xl text-cw-text mt-3 mb-4">Healthcare solutions for your everyday needs</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="section-padding pb-10">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cw-muted" />
                <input
                  type="text"
                  placeholder="Search services, symptoms, or specialists..."
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/60 border border-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-cw-primary/30 transition-all"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                {categories.map((cat, i) => (
                  <button
                    key={cat}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      i === 0
                        ? 'bg-cw-primary text-white shadow-glow'
                        : 'bg-white/60 text-cw-muted hover:bg-white hover:text-cw-text'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <button className="w-10 h-10 rounded-xl bg-white/60 flex items-center justify-center shrink-0 hover:bg-white transition-colors">
                <Filter className="w-4 h-4 text-cw-muted" />
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {allServices.map((service, i) => (
              <ServiceCard key={i} {...service} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cw-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                <div>
                  <h3 className="heading-md text-cw-text mb-2">Can't find what you're looking for?</h3>
                  <p className="body-text max-w-md">
                    Our care team can help you find the right specialist or service for your specific needs.
                  </p>
                </div>
                <button className="pill-btn-primary flex items-center gap-2 shrink-0">
                  Talk to Care Team <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default Services

