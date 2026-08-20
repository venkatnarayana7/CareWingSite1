import { motion } from 'framer-motion'
import { ArrowRight, Tag } from 'lucide-react'

const OfferCard = ({ title, subtitle, highlight, description, tag, color = 'teal', delay = 0 }) => {
  const colorMap = {
    teal: 'from-cw-primary/20 to-cw-primary/5 text-cw-primary',
    coral: 'from-orange-400/20 to-orange-400/5 text-orange-500',
    purple: 'from-violet-400/20 to-violet-400/5 text-violet-500',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <div className="glass-card rounded-3xl p-6 sm:p-8 h-full relative overflow-hidden hover:shadow-soft-lg transition-all duration-500">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorMap[color]} rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/2`} />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-4 h-4 text-cw-primary" />
            <span className="text-xs font-semibold text-cw-primary uppercase tracking-wider">{tag}</span>
          </div>

          <h3 className="heading-md text-cw-text mb-1">{title}</h3>
          <p className="text-sm text-cw-muted mb-3">{subtitle}</p>

          <div className="text-3xl font-bold text-cw-text mb-3">{highlight}</div>
          <p className="text-sm text-cw-muted mb-6">{description}</p>

          <button className="flex items-center gap-2 text-sm font-medium text-cw-primary group-hover:gap-3 transition-all">
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default OfferCard
