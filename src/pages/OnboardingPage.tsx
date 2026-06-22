import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Cpu, Globe, Shield, Sparkles } from 'lucide-react'
import GlobeBackground from '../components/GlobeBackground'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'

const steps = [
  {
    title: 'Welcome to CARTEL AI',
    subtitle: 'Your Autonomous Intelligence Network',
    content: (
      <div className="text-center">
        <Logo size="xl" showGlow animate className="mx-auto mb-6" />
        <p className="text-cartel-silver max-w-md mx-auto leading-relaxed">
          Initialize your personal AI operating system. Cartel AI combines autonomous agents,
          deep research, and local LLM support into one unified intelligence network.
        </p>
      </div>
    ),
  },
  {
    title: 'Configure Your Intelligence',
    subtitle: 'Choose your AI backbone',
    content: (
      <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
        {[
          { name: 'Cartel Cloud', desc: 'Maximum capability', icon: Sparkles },
          { name: 'Local LLM', desc: 'Ollama / Llama / Qwen', icon: Cpu },
          { name: 'Hybrid Mode', desc: 'Best of both worlds', icon: Globe },
          { name: 'Enterprise', desc: 'Private deployment', icon: Shield },
        ].map((option) => (
          <button
            key={option.name}
            className="glass-panel-hover p-4 text-left group"
          >
            <option.icon className="w-5 h-5 text-white/60 mb-2 group-hover:text-white transition-colors" />
            <div className="text-sm font-medium text-white">{option.name}</div>
            <div className="text-xs text-cartel-silver mt-1">{option.desc}</div>
          </button>
        ))}
      </div>
    ),
  },
  {
    title: 'Deploy Your Agents',
    subtitle: 'Select autonomous capabilities',
    content: (
      <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto">
        {['Research', 'Coding', 'Planning', 'Automation', 'Creative', 'Email', 'Calendar', 'Voice'].map(
          (agent) => (
            <span key={agent} className="feature-pill cursor-pointer hover:bg-white/10 hover:border-white/20 transition-all">
              <Check className="w-3 h-3 text-emerald-400" />
              {agent} Agent
            </span>
          ),
        )}
      </div>
    ),
  },
  {
    title: 'Network Ready',
    subtitle: 'Your intelligence network is online',
    content: (
      <div className="text-center">
        <motion.div
          className="w-20 h-20 mx-auto mb-6 rounded-full border border-emerald-400/30 flex items-center justify-center"
          animate={{ boxShadow: ['0 0 20px rgba(52,211,153,0.2)', '0 0 40px rgba(52,211,153,0.4)', '0 0 20px rgba(52,211,153,0.2)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Check className="w-8 h-8 text-emerald-400" />
        </motion.div>
        <p className="text-cartel-silver max-w-md mx-auto">
          All systems operational. 5 agents deployed. Memory system initialized.
          Privacy shield active. Welcome to the network.
        </p>
      </div>
    ),
  },
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const current = steps[step]
  const isLast = step === steps.length - 1

  return (
    <div className="min-h-screen bg-cartel-black relative flex items-center justify-center p-6">
      <GlobeBackground intensity={0.5} />

      <div className="relative z-10 w-full max-w-2xl">
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-500 ${
                i <= step ? 'bg-white w-12' : 'bg-white/10 w-6'
              }`}
            />
          ))}
        </div>

        <GlassPanel className="p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold chrome-text mb-2">{current.title}</h2>
                <p className="text-sm text-cartel-silver">{current.subtitle}</p>
              </div>

              <div className="mb-10 min-h-[200px] flex items-center justify-center">{current.content}</div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => (step > 0 ? setStep(step - 1) : navigate('/'))}
                  className="btn-ghost"
                >
                  {step > 0 ? 'Back' : 'Exit'}
                </button>
                <button
                  onClick={() => (isLast ? navigate('/app') : setStep(step + 1))}
                  className="btn-primary flex items-center gap-2"
                >
                  {isLast ? 'Enter Workspace' : 'Continue'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </GlassPanel>

        <p className="text-center text-xs text-cartel-silver mt-6">
          Step {step + 1} of {steps.length} — CARTEL AI Setup
        </p>
      </div>
    </div>
  )
}
