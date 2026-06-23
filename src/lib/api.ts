import { supabase } from './supabase'
import type {
  Agent,
  Conversation,
  Document,
  Message,
  ResearchSession,
  UserProfile,
  UserSettings,
} from '../types'

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? '' : 'http://localhost:3001')

class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function getAuthHeaders(): Promise<HeadersInit> {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  if (!token) throw new ApiError('Not authenticated', 401)
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = await getAuthHeaders()
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...headers, ...options.headers },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new ApiError(data.error ?? `Request failed (${response.status})`, response.status)
  }

  return data as T
}

export const api = {
  agents: {
    list: () => request<{ agents: Agent[] }>('/api/agents'),
  },

  conversations: {
    list: () => request<{ conversations: Conversation[] }>('/api/conversations'),
    get: (id: string) =>
      request<{ conversation: Conversation; messages: Message[] }>(`/api/conversations/${id}`),
    create: (title?: string, agentId?: string) =>
      request<{ conversation: Conversation }>('/api/conversations', {
        method: 'POST',
        body: JSON.stringify({ title, agentId }),
      }),
    update: (id: string, data: { title?: string; agentId?: string }) =>
      request<{ conversation: Conversation }>(`/api/conversations/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/api/conversations/${id}`, { method: 'DELETE' }),
  },

  chat: {
    send: (message: string, conversationId?: string, agentId?: string) =>
      request<{ conversationId: string; message: Message }>('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message, conversationId, agentId }),
      }),
  },

  documents: {
    list: () => request<{ documents: Document[] }>('/api/documents'),
    upload: async (file: File) => {
      const { data: session } = await supabase.auth.getSession()
      const token = session.session?.access_token
      if (!token) throw new ApiError('Not authenticated', 401)

      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(`${API_URL}/api/documents/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })

      const data = await response.json()
      if (!response.ok) throw new ApiError(data.error ?? 'Upload failed', response.status)
      return data as { document: Document }
    },
    delete: (id: string) =>
      request<{ success: boolean }>(`/api/documents/${id}`, { method: 'DELETE' }),
    chat: (documentId: string, message: string, conversationId?: string) =>
      request<{ conversationId: string; message: Message }>('/api/documents/chat', {
        method: 'POST',
        body: JSON.stringify({ documentId, message, conversationId }),
      }),
  },

  research: {
    list: () => request<{ sessions: ResearchSession[] }>('/api/research'),
    run: (query: string) =>
      request<{ session: ResearchSession }>('/api/research', {
        method: 'POST',
        body: JSON.stringify({ query }),
      }),
    get: (id: string) =>
      request<{ session: ResearchSession }>(`/api/research/${id}`),
  },

  settings: {
    getProfile: () => request<{ profile: UserProfile }>('/api/settings/profile'),
    updateProfile: (data: { displayName?: string; organization?: string }) =>
      request<{ profile: UserProfile }>('/api/settings/profile', {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    get: () => request<{ settings: UserSettings }>('/api/settings'),
    update: (data: {
      theme?: string
      notificationsEnabled?: boolean
      openaiApiKey?: string
      localLlmPriority?: boolean
      privacyShield?: boolean
    }) =>
      request<{ settings: UserSettings }>('/api/settings', {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
  },
}

export { ApiError }
