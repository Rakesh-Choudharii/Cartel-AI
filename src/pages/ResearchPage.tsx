import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen,
  ExternalLink,
  FileSearch,
  Globe,
  Loader2,
  Search,
  Sparkles,
} from 'lucide-react'
import { LogoAvatar } from '../components/Logo'
import GlassPanel from '../components/GlassPanel'
import { api } from '../lib/api'
import type { ResearchSession, ResearchSource } from '../types'

const researchTopics = [
  'Competitive landscape analysis',
  'Technology trend forecasting',
  'Academic literature review',
  'Market sizing & projections',
]

function renderSummary(summary: string) {
  return summary.split('\n').map((line, i) => {
    if (line.startsWith('## ')) {
      return <h4 key={i} className="text-white font-semibold text-sm mt-4 mb-2">{line.replace('## ', '')}</h4>
    }
    if (line.startsWith('### ')) {
      return <h5 key={i} className="text-white font-medium text-sm mt-3 mb-1">{line.replace('### ', '')}</h5>
    }
    if (line.startsWith('- ')) {
      return (
        <li key={i} className="flex items-start gap-2 text-sm">
          <span className="text-emerald-400 mt-1">●</span>
          <span>{line.replace('- ', '').replace(/\*\*/g, '')}</span>
        </li>
      )
    }
    if (line.trim()) {
      return <p key={i} className="text-sm text-cartel-silver leading-relaxed">{line}</p>
    }
    return null
  })
}

export default function ResearchPage() {
  const [query, setQuery] = useState('')
  const [isResearching, setIsResearching] = useState(false)
  const [session, setSession] = useState<ResearchSession | null>(null)
  const [error, setError] = useState('')

  const startResearch = async () => {
    if (!query.trim() || isResearching) return
    setIsResearching(true)
    setError('')
    setSession(null)

    try {
      const { session: result } = await api.research.run(query.trim())
      setSession(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Research failed')
    } finally {
      setIsResearching(false)
    }
  }

  const sources: ResearchSource[] = session?.sources ?? []
  const hasResults = !!session && !isResearching

  return (
    <div className="min-h-screen p-6">
      <header className="mb-6">
        <h1 className="section-title">Deep Research</h1>
        <p className="section-subtitle">Multi-source autonomous research with citation-backed insights</p>
      </header>

      <div className="max-w-6xl mx-auto space-y-4">
        <GlassPanel className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-white/[0.06]">
              <FileSearch className="w-5 h-5 text-white/70" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Research Query</h3>
              <p className="text-xs text-cartel-silver">Deploy Research Agent across 50+ sources</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && startResearch()}
              placeholder="Enter your research topic..."
              className="input-field flex-1"
            />
            <button
              onClick={startResearch}
              disabled={isResearching}
              className="btn-primary flex items-center gap-2 whitespace-nowrap"
            >
              {isResearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Researching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Start Research
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {researchTopics.map((topic) => (
              <button
                key={topic}
                onClick={() => setQuery(topic)}
                className="feature-pill hover:bg-white/10 cursor-pointer transition-all"
              >
                {topic}
              </button>
            ))}
          </div>
        </GlassPanel>

        {isResearching && (
          <GlassPanel className="p-8">
            <div className="flex flex-col items-center text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <LogoAvatar size={64} />
              </motion.div>
              <h3 className="text-lg font-semibold mt-4 mb-2">Research Agent Active</h3>
              <p className="text-sm text-cartel-silver max-w-md">
                Scanning academic databases, market reports, and web sources...
              </p>
              <div className="flex items-center gap-4 mt-6 text-xs text-cartel-silver">
                <span className="flex items-center gap-1.5">
                  <Loader2 className="w-3 h-3 animate-spin" /> Scanning sources
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3 h-3" /> Research Agent active
                </span>
              </div>
            </div>
          </GlassPanel>
        )}

        {hasResults && (
          <div className="grid lg:grid-cols-3 gap-4">
            <GlassPanel className="lg:col-span-2 p-6" delay={0.1}>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-white/60" />
                <h3 className="font-semibold">Research Summary</h3>
              </div>
              <div className="prose prose-invert prose-sm max-w-none space-y-2">
                {session?.summary ? renderSummary(session.summary) : (
                  <p className="text-sm text-cartel-silver">No summary available.</p>
                )}
              </div>
            </GlassPanel>

            <GlassPanel className="p-6" delay={0.2}>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-white/60" />
                <h3 className="font-semibold text-sm">Sources ({sources.length})</h3>
              </div>
              <div className="space-y-3">
                {sources.map((source, i) => (
                  <motion.a
                    key={source.url + i}
                    href={source.url.startsWith('http') ? source.url : `https://${source.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="block p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/10 transition-all cursor-pointer group"
                  >
                    <div className="text-xs font-medium text-white group-hover:text-white/90 line-clamp-2">
                      {source.title}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-cartel-silver flex items-center gap-1">
                        <ExternalLink className="w-2.5 h-2.5" />
                        {source.url.replace(/^https?:\/\//, '').slice(0, 30)}
                      </span>
                      <span className="text-[10px] text-emerald-400">{source.relevance}%</span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </GlassPanel>
          </div>
        )}
      </div>
    </div>
  )
}
