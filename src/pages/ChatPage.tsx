import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Paperclip, Send, Sparkles, Terminal, Globe, Code2 } from 'lucide-react'
import { LogoAvatar } from '../components/Logo'
import GlassPanel from '../components/GlassPanel'

const initialMessages = [
  {
    role: 'assistant' as const,
    content:
      'Welcome to CARTEL AI. I\'m your autonomous intelligence assistant — ready to help with research, coding, planning, and automation. How can I assist you today?',
    time: 'Just now',
  },
]

const suggestions = [
  'Analyze my quarterly performance data',
  'Build a REST API with authentication',
  'Research emerging AI market trends',
  'Automate my email workflow',
]

const tools = [
  { icon: Terminal, label: 'Terminal' },
  { icon: Globe, label: 'Browser' },
  { icon: Code2, label: 'Code' },
  { icon: Sparkles, label: 'Agents' },
]

export default function ChatPage() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([
      ...messages,
      { role: 'user' as const, content: input, time: 'Now' },
      {
        role: 'assistant' as const,
        content:
          'I\'ve initiated a multi-agent workflow to address your request. The Research Agent is gathering data while the Planning Agent structures the approach. I\'ll have comprehensive results shortly.',
        time: 'Now',
      },
    ])
    setInput('')
  }

  return (
    <div className="min-h-screen flex flex-col p-6">
      <header className="mb-6">
        <h1 className="section-title">Chat</h1>
        <p className="section-subtitle">Conversational AI with full system access</p>
      </header>

      <div className="flex-1 flex gap-4 max-w-6xl w-full mx-auto">
        <div className="flex-1 flex flex-col">
          <GlassPanel className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {msg.role === 'assistant' ? (
                    <LogoAvatar size={36} />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      U
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] p-4 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-white/10 border border-white/10'
                        : 'bg-white/[0.03] border border-white/[0.06]'
                    }`}
                  >
                    <p className="text-sm leading-relaxed text-cartel-chrome">{msg.content}</p>
                    <span className="text-[10px] text-cartel-silver mt-2 block">{msg.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {messages.length <= 1 && (
              <div className="px-6 pb-4 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setInput(s)}
                    className="text-xs px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.06]
                      text-cartel-silver hover:text-white hover:border-white/15 transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="p-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-white transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Message CARTEL AI..."
                  className="input-field flex-1"
                />
                <button className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-white transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
                <button onClick={handleSend} className="p-2.5 rounded-xl bg-white text-black hover:shadow-glow transition-all">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassPanel>
        </div>

        <div className="hidden lg:block w-64 space-y-3">
          <GlassPanel className="p-4" delay={0.1}>
            <h3 className="text-xs font-semibold text-cartel-silver uppercase tracking-wider mb-3">Tools</h3>
            <div className="space-y-2">
              {tools.map((tool) => (
                <button
                  key={tool.label}
                  className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-white/[0.05] text-sm text-cartel-silver hover:text-white transition-all"
                >
                  <tool.icon className="w-4 h-4" />
                  {tool.label}
                </button>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-4" delay={0.2}>
            <h3 className="text-xs font-semibold text-cartel-silver uppercase tracking-wider mb-3">Model</h3>
            <div className="text-sm font-medium text-white">Cartel Intelligence v3</div>
            <div className="text-xs text-cartel-silver mt-1">Cloud + Local Hybrid</div>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="status-dot active" />
              <span className="text-[10px] text-emerald-400">Connected</span>
            </div>
          </GlassPanel>

          <GlassPanel className="p-4" delay={0.3}>
            <h3 className="text-xs font-semibold text-cartel-silver uppercase tracking-wider mb-3">Memory</h3>
            <div className="text-xs text-cartel-silver leading-relaxed">
              Context from 12 previous sessions loaded. 1,247 memory entries available.
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  )
}
