import { motion } from 'framer-motion'
import {
  Calendar,
  Clock,
  Mail,
  Monitor,
  Pause,
  Play,
  Plus,
  Terminal,
  Zap,
} from 'lucide-react'
import GlassPanel from '../components/GlassPanel'

const automations = [
  {
    name: 'Morning Briefing',
    desc: 'Compile news, calendar, and email summary',
    icon: Clock,
    schedule: 'Daily · 7:00 AM',
    status: 'running',
    lastRun: '6 hours ago',
  },
  {
    name: 'Email Triage',
    desc: 'Auto-categorize and draft responses',
    icon: Mail,
    schedule: 'Continuous',
    status: 'running',
    lastRun: '2 min ago',
  },
  {
    name: 'Web Data Scraper',
    desc: 'Monitor competitor pricing pages',
    icon: Monitor,
    schedule: 'Every 4 hours',
    status: 'running',
    lastRun: '1 hour ago',
  },
  {
    name: 'Calendar Sync',
    desc: 'Optimize schedule and send reminders',
    icon: Calendar,
    schedule: 'Continuous',
    status: 'paused',
    lastRun: '1 day ago',
  },
  {
    name: 'Deploy Pipeline',
    desc: 'Run tests and deploy on PR merge',
    icon: Terminal,
    schedule: 'On trigger',
    status: 'running',
    lastRun: '30 min ago',
  },
]

const templates = [
  'Email workflow automation',
  'Social media content pipeline',
  'Data collection & reporting',
  'Code review automation',
  'Meeting notes & action items',
]

export default function AutomationsPage() {
  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Automations</h1>
          <p className="section-subtitle">End-to-end workflow automation across your stack</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          New Automation
        </button>
      </header>

      <div className="max-w-6xl mx-auto space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Active', value: '12', color: 'text-emerald-400' },
            { label: 'Paused', value: '3', color: 'text-amber-400' },
            { label: 'Runs Today', value: '47', color: 'text-white' },
          ].map((stat, i) => (
            <GlassPanel key={stat.label} delay={i * 0.05} className="p-4 text-center">
              <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-cartel-silver mt-1">{stat.label}</div>
            </GlassPanel>
          ))}
        </div>

        <div className="space-y-3">
          {automations.map((auto, i) => (
            <motion.div
              key={auto.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassPanel hover className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                    <auto.icon className="w-5 h-5 text-white/60" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm">{auto.name}</h3>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full ${
                          auto.status === 'running'
                            ? 'bg-emerald-400/10 text-emerald-400'
                            : 'bg-amber-400/10 text-amber-400'
                        }`}
                      >
                        {auto.status}
                      </span>
                    </div>
                    <p className="text-xs text-cartel-silver mt-0.5">{auto.desc}</p>
                    <div className="flex items-center gap-4 mt-2 text-[10px] text-cartel-silver">
                      <span className="flex items-center gap-1">
                        <Zap className="w-3 h-3" /> {auto.schedule}
                      </span>
                      <span>Last run: {auto.lastRun}</span>
                    </div>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-white transition-colors">
                    {auto.status === 'running' ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>

        <GlassPanel className="p-6" delay={0.3}>
          <h3 className="font-semibold text-sm mb-4">Automation Templates</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {templates.map((template) => (
              <button
                key={template}
                className="p-3 rounded-xl text-left text-xs text-cartel-silver bg-white/[0.02] border border-white/[0.04]
                  hover:border-white/10 hover:text-white hover:bg-white/[0.04] transition-all"
              >
                {template}
              </button>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  )
}
