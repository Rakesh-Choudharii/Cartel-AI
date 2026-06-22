import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export default function GlassPanel({ children, className = '', hover = false, delay = 0 }: GlassPanelProps) {
  return (
    <motion.div
      className={`${hover ? 'glass-panel-hover' : 'glass-panel'} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
