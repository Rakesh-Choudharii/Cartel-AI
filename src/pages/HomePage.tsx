import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  Brain,
  FileUp,
  MessageSquare,
  Search,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'

const quickActions = [
  { label: 'Start Chat', icon: MessageSquare, to: '/app/chat', primary: true },
  { label: 'Deep Research', icon: Search, to: '/app/research' },
  { label: 'Create Agent', icon: Bot, to: '/app/agents' },
  { label: 'Upload Knowledge', icon: FileUp, to: '/app/documents' },
]

const recentActivity = [
  { title: 'Market Analysis Report', agent: 'Research Agent', time: '2 min ago', status: 'active' },
  { title: 'API Integration Code', agent: 'Coding Agent', time: '15 min ago', status: 'complete' },
  { title: 'Q3 Strategy Plan', agent: 'Planning Agent', time: '1 hr ago', status: 'complete' },
  { title: 'Email Campaign Draft', agent: 'Creative Agent', time: '2 hrs ago', status: 'processing' },
]

const capabilities = [
  { icon: Sparkles, label: 'Conversational AI', value: 'Active' },
  { icon: Bot, label: 'Agents Online', value: '5/5' },
  { icon: Brain, label: 'Memory Entries', value: '1,247' },
  { icon: Zap, label: 'Automations', value: '12 Running' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.section
          className="flex flex-col items-center text-center py-12 md:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Logo size="xl" showGlow animate className="mb-6" />

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight chrome-text text-glow mb-2">
            CARTEL AI
          </h1>
          <p className="text-cartel-silver tracking-wide mb-10">
            Your Autonomous Intelligence Network
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {quickActions.map((action, i) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <Link
                  to={action.to}
                  className={action.primary ? 'btn-primary inline-flex items-center gap-2' : 'btn-secondary inline-flex items-center gap-2'}
                >
                  <action.icon className="w-4 h-4" />
                  {action.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {capabilities.map((cap, i) => (
            <GlassPanel key={cap.label} delay={i * 0.05} className="p-4">
              <cap.icon className="w-4 h-4 text-white/50 mb-2" />
              <div className="text-lg font-semibold text-white">{cap.value}</div>
              <div className="text-xs text-cartel-silver">{cap.label}</div>
            </GlassPanel>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <GlassPanel className="p-6" delay={0.2}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Recent Activity</h3>
              <TrendingUp className="w-4 h-4 text-white/40" />
            </div>
            <div className="space-y-3">
              {recentActivity.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]
                    hover:bg-white/[0.04] transition-colors cursor-pointer group"
                >
                  <div>
                    <div className="text-sm font-medium text-white group-hover:text-white/90">{item.title}</div>
                    <div className="text-xs text-cartel-silver mt-0.5">{item.agent} · {item.time}</div>
                  </div>
                  <span
                    className={`status-dot ${
                      item.status === 'active' ? 'active' : item.status === 'processing' ? 'processing' : 'bg-white/20'
                    }`}
                  />
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-6" delay={0.3}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Agent Network</h3>
              <Link to="/app/agents" className="text-xs text-cartel-silver hover:text-white flex items-center gap-1">
                View All <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {['Research', 'Coding', 'Planning', 'Automation', 'Creative'].map((agent) => (
                <div key={agent} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02]">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white/60" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{agent} Agent</div>
                    <div className="text-[10px] text-cartel-silver">Autonomous · Ready</div>
                  </div>
                  <span className="status-dot active" />
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  )
}
