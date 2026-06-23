import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Bot,
  Code2,
  Lightbulb,
  Palette,
  Play,
  Plus,
  Search,
  Settings2,
  Workflow,
} from 'lucide-react'
import { LogoAvatar } from '../components/Logo'
import GlassPanel from '../components/GlassPanel'

const agents = [
  {
    name: 'Research Agent',
    icon: Search,
    status: 'active',
    task: 'Analyzing market trends in autonomous AI',
    progress: 78,
    color: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    name: 'Coding Agent',
    icon: Code2,
    status: 'active',
    task: 'Building REST API authentication module',
    progress: 45,
    color: 'from-emerald-500/20 to-green-500/10',
  },
  {
    name: 'Planning Agent',
    icon: Lightbulb,
    status: 'idle',
    task: 'Awaiting new strategic planning request',
    progress: 0,
    color: 'from-amber-500/20 to-yellow-500/10',
  },
  {
    name: 'Automation Agent',
    icon: Workflow,
    status: 'active',
    task: 'Running email workflow automation pipeline',
    progress: 92,
    color: 'from-purple-500/20 to-violet-500/10',
  },
  {
    name: 'Creative Agent',
    icon: Palette,
    status: 'idle',
    task: 'Ready for content generation tasks',
    progress: 0,
    color: 'from-pink-500/20 to-rose-500/10',
  },
]

const collaboration = [
  { from: 'Research', to: 'Planning', message: 'Market data shared for Q3 strategy' },
  { from: 'Coding', to: 'Automation', message: 'API endpoints ready for integration' },
  { from: 'Planning', to: 'Creative', message: 'Campaign brief generated' },
]

export default function AgentsPage() {
  const navigate = useNavigate()

  const deployAgent = (slug: string) => {
    navigate(`/app/chat?agent=${slug}`)
  }

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Agents</h1>
          <p className="section-subtitle">Autonomous AI agents working in collaboration</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Create Agent
        </button>
      </header>

      <div className="max-w-6xl mx-auto space-y-4">
        <GlassPanel className="p-6 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
          <div className="relative flex items-center justify-center py-8">
            <div className="relative">
              <motion.div
                className="absolute inset-0 rounded-full border border-white/[0.06]"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{ width: 200, height: 200, margin: 'auto', top: 0, left: 0, right: 0, bottom: 0 }}
              />
              <LogoAvatar size={80} className="mx-auto" />
              <p className="text-center text-xs text-cartel-silver mt-4">Cartel Orchestrator</p>
              <p className="text-center text-[10px] text-emerald-400">3 agents active</p>
            </div>

            {agents.filter((a) => a.status === 'active').map((agent, i) => {
              const angle = (i * 120 - 90) * (Math.PI / 180)
              const radius = 160
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius
              return (
                <motion.div
                  key={agent.name}
                  className="absolute"
                  style={{ left: `calc(50% + ${x}px - 24px)`, top: `calc(50% + ${y}px - 24px)` }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                >
                  <div className="w-12 h-12 rounded-xl glass-panel flex items-center justify-center">
                    <agent.icon className="w-5 h-5 text-white/70" />
                  </div>
                  <span className="status-dot active absolute -top-1 -right-1" />
                </motion.div>
              )
            })}
          </div>
        </GlassPanel>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent, i) => (
            <GlassPanel key={agent.name} hover delay={i * 0.05} className={`p-5 bg-gradient-to-br ${agent.color}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center">
                    <agent.icon className="w-5 h-5 text-white/80" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{agent.name}</h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className={`status-dot ${agent.status === 'active' ? 'active' : 'bg-white/20'}`} />
                      <span className="text-[10px] text-cartel-silver capitalize">{agent.status}</span>
                    </div>
                  </div>
                </div>
                <button className="p-1.5 rounded-lg hover:bg-white/[0.05] text-cartel-silver">
                  <Settings2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs text-cartel-silver mb-4 line-clamp-2">{agent.task}</p>

              {agent.progress > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-[10px] text-cartel-silver mb-1">
                    <span>Progress</span>
                    <span>{agent.progress}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className="h-full bg-white/40 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${agent.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => deployAgent(agent.name.replace(' Agent', '').toLowerCase())}
                  className="flex-1 btn-ghost text-xs flex items-center justify-center gap-1 border border-white/[0.06]"
                >
                  <Play className="w-3 h-3" /> Deploy
                </button>
                <button
                  onClick={() => deployAgent(agent.name.replace(' Agent', '').toLowerCase())}
                  className="flex-1 btn-ghost text-xs border border-white/[0.06]"
                >
                  Configure
                </button>
              </div>
            </GlassPanel>
          ))}

          <GlassPanel hover className="p-5 flex flex-col items-center justify-center min-h-[200px] border-dashed border-white/[0.1] cursor-pointer">
            <Plus className="w-8 h-8 text-white/20 mb-3" />
            <span className="text-sm text-cartel-silver">Create Custom Agent</span>
          </GlassPanel>
        </div>

        <GlassPanel className="p-6" delay={0.3}>
          <div className="flex items-center gap-2 mb-4">
            <Bot className="w-4 h-4 text-white/60" />
            <h3 className="font-semibold text-sm">Agent Collaboration Feed</h3>
          </div>
          <div className="space-y-3">
            {collaboration.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02]"
              >
                <span className="text-xs font-medium text-white/80">{item.from}</span>
                <span className="text-cartel-silver">→</span>
                <span className="text-xs font-medium text-white/80">{item.to}</span>
                <span className="text-xs text-cartel-silver ml-auto">{item.message}</span>
              </motion.div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  )
}
