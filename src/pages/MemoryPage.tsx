import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Clock, Plus, Search, Tag, Trash2 } from 'lucide-react'
import GlassPanel from '../components/GlassPanel'

const memories = [
  {
    id: 1,
    title: 'Preferred coding style: TypeScript strict mode',
    category: 'Preferences',
    date: 'Today',
    importance: 'high',
  },
  {
    id: 2,
    title: 'Q3 revenue target: $2.4M with 15% growth',
    category: 'Business',
    date: 'Yesterday',
    importance: 'high',
  },
  {
    id: 3,
    title: 'Uses Ollama with Llama 3 for local inference',
    category: 'Technical',
    date: '3 days ago',
    importance: 'medium',
  },
  {
    id: 4,
    title: 'Team standup every Monday at 9 AM EST',
    category: 'Schedule',
    date: '1 week ago',
    importance: 'medium',
  },
  {
    id: 5,
    title: 'Brand colors: black, white, silver, chrome accents',
    category: 'Design',
    date: '1 week ago',
    importance: 'low',
  },
  {
    id: 6,
    title: 'API base URL: api.cartel.ai/v3',
    category: 'Technical',
    date: '2 weeks ago',
    importance: 'medium',
  },
]

const categories = ['All', 'Preferences', 'Business', 'Technical', 'Schedule', 'Design']

export default function MemoryPage() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = memories.filter((m) => {
    const matchCategory = filter === 'All' || m.category === filter
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Memory</h1>
          <p className="section-subtitle">Persistent knowledge that grows with every interaction</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Add Memory
        </button>
      </header>

      <div className="max-w-6xl mx-auto space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Total Memories', value: '1,247', icon: Brain },
            { label: 'This Week', value: '+34', icon: Clock },
            { label: 'Categories', value: '12', icon: Tag },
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

        <div className="space-y-2">
          {filtered.map((memory, i) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassPanel hover className="p-4 flex items-center gap-4">
                <div
                  className={`w-1 h-10 rounded-full ${
                    memory.importance === 'high'
                      ? 'bg-white/60'
                      : memory.importance === 'medium'
                        ? 'bg-white/30'
                        : 'bg-white/10'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{memory.title}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="feature-pill text-[10px] py-0.5">{memory.category}</span>
                    <span className="text-[10px] text-cartel-silver">{memory.date}</span>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-red-400 transition-colors">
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
