export interface Agent {
  id: string
  slug: string
  name: string
  description: string | null
  system_prompt: string
  icon: string | null
  color: string | null
  is_system: boolean
  created_at: string
}

export interface Conversation {
  id: string
  user_id: string
  agent_id: string | null
  title: string
  created_at: string
  updated_at: string
  agents?: Agent | null
}

export interface Message {
  id: string
  conversation_id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  created_at: string
}

export interface Document {
  id: string
  user_id: string
  name: string
  file_type: string
  file_size: number
  storage_path: string
  content_text: string | null
  status: 'pending' | 'indexed' | 'failed'
  created_at: string
}

export interface UserProfile {
  id: string
  email: string
  display_name: string | null
  organization: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface UserSettings {
  user_id: string
  theme: string
  notifications_enabled: boolean
  openai_api_key: string | null
  local_llm_priority: boolean
  privacy_shield: boolean
  updated_at: string
}

export interface ResearchSource {
  title: string
  url: string
  snippet: string
  relevance: number
}

export interface ResearchSession {
  id: string
  user_id: string
  query: string
  summary: string | null
  sources: ResearchSource[]
  created_at: string
}

export interface AuthUser {
  id: string
  email: string
}

declare module 'fastify' {
  interface FastifyRequest {
    user?: AuthUser
    accessToken?: string
  }
}
