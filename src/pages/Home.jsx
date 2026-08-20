import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Shield, Calendar, Users, Stethoscope, ChevronRight,
  Activity, Clock, Award, Search, ArrowRight, Star, HeartPulse
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import ServiceCard from '../components/ServiceCard'
import StatCard from '../components/StatCard'
import OfferCard from '../components/OfferCard'

const Home = () => {
  const services = [
    {
      icon: Stethoscope,
      title: 'Dental Care',
      description: 'Find experienced dentists for implants, braces, aligners, root canal treatment, and smile makeovers.',
      tag: '30% Off',
    },
    {
      icon: Activity,
      title: 'Diagnostic Centers',
      description: 'Book blood tests, health checkups, imaging services, and preventive health packages.',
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
      description: 'Consult experienced ENT specialists for ear, nose, and throat conditions.',
    },
  ]

  const stats = [
    { number: '500+', label: 'Verified Partners' },
    { number: '50K+', label: 'Patients Helped' },
    { number: '25+', label: 'Cities Covered' },
    { number: '8', label: 'Specialties' },
  ]

  const offers = [
    {
      title: 'Dental Treatments',
      subtitle: 'Limited Period Offer',
      highlight: 'Up to 30% Off',
      description: 'Braces, aligners, implants, root canal treatment and smile makeovers. Mention this offer while booking.',
      tag: 'Dental Care',
      color: 'teal',
    },
    {
      title: 'Full Body Checkup',
      subtitle: 'Preventive Health',
      highlight: 'From ₹999',
      description: 'Blood tests, imaging services and preventive health packages. Compare packages across trusted diagnostic centers.',
      tag: 'Diagnostics',
      color: 'coral',
    },
    {
      title: 'Skin & Hair Consult',
      subtitle: 'New Patient Offer',
      highlight: 'First One Free',
      description: 'Talk to experienced dermatologists and hair specialists. Get a clear treatment plan first, then decide.',
      tag: 'Skin & Hair',
      color: 'purple',
    },
  ]

  return (
    <div className="overflow-hidden">
      {/* HERO — Top-aligned, clean */}
      <section className="relative pt-24 lg:pt-20" style={{ backgroundColor: '#eaeaea' }}>
        <div className="section-padding max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            
            {/* LEFT — Doctor Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-start justify-center lg:justify-start pt-2"
            >
              <div className="relative w-full max-w-[480px]">
                <img 
                  src="/images/main-doc.jpg" 
                  alt="Doctor"
                  className="w-full h-auto object-contain"
                />

                {/* Floating pill — Specialists */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="stat-pill"
                  style={{ top: '8%', left: '-5%' }}
                >
                  <div className="w-9 h-9 rounded-full bg-blue-400/30 flex items-center justify-center">
                    <Stethoscope className="w-4 h-4 text-blue-200" />
                  </div>
                  <div>
                    <div className="text-[11px] text-white/70">Specialists</div>
                    <div className="text-sm font-bold">+120 <span className="text-[11px] font-normal text-white/60">Drs</span></div>
                  </div>
                </motion.div>

                {/* Floating pill — Counseling */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="stat-pill"
                  style={{ top: '35%', right: '-3%' }}
                >
                  <div className="w-9 h-9 rounded-full bg-yellow-400/30 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-yellow-200" />
                  </div>
                  <div>
                    <div className="text-[11px] text-white/70">Counseling</div>
                    <div className="text-sm font-bold">1:45 <span className="text-[11px] font-normal text-white/60">Hours</span></div>
                  </div>
                </motion.div>

                {/* Floating pill — Lab Tests */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  className="stat-pill"
                  style={{ bottom: '25%', left: '2%' }}
                >
                  <div className="w-9 h-9 rounded-full bg-pink-400/30 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-pink-200" />
                  </div>
                  <div>
                    <div className="text-[11px] text-white/70">Lab Tests</div>
                    <div className="text-sm font-bold">14/25 <span className="text-[11px] font-normal text-white/60">Results</span></div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* RIGHT — Content, top-aligned */}
            <div className="pt-2 lg:pl-8">

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="heading-xl text-cw-text mb-5"
              >
                Your Health,<br />
                <span className="text-gradient">Our Priority</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-base text-cw-muted mb-6 max-w-md leading-relaxed"
              >
                Find trusted doctors, diagnostic centers, and healthcare specialists — all in one place. 
                Book appointments quickly and make quality healthcare accessible.
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="flex flex-wrap gap-4 mb-10"
              >
                <Link to="/services" className="pill-btn-primary flex items-center gap-2 text-base px-8 py-3.5">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </Link>
                <Link to="/services" className="pill-btn-outline flex items-center gap-2 text-base px-8 py-3.5">
                  <Search className="w-5 h-5" />
                  Explore Services
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-padding py-20" style={{ backgroundColor: '#eaeaea' }}>
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-8 sm:p-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <StatCard key={i} {...stat} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section-padding pb-20" style={{ backgroundColor: '#eaeaea' }}>
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="flex items-end justify-between mb-10">
            <div>
              <span className="text-sm font-semibold text-cw-primary uppercase tracking-wider">Our Services</span>
              <h2 className="heading-lg text-cw-text mt-2">Healthcare solutions for<br />your everyday needs</h2>
            </div>
            <Link to="/services" className="hidden sm:flex items-center gap-2 text-cw-primary font-medium hover:gap-3 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section className="section-padding pb-20" style={{ backgroundColor: '#eaeaea' }}>
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sm font-semibold text-cw-primary uppercase tracking-wider">Limited Offers</span>
            <h2 className="heading-lg text-cw-text mt-2">Exclusive Deals For You</h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {offers.map((offer, i) => (
              <OfferCard key={i} {...offer} delay={i * 0.15} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS PREVIEW */}
      <section className="section-padding pb-20" style={{ backgroundColor: '#eaeaea' }}>
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="glass-card rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cw-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-sm font-semibold text-cw-primary uppercase tracking-wider">How It Works</span>
                <h2 className="heading-lg text-cw-text mt-2 mb-4">Getting care is simple</h2>
                <p className="body-text mb-8 max-w-md">
                  From search to treatment, we guide you through every step. 
                  No confusion, no waiting — just quality healthcare at your fingertips.
                </p>
                <Link to="/how-it-works" className="pill-btn-primary inline-flex items-center gap-2">
                  See The Process <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {[
                  { step: '01', title: 'Search', desc: 'Choose the healthcare service you need' },
                  { step: '02', title: 'Connect', desc: 'Our team finds the right provider for you' },
                  { step: '03', title: 'Book', desc: 'Schedule at your preferred time' },
                  { step: '04', title: 'Get Treated', desc: 'Visit the clinic and receive quality care' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-center gap-4 glass-card rounded-2xl p-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-cw-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-cw-primary">{item.step}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-cw-text">{item.title}</div>
                      <div className="text-sm text-cw-muted">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding pb-20" style={{ backgroundColor: '#eaeaea' }}>
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cw-primary/10 via-transparent to-cw-accent/10" />
              <div className="relative z-10">
                <h2 className="heading-lg text-cw-text mb-4">Ready to Make Healthcare Simpler?</h2>
                <p className="body-text mb-8 max-w-lg mx-auto">
                  Find the right healthcare provider and take the next step toward better care.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="/services" className="pill-btn-primary">Book Appointment</Link>
                  <Link to="/contact" className="pill-btn-outline">Contact Us</Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default Home

