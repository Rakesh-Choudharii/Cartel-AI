import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Plus, Trash2 } from 'lucide-react'
import GlassPanel from './GlassPanel'
import { api } from '../lib/api'
import type { Conversation } from '../types'

interface ConversationSidebarProps {
  activeId: string | null
  onSelect: (conversation: Conversation) => void
  onNew: () => void
  refreshKey?: number
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  if (diff < 86400000) return 'Today'
  if (diff < 172800000) return 'Yesterday'
  return date.toLocaleDateString()
}

export default function ConversationSidebar({
  activeId,
  onSelect,
  onNew,
  refreshKey = 0,
}: ConversationSidebarProps) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.conversations
      .list()
      .then(({ conversations: convs }) => setConversations(convs))
      .catch(() => setConversations([]))
      .finally(() => setLoading(false))
  }, [refreshKey])

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    try {
      await api.conversations.delete(id)
      setConversations((prev) => prev.filter((c) => c.id !== id))
    } catch {
      // silent
    }
  }

  return (
    <GlassPanel className="w-64 flex flex-col overflow-hidden hidden md:flex" delay={0}>
      <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
        <h3 className="text-xs font-semibold text-cartel-silver uppercase tracking-wider">Conversations</h3>
        <button
          onClick={onNew}
          className="p-1.5 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-white transition-colors"
          title="New conversation"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 max-h-[calc(100vh-200px)]">
        {loading && (
          <p className="text-xs text-cartel-silver p-3 text-center">Loading...</p>
        )}

        {!loading && conversations.length === 0 && (
          <p className="text-xs text-cartel-silver p-3 text-center">No conversations yet</p>
        )}

        {conversations.map((conv, i) => (
          <motion.button
            key={conv.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => onSelect(conv)}
            className={`w-full text-left p-3 rounded-xl transition-all group flex items-start gap-2 ${
              activeId === conv.id
                ? 'bg-white/10 border border-white/15'
                : 'hover:bg-white/[0.05] border border-transparent'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-cartel-silver mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-white truncate">{conv.title}</div>
              <div className="text-[10px] text-cartel-silver mt-0.5">
                {conv.agents?.name ?? 'Cartel AI'} · {formatDate(conv.updated_at)}
              </div>
            </div>
            <button
              onClick={(e) => handleDelete(e, conv.id)}
              className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-cartel-silver hover:text-red-400 transition-all"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </motion.button>
        ))}
      </div>
    </GlassPanel>
  )
}
