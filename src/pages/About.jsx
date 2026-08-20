import { motion } from 'framer-motion'
import { Shield, Users, Calendar, Eye, Heart, Award, Clock, MapPin } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Verified Healthcare Partners',
      desc: 'We work with hospitals, clinics and centers that are checked before they join our network.',
    },
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      desc: 'Share your requirement once and we help you lock a convenient slot.',
    },
    {
      icon: Users,
      title: 'Trusted Specialists',
      desc: 'Reach qualified doctors across the specialties you are looking for.',
    },
    {
      icon: Eye,
      title: 'Transparent Guidance',
      desc: 'Clear information about your options, so you can decide with confidence.',
    },
    {
      icon: Heart,
      title: 'Multiple Specialties',
      desc: 'Dental, diagnostics, skin and hair, ENT, orthopedics and more in one place.',
    },
    {
      icon: Clock,
      title: 'Quick Patient Support',
      desc: 'A responsive team to answer questions before and after your appointment.',
    },
    {
      icon: Award,
      title: 'Affordable Options',
      desc: 'Compare options across providers and choose what fits your budget.',
    },
    {
      icon: MapPin,
      title: 'Personalized Assistance',
      desc: 'Guidance matched to your condition, location and preferred timing.',
    },
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="section-padding pt-12 pb-16">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h1 className="heading-xl text-cw-text mt-3 mb-6">
              Connecting Patients With <span className="text-gradient">Trusted Healthcare</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatedSection delay={0}>
              <div className="glass-card rounded-3xl p-8 sm:p-10 h-full">
                <div className="w-12 h-12 rounded-2xl bg-cw-primary/10 flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6 text-cw-primary" />
                </div>
                <h3 className="heading-md text-cw-text mb-3">Our Mission</h3>
                <p className="body-text">
                  To simplify healthcare by connecting every patient with trusted medical professionals 
                  and making quality healthcare accessible, transparent, and convenient.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="glass-card rounded-3xl p-8 sm:p-10 h-full">
                <div className="w-12 h-12 rounded-2xl bg-cw-accent/20 flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-cw-accent" />
                </div>
                <h3 className="heading-md text-cw-text mb-3">Our Vision</h3>
                <p className="body-text">
                  To become India's most trusted healthcare discovery and patient assistance platform 
                  by empowering people to make better healthcare decisions.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sm font-semibold text-cw-primary uppercase tracking-wider">Why The CareWing</span>
            <h2 className="heading-lg text-cw-text mt-2">Why Choose CareWing?</h2>
            <p className="body-text mt-3 max-w-lg mx-auto">
              Simple, trusted, and patient-focused healthcare discovery.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-3xl p-6 hover:shadow-soft-lg transition-shadow duration-500"
              >
                <div className="w-11 h-11 rounded-xl bg-cw-primary/10 flex items-center justify-center mb-4">
                  <val.icon className="w-5 h-5 text-cw-primary" />
                </div>
                <h4 className="font-semibold text-cw-text mb-2 text-sm">{val.title}</h4>
                <p className="text-xs text-cw-muted leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Banner */}
      <section className="section-padding pb-20">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-10 sm:p-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cw-primary/10 via-transparent to-cw-primary/5" />
              <div className="relative z-10 max-w-2xl">
                <h2 className="heading-lg text-cw-text mb-4">Healthcare Shouldn't Be Complicated</h2>
                <p className="body-text mb-6">
                  Whether you need a dental consultation, diagnostic tests, skin and hair treatment, 
                  ENT care, orthopedic services, or other healthcare solutions — The CareWing helps 
                  you discover verified providers and schedule appointments with ease.
                </p>
                <div className="flex flex-wrap gap-8">
                  <div>
                    <div className="text-2xl font-bold text-cw-text">2019</div>
                    <div className="text-sm text-cw-muted">Founded</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-cw-text">500+</div>
                    <div className="text-sm text-cw-muted">Partner Clinics</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-cw-text">50K+</div>
                    <div className="text-sm text-cw-muted">Happy Patients</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default About

