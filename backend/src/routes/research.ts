import { FastifyInstance } from 'fastify'
import { supabaseAdmin } from '../lib/supabase.js'
import { searchWeb } from '../services/research.js'
import { generateResearchSummary } from '../services/ai.js'

export async function researchRoutes(app: FastifyInstance) {
  app.get('/api/research', async (request, reply) => {
    const userId = request.user!.id

    const { data, error } = await supabaseAdmin
      .from('research_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(20)

    if (error) return reply.status(500).send({ error: error.message })
    return { sessions: data }
  })

  app.post<{ Body: { query: string } }>('/api/research', async (request, reply) => {
    const userId = request.user!.id
    const { query } = request.body

    if (!query?.trim()) {
      return reply.status(400).send({ error: 'Query is required' })
    }

    const sources = await searchWeb(query.trim())

    const { data: settings } = await supabaseAdmin
      .from('user_settings')
      .select('openai_api_key')
      .eq('user_id', userId)
      .single()

    let summary: string
    try {
      summary = await generateResearchSummary(
        query.trim(),
        sources,
        settings?.openai_api_key
      )
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Summary generation failed'
      return reply.status(500).send({ error: msg })
    }

    const { data: session, error } = await supabaseAdmin
      .from('research_sessions')
      .insert({
        user_id: userId,
        query: query.trim(),
        summary,
        sources,
      })
      .select()
      .single()

    if (error) return reply.status(500).send({ error: error.message })

    return { session }
  })

  app.get<{ Params: { id: string } }>(
    '/api/research/:id',
    async (request, reply) => {
      const userId = request.user!.id
      const { id } = request.params

      const { data, error } = await supabaseAdmin
        .from('research_sessions')
        .select('*')
        .eq('id', id)
        .eq('user_id', userId)
        .single()

      if (error || !data) {
        return reply.status(404).send({ error: 'Research session not found' })
      }

      return { session: data }
    }
  )
}
