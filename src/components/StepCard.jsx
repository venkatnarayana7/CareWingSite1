import { motion } from 'framer-motion'

const StepCard = ({ number, title, description, icon: Icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="glass-card rounded-3xl p-6 sm:p-8 h-full hover:shadow-soft-lg transition-shadow duration-500">
        <div className="flex items-start justify-between mb-6">
          <div className="w-14 h-14 rounded-2xl bg-cw-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-cw-primary" />
          </div>
          <span className="text-4xl font-bold text-cw-primary/20">{number}</span>
        </div>
        <h3 className="heading-md text-cw-text mb-2">{title}</h3>
        <p className="body-text text-sm">{description}</p>
      </div>
    </motion.div>
  )
}

export default StepCard
