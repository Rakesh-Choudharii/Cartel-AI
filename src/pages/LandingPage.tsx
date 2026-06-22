import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Brain,
  Code2,
  Globe,
  Lock,
  Mail,
  Mic,
  Monitor,
  Search,
  Shield,
  Sparkles,
  Terminal,
  Users,
  Zap,
} from 'lucide-react'
import GlobeBackground from '../components/GlobeBackground'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'

const features = [
  { icon: Sparkles, title: 'Conversational AI', desc: 'ChatGPT-level intelligence with context awareness' },
  { icon: Bot, title: 'Autonomous Agents', desc: 'Self-directed AI agents that execute complex workflows' },
  { icon: Search, title: 'Deep Research', desc: 'Multi-source analysis with citation-backed insights' },
  { icon: Brain, title: 'Memory System', desc: 'Persistent knowledge that grows with every interaction' },
  { icon: Code2, title: 'Code Generation', desc: 'Full-stack development with terminal access' },
  { icon: Monitor, title: 'Browser Automation', desc: 'Autonomous web navigation and data extraction' },
  { icon: Mail, title: 'Email Assistant', desc: 'Intelligent inbox management and drafting' },
  { icon: Mic, title: 'Voice Assistant', desc: 'Natural speech interface with real-time response' },
  { icon: Users, title: 'Multi-Agent Collaboration', desc: 'Orchestrated teams of specialized AI agents' },
  { icon: Shield, title: 'Privacy First', desc: 'Local LLM support with Ollama, Llama, Qwen, Mistral' },
  { icon: Terminal, title: 'Terminal Access', desc: 'Secure shell integration for system operations' },
  { icon: Zap, title: 'Automations', desc: 'End-to-end workflow automation across your stack' },
]

const stats = [
  { value: '50+', label: 'AI Capabilities' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '<50ms', label: 'Response Time' },
  { value: '256-bit', label: 'Encryption' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cartel-black relative overflow-hidden">
      <GlobeBackground intensity={0.8} />

      <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Logo size="sm" showGlow />
          <span className="font-bold tracking-widest text-sm">CARTEL AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-cartel-silver">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#agents" className="hover:text-white transition-colors">Agents</a>
          <a href="#security" className="hover:text-white transition-colors">Security</a>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/showcase" className="btn-ghost hidden sm:inline-flex">Showcase</Link>
          <Link to="/app" className="btn-ghost hidden sm:inline-flex">Sign In</Link>
          <Link to="/onboarding" className="btn-primary text-xs px-5 py-2.5">
            Get Started <ArrowRight className="inline w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      </nav>

      <section className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <Logo size="hero" showGlow animate />
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight chrome-text text-glow mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          CARTEL AI
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-cartel-silver max-w-2xl mb-12 tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Your Autonomous Intelligence Network
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Link to="/onboarding" className="btn-primary">
            Launch Workspace
          </Link>
          <Link to="/app" className="btn-secondary">
            View Demo
          </Link>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-8 md:gap-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold chrome-text">{stat.value}</div>
              <div className="text-xs text-cartel-silver mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold chrome-text mb-3">Enterprise Intelligence</h2>
          <p className="text-cartel-silver max-w-xl mx-auto">
            A complete autonomous AI operating system built for the enterprises of 2030
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <GlassPanel key={feature.title} hover delay={i * 0.05} className="p-6">
              <feature.icon className="w-5 h-5 text-white/70 mb-4" />
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-cartel-silver leading-relaxed">{feature.desc}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      <section id="agents" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <GlassPanel className="p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold chrome-text mb-4">Multi-Agent Collaboration</h2>
              <p className="text-cartel-silver mb-6 leading-relaxed">
                Deploy specialized AI agents that work together autonomously. Research, code, plan,
                automate, and create — all orchestrated by Cartel AI's intelligence network.
              </p>
              <Link to="/app/agents" className="btn-primary inline-flex items-center gap-2">
                Explore Agents <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Research', 'Coding', 'Planning', 'Automation', 'Creative'].map((agent, i) => (
                <motion.div
                  key={agent}
                  className="glass-panel p-4 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Bot className="w-5 h-5 mx-auto mb-2 text-white/60" />
                  <div className="text-sm font-medium">{agent} Agent</div>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <span className="status-dot active" />
                    <span className="text-[10px] text-emerald-400">Active</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassPanel>
      </section>

      <section id="security" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <Lock className="w-8 h-8 mx-auto mb-4 text-white/50" />
          <h2 className="text-3xl font-bold chrome-text mb-3">Privacy First Architecture</h2>
          <p className="text-cartel-silver max-w-lg mx-auto">
            Run models locally with Ollama, Llama, Qwen, and Mistral. Your data never leaves your control.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {['Ollama', 'Llama 3', 'Qwen 2.5', 'Mistral', 'GPT-4o', 'Claude'].map((model) => (
            <span key={model} className="feature-pill">{model}</span>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.06] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <div>
              <div className="font-bold text-sm tracking-widest">CARTEL AI</div>
              <div className="text-xs text-cartel-silver">© 2030 Cartel Intelligence Corp.</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-cartel-silver">
            <Globe className="w-3.5 h-3.5" />
            Built for the autonomous future
          </div>
        </div>
      </footer>
    </div>
  )
}
