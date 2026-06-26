import dotenv from 'dotenv'

dotenv.config()

function requireEnv(key: string): string {
  const value = process.env[key]
  if (!value) throw new Error(`Missing required environment variable: ${key}`)
  return value
}

export const config = {
  port: parseInt(process.env.PORT ?? '3001', 10),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  supabase: {
    url: requireEnv('SUPABASE_URL'),
    serviceRoleKey: requireEnv('SUPABASE_SERVICE_ROLE_KEY'),
    anonKey: process.env.SUPABASE_ANON_KEY ?? '',
  },
  // Primary: Qwen 3 4B Instruct (displayed as "Cartel AI Free")
  qwen: {
    model: process.env.QWEN_MODEL ?? 'Qwen/Qwen2.5-7B-Instruct',
    apiUrl: process.env.QWEN_API_URL ?? 'http://localhost:8000/v1',
    apiKey: process.env.QWEN_API_KEY ?? 'not-required-for-local',
  },
  // Alternative: Ollama for local LLM
  ollama: {
    enabled: process.env.USE_OLLAMA === 'true',
    apiUrl: process.env.OLLAMA_API_URL ?? 'http://localhost:11434/api',
    model: process.env.OLLAMA_MODEL ?? 'qwen:7b',
  },
  // Fallback: OpenAI (optional, for backward compatibility)
  openai: {
    apiKey: process.env.OPENAI_API_KEY ?? '',
    model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
  },
  // Web research
  search: {
    apiKey: process.env.SEARCH_API_KEY ?? '',
    engine: process.env.SEARCH_ENGINE ?? 'duckduckgo',
  },
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  rateLimit: {
    max: parseInt(process.env.RATE_LIMIT_MAX ?? '100', 10),
    timeWindow: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? '60000', 10),
  },
}
