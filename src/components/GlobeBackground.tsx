import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
}

export default function GlobeBackground({ intensity = 1 }: { intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let rotation = 0
    const particles: Particle[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const initParticles = () => {
      particles.length = 0
      const count = Math.floor((canvas.width * canvas.height) / 25000)
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.3,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.4 + 0.1,
        })
      }
    }

    const drawGlobe = (cx: number, cy: number, radius: number) => {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(rotation)

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
      gradient.addColorStop(0, `rgba(255,255,255,${0.03 * intensity})`)
      gradient.addColorStop(0.7, `rgba(255,255,255,${0.01 * intensity})`)
      gradient.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(0, 0, radius, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = `rgba(255,255,255,${0.06 * intensity})`
      ctx.lineWidth = 0.5

      for (let lat = -80; lat <= 80; lat += 20) {
        const latRad = (lat * Math.PI) / 180
        const y = Math.sin(latRad) * radius
        const r = Math.cos(latRad) * radius
        ctx.beginPath()
        ctx.ellipse(0, y, r, r * 0.15, 0, 0, Math.PI * 2)
        ctx.stroke()
      }

      for (let lon = 0; lon < 360; lon += 20) {
        const lonRad = ((lon + rotation * 30) * Math.PI) / 180
        ctx.beginPath()
        for (let lat = -90; lat <= 90; lat += 2) {
          const latRad = (lat * Math.PI) / 180
          const x = Math.cos(latRad) * Math.sin(lonRad) * radius
          const y = Math.sin(latRad) * radius
          const z = Math.cos(latRad) * Math.cos(lonRad)
          if (z > -0.1) {
            if (lat === -90) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
        }
        ctx.strokeStyle = `rgba(255,255,255,${0.04 * intensity * (0.5 + Math.cos(lonRad) * 0.5)})`
        ctx.stroke()
      }

      ctx.strokeStyle = `rgba(255,255,255,${0.08 * intensity})`
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.3, radius * 0.35, Math.PI / 6, 0, Math.PI * 2)
      ctx.stroke()

      ctx.restore()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cx = canvas.width / 2
      const cy = canvas.height / 2
      const radius = Math.min(canvas.width, canvas.height) * 0.35

      drawGlobe(cx, cy, radius)

      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${p.opacity * intensity})`
        ctx.fill()
      })

      rotation += 0.002
      animationId = requestAnimationFrame(animate)
    }

    resize()
    initParticles()
    animate()

    window.addEventListener('resize', () => {
      resize()
      initParticles()
    })

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [intensity])

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    />
  )
}
