import { useEffect, useState } from 'react'
import {
  Code2,
  Lightbulb,
  Palette,
  Search,
  Workflow,
} from 'lucide-react'
import GlassPanel from './GlassPanel'
import { api } from '../lib/api'
import type { Agent } from '../types'

const iconMap: Record<string, typeof Search> = {
  Search,
  Code2,
  Palette,
  Lightbulb,
  Workflow,
}

interface AgentSelectorProps {
  selectedId: string | null
  onSelect: (agent: Agent) => void
}

export default function AgentSelector({ selectedId, onSelect }: AgentSelectorProps) {
  const [agents, setAgents] = useState<Agent[]>([])

  useEffect(() => {
    api.agents
      .list()
      .then(({ agents: list }) => {
        setAgents(list)
        if (!selectedId && list.length > 0) {
          onSelect(list[0])
        }
      })
      .catch(() => {})
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <GlassPanel className="p-4" delay={0.1}>
      <h3 className="text-xs font-semibold text-cartel-silver uppercase tracking-wider mb-3">Agent</h3>
      <div className="space-y-2">
        {agents.map((agent) => {
          const Icon = iconMap[agent.icon ?? ''] ?? Search
          const isActive = selectedId === agent.id
          return (
            <button
              key={agent.id}
              onClick={() => onSelect(agent)}
              className={`w-full flex items-center gap-2 p-2 rounded-lg text-sm transition-all ${
                isActive
                  ? 'bg-white/10 text-white border border-white/15'
                  : 'text-cartel-silver hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate">{agent.name}</span>
            </button>
          )
        })}
      </div>
    </GlassPanel>
  )
}
