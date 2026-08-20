import { motion } from 'framer-motion'

const StatCard = ({ number, label, suffix = '', prefix = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-3xl p-6 text-center hover:shadow-soft-lg transition-shadow duration-500"
    >
      <div className="text-3xl sm:text-4xl font-bold text-cw-text mb-1">
        {prefix}{number}{suffix}
      </div>
      <div className="text-sm text-cw-muted">{label}</div>
    </motion.div>
  )
}

export default StatCard
