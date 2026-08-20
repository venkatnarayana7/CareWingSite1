import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const ServiceCard = ({ icon: Icon, title, description, tag, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group"
    >
      <Link to="/services" className="block">
        <div className="glass-card rounded-3xl p-6 sm:p-8 h-full hover:shadow-soft-lg transition-shadow duration-500">
          <div className="flex items-start justify-between mb-5">
            <div className="w-12 h-12 rounded-2xl bg-cw-primary/10 flex items-center justify-center group-hover:bg-cw-primary group-hover:shadow-glow transition-all duration-500">
              <Icon className="w-5 h-5 text-cw-primary group-hover:text-white transition-colors duration-500" />
            </div>
            {tag && (
              <span className="px-3 py-1 rounded-full bg-cw-accent/20 text-cw-secondary text-xs font-semibold">
                {tag}
              </span>
            )}
          </div>
          <h3 className="heading-md text-cw-text mb-2 group-hover:text-cw-primary transition-colors">
            {title}
          </h3>
          <p className="body-text text-sm mb-4 line-clamp-2">{description}</p>
          <div className="flex items-center gap-1 text-cw-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span>Learn more</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ServiceCard
