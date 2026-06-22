import { motion } from 'framer-motion'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero'
  showGlow?: boolean
  animate?: boolean
  className?: string
}

const sizes = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-20 h-20',
  xl: 'w-32 h-32',
  hero: 'w-48 h-48 md:w-64 md:h-64',
}

export default function Logo({ size = 'md', showGlow = true, animate = false, className = '' }: LogoProps) {
  const img = (
    <img
      src="/cartel-logo.png"
      alt="CARTEL AI"
      className={`${sizes[size]} object-contain ${showGlow ? 'logo-glow' : ''} ${className}`}
    />
  )

  if (animate) {
    return (
      <motion.div
        className="relative"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {showGlow && (
          <div className="absolute inset-0 blur-3xl bg-white/10 rounded-full scale-150" />
        )}
        {img}
      </motion.div>
    )
  }

  return <div className="relative">{img}</div>
}

export function LogoAvatar({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <div
      className={`rounded-full overflow-hidden border border-white/10 bg-black flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img src="/cartel-logo.png" alt="CARTEL AI" className="w-full h-full object-cover scale-150" />
    </div>
  )
}
