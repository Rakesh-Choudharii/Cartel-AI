import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mic, Paperclip, Send, Sparkles, Terminal, Globe, Code2, Loader2 } from 'lucide-react'
import { LogoAvatar } from '../components/Logo'
import GlassPanel from '../components/GlassPanel'
import ConversationSidebar from '../components/ConversationSidebar'
import AgentSelector from '../components/AgentSelector'
import { api, ApiError } from '../lib/api'
import type { Agent, Conversation, Message } from '../types'

const welcomeMessage: Message = {
  id: 'welcome',
  conversation_id: '',
  role: 'assistant',
  content:
    "Welcome to CARTEL AI. I'm your autonomous intelligence assistant — ready to help with research, coding, planning, and automation. How can I assist you today?",
  created_at: new Date().toISOString(),
}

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

function formatTime(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  if (now.getTime() - date.getTime() < 60000) return 'Now'
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function ChatPage() {
  const [searchParams] = useSearchParams()
  const agentSlug = searchParams.get('agent')
  const [messages, setMessages] = useState<Message[]>([welcomeMessage])
  const [input, setInput] = useState('')
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)
  const [sending, setSending] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [conversationCount, setConversationCount] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    api.conversations.list().then(({ conversations }) => {
      setConversationCount(conversations.length)
    }).catch(() => {})
  }, [refreshKey])

  useEffect(() => {
    if (!agentSlug) return
    api.agents.list().then(({ agents }) => {
      const match = agents.find((a) => a.slug === agentSlug)
      if (match) setSelectedAgent(match)
    }).catch(() => {})
  }, [agentSlug])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const loadConversation = useCallback(async (conv: Conversation) => {
    try {
      const { messages: msgs } = await api.conversations.get(conv.id)
      setConversationId(conv.id)
      setMessages(msgs.length > 0 ? msgs : [welcomeMessage])
      if (conv.agents) setSelectedAgent(conv.agents)
    } catch {
      // keep current state
    }
  }, [])

  const handleNewConversation = () => {
    setConversationId(null)
    setMessages([welcomeMessage])
  }

  const handleSend = async () => {
    if (!input.trim() || sending) return

    const userContent = input.trim()
    setInput('')
    setSending(true)

    const tempUserMsg: Message = {
      id: `temp-${Date.now()}`,
      conversation_id: conversationId ?? '',
      role: 'user',
      content: userContent,
      created_at: new Date().toISOString(),
    }
    setMessages((prev) => [...prev.filter((m) => m.id !== 'welcome'), tempUserMsg])

    try {
      const { conversationId: newConvId, message } = await api.chat.send(
        userContent,
        conversationId ?? undefined,
        selectedAgent?.id
      )

      if (!conversationId) {
        setConversationId(newConvId)
        setRefreshKey((k) => k + 1)
      }

      setMessages((prev) => [...prev, message])
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Sorry, I encountered an error processing your request. Please try again.'
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          conversation_id: conversationId ?? '',
          role: 'assistant',
          content: message,
          created_at: new Date().toISOString(),
        },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col p-6">
      <header className="mb-6">
        <h1 className="section-title">Chat</h1>
        <p className="section-subtitle">Conversational AI with full system access</p>
      </header>

      <div className="flex-1 flex gap-4 max-w-7xl w-full mx-auto">
        <ConversationSidebar
          activeId={conversationId}
          onSelect={loadConversation}
          onNew={handleNewConversation}
          refreshKey={refreshKey}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <GlassPanel className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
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
                    <p className="text-sm leading-relaxed text-cartel-chrome whitespace-pre-wrap">{msg.content}</p>
                    <span className="text-[10px] text-cartel-silver mt-2 block">{formatTime(msg.created_at)}</span>
                  </div>
                </motion.div>
              ))}
              {sending && (
                <div className="flex gap-3">
                  <LogoAvatar size={36} />
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                    <Loader2 className="w-4 h-4 animate-spin text-cartel-silver" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 1 && !conversationId && (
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
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  placeholder="Message CARTEL AI..."
                  className="input-field flex-1"
                  disabled={sending}
                />
                <button className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-white transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  onClick={handleSend}
                  disabled={sending || !input.trim()}
                  className="p-2.5 rounded-xl bg-white text-black hover:shadow-glow transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassPanel>
        </div>

        <div className="hidden lg:block w-64 space-y-3 flex-shrink-0">
          <AgentSelector
            selectedId={selectedAgent?.id ?? null}
            onSelect={setSelectedAgent}
          />

          <GlassPanel className="p-4" delay={0.2}>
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

          <GlassPanel className="p-4" delay={0.3}>
            <h3 className="text-xs font-semibold text-cartel-silver uppercase tracking-wider mb-3">Model</h3>
            <div className="text-sm font-medium text-white">Cartel Intelligence v3</div>
            <div className="text-xs text-cartel-silver mt-1">Cloud + Local Hybrid</div>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="status-dot active" />
              <span className="text-[10px] text-emerald-400">Connected</span>
            </div>
          </GlassPanel>

          <GlassPanel className="p-4" delay={0.4}>
            <h3 className="text-xs font-semibold text-cartel-silver uppercase tracking-wider mb-3">Memory</h3>
            <div className="text-xs text-cartel-silver leading-relaxed">
              {conversationCount > 0
                ? `Context from ${conversationCount} previous session${conversationCount !== 1 ? 's' : ''} loaded.`
                : 'Start a conversation to build memory.'}
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  )
}
