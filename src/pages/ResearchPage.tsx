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

const sources = [
  { title: 'MIT Technology Review — AI Trends 2030', url: 'technologyreview.com', relevance: 98 },
  { title: 'Nature — Autonomous Agent Architectures', url: 'nature.com', relevance: 94 },
  { title: 'Gartner — Enterprise AI Market Report', url: 'gartner.com', relevance: 91 },
  { title: 'arXiv — Multi-Agent Coordination Systems', url: 'arxiv.org', relevance: 89 },
  { title: 'McKinsey — Future of Work with AI', url: 'mckinsey.com', relevance: 87 },
]

const researchTopics = [
  'Competitive landscape analysis',
  'Technology trend forecasting',
  'Academic literature review',
  'Market sizing & projections',
]

export default function ResearchPage() {
  const [query, setQuery] = useState('Autonomous AI agent market landscape 2030')
  const [isResearching, setIsResearching] = useState(false)
  const [hasResults, setHasResults] = useState(true)

  const startResearch = () => {
    if (!query.trim()) return
    setIsResearching(true)
    setTimeout(() => {
      setIsResearching(false)
      setHasResults(true)
    }, 2500)
  }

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

          <div className="flex gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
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
                  <Loader2 className="w-3 h-3 animate-spin" /> 23 sources scanned
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3 h-3" /> 5 agents collaborating
                </span>
              </div>
            </div>
          </GlassPanel>
        )}

        {hasResults && !isResearching && (
          <div className="grid lg:grid-cols-3 gap-4">
            <GlassPanel className="lg:col-span-2 p-6" delay={0.1}>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-white/60" />
                <h3 className="font-semibold">Research Summary</h3>
              </div>
              <div className="prose prose-invert prose-sm max-w-none space-y-4 text-cartel-silver leading-relaxed">
                <p>
                  The autonomous AI agent market is projected to reach <strong className="text-white">$47.1 billion by 2030</strong>,
                  growing at a CAGR of 44.8%. Enterprise adoption is accelerating, with 73% of Fortune 500 companies
                  deploying multi-agent systems by 2028.
                </p>
                <p>
                  Key trends include the convergence of local LLM deployment (Ollama, Llama) with cloud orchestration,
                  privacy-first architectures, and agent-to-agent collaboration protocols. Cartel AI's positioning
                  aligns with the premium enterprise segment targeting autonomous workflow automation.
                </p>
                <h4 className="text-white font-semibold text-sm mt-6">Key Findings</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">●</span>
                    Multi-agent orchestration is the fastest-growing AI subsegment
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">●</span>
                    Privacy-first local LLM adoption increased 340% year-over-year
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">●</span>
                    Enterprise buyers prioritize autonomous execution over chat interfaces
                  </li>
                </ul>
              </div>
            </GlassPanel>

            <GlassPanel className="p-6" delay={0.2}>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-white/60" />
                <h3 className="font-semibold text-sm">Sources ({sources.length})</h3>
              </div>
              <div className="space-y-3">
                {sources.map((source, i) => (
                  <motion.div
                    key={source.title}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/10 transition-all cursor-pointer group"
                  >
                    <div className="text-xs font-medium text-white group-hover:text-white/90 line-clamp-2">
                      {source.title}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-cartel-silver flex items-center gap-1">
                        <ExternalLink className="w-2.5 h-2.5" />
                        {source.url}
                      </span>
                      <span className="text-[10px] text-emerald-400">{source.relevance}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassPanel>
          </div>
        )}
      </div>
    </div>
  )
}
