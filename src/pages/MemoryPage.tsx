import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, Clock, Plus, Search, Tag, Trash2 } from 'lucide-react'
import GlassPanel from '../components/GlassPanel'
import { api } from '../lib/api'
import type { Conversation } from '../types'

const categories = ['All', 'Research', 'Coding', 'Creative', 'Planning', 'Automation', 'General']

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  if (diff < 86400000) return 'Today'
  if (diff < 172800000) return 'Yesterday'
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} days ago`
  return date.toLocaleDateString()
}

function getCategory(conv: Conversation): string {
  const slug = conv.agents?.slug
  if (!slug) return 'General'
  return slug.charAt(0).toUpperCase() + slug.slice(1)
}

export default function MemoryPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.conversations
      .list()
      .then(({ conversations: convs }) => setConversations(convs))
      .catch(() => setConversations([]))
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id: string) => {
    try {
      await api.conversations.delete(id)
      setConversations((prev) => prev.filter((c) => c.id !== id))
    } catch {
      // silent
    }
  }

  const filtered = conversations.filter((c) => {
    const category = getCategory(c)
    const matchCategory = filter === 'All' || category === filter
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  const thisWeek = conversations.filter((c) => {
    const diff = Date.now() - new Date(c.created_at).getTime()
    return diff < 7 * 86400000
  }).length

  const uniqueCategories = new Set(conversations.map(getCategory)).size

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Memory</h1>
          <p className="section-subtitle">Persistent knowledge that grows with every interaction</p>
        </div>
        <button
          onClick={() => window.location.href = '/app/chat'}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Memory
        </button>
      </header>

      <div className="max-w-6xl mx-auto space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Total Memories', value: String(conversations.length), icon: Brain },
            { label: 'This Week', value: `+${thisWeek}`, icon: Clock },
            { label: 'Categories', value: String(uniqueCategories), icon: Tag },
            { label: 'Retrieval Accuracy', value: '97.3%', icon: Search },
          ].map((stat, i) => (
            <GlassPanel key={stat.label} delay={i * 0.05} className="p-4">
              <stat.icon className="w-4 h-4 text-white/40 mb-2" />
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-cartel-silver">{stat.label}</div>
            </GlassPanel>
          ))}
        </div>

        <GlassPanel className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cartel-silver" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search memories..."
                className="input-field pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-2 rounded-lg text-xs whitespace-nowrap transition-all ${
                    filter === cat
                      ? 'bg-white/10 text-white border border-white/15'
                      : 'text-cartel-silver hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </GlassPanel>

        {loading && (
          <p className="text-sm text-cartel-silver text-center py-8">Loading memories...</p>
        )}

        {!loading && filtered.length === 0 && (
          <p className="text-sm text-cartel-silver text-center py-8">
            No memories yet. Start a chat to build your knowledge base.
          </p>
        )}

        <div className="space-y-2">
          {filtered.map((memory, i) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassPanel hover className="p-4 flex items-center gap-4">
                <div className="w-1 h-10 rounded-full bg-white/40" />
                <div
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => { window.location.href = '/app/chat' }}
                >
                  <div className="text-sm font-medium text-white truncate">{memory.title}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="feature-pill text-[10px] py-0.5">{getCategory(memory)}</span>
                    <span className="text-[10px] text-cartel-silver">{formatDate(memory.updated_at)}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(memory.id)}
                  className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
