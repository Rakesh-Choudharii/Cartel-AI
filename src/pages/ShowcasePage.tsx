import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import GlobeBackground from '../components/GlobeBackground'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'

const screens = [
  { title: 'Landing Page', desc: 'Futuristic public launch page', route: '/', tag: 'Marketing' },
  { title: 'Onboarding', desc: '4-step intelligence network setup', route: '/onboarding', tag: 'Onboarding' },
  { title: 'Home Dashboard', desc: 'Command center with quick actions', route: '/app', tag: 'Dashboard' },
  { title: 'Chat Interface', desc: 'ChatGPT-level conversational AI', route: '/app/chat', tag: 'Core' },
  { title: 'Deep Research', desc: 'Multi-source autonomous research', route: '/app/research', tag: 'Research' },
  { title: 'Agent Workspace', desc: 'Multi-agent collaboration hub', route: '/app/agents', tag: 'Agents' },
  { title: 'Memory System', desc: 'Persistent knowledge management', route: '/app/memory', tag: 'Memory' },
  { title: 'Documents', desc: 'Knowledge base & file analysis', route: '/app/documents', tag: 'Knowledge' },
  { title: 'Automations', desc: 'Workflow automation pipeline', route: '/app/automations', tag: 'Automation' },
  { title: 'Settings', desc: 'Models, privacy & configuration', route: '/app/settings', tag: 'Settings' },
]

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-cartel-black relative">
      <GlobeBackground intensity={0.4} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <Logo size="md" showGlow />
            <div>
              <h1 className="text-2xl font-bold chrome-text">Product Showcase</h1>
              <p className="text-sm text-cartel-silver">CARTEL AI — Complete UI System · 16:9</p>
            </div>
          </div>
          <Link to="/" className="btn-secondary text-xs flex items-center gap-2">
            Launch App <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {screens.map((screen, i) => (
            <motion.div
              key={screen.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <Link to={screen.route}>
                <GlassPanel hover className="overflow-hidden group">
                  <div className="aspect-showcase relative bg-gradient-to-br from-white/[0.03] to-black flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/[0.06] rounded-full" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/[0.04] rounded-full" />
                    </div>
                    <Logo size="lg" showGlow className="relative z-10 group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute top-4 right-4 feature-pill text-[10px]">{screen.tag}</span>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-white/90">{screen.title}</h3>
                      <p className="text-xs text-cartel-silver mt-1">{screen.desc}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-cartel-silver group-hover:text-white transition-colors" />
                  </div>
                </GlassPanel>
              </Link>
            </motion.div>
          ))}
        </div>

        <GlassPanel className="mt-12 p-8 text-center">
          <p className="text-cartel-silver text-sm max-w-2xl mx-auto">
            CARTEL AI — Enterprise-grade autonomous intelligence network.
            Built for the enterprises of 2030 with world-class SaaS design quality.
          </p>
        </GlassPanel>
      </div>
    </div>
  )
}
