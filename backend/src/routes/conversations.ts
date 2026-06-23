import { FastifyInstance } from 'fastify'
import { supabaseAdmin } from '../lib/supabase.js'

export async function conversationsRoutes(app: FastifyInstance) {
  app.get('/api/conversations', async (request, reply) => {
    const userId = request.user!.id

    const { data, error } = await supabaseAdmin
      .from('conversations')
      .select('*, agents(id, slug, name, icon, color)')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })

    if (error) return reply.status(500).send({ error: error.message })
    return { conversations: data }
  })

  app.post<{ Body: { title?: string; agentId?: string } }>(
    '/api/conversations',
    async (request, reply) => {
      const userId = request.user!.id
      const { title, agentId } = request.body ?? {}

      const { data, error } = await supabaseAdmin
        .from('conversations')
        .insert({
          user_id: userId,
          title: title ?? 'New Conversation',
          agent_id: agentId ?? null,
        })
        .select('*, agents(id, slug, name, icon, color)')
        .single()

      if (error) return reply.status(500).send({ error: error.message })
      return { conversation: data }
    }
  )

  app.get<{ Params: { id: string } }>(
    '/api/conversations/:id',
    async (request, reply) => {
      const userId = request.user!.id
      const { id } = request.params

      const { data: conversation, error: convError } = await supabaseAdmin
        .from('conversations')
        .select('*, agents(id, slug, name, icon, color)')
        .eq('id', id)
        .eq('user_id', userId)
        .single()

      if (convError || !conversation) {
        return reply.status(404).send({ error: 'Conversation not found' })
      }

      const { data: messages, error: msgError } = await supabaseAdmin
        .from('messages')
        .select('*')
        .eq('conversation_id', id)
        .order('created_at', { ascending: true })

      if (msgError) return reply.status(500).send({ error: msgError.message })

      return { conversation, messages }
    }
  )

  app.patch<{ Params: { id: string }; Body: { title?: string; agentId?: string } }>(
    '/api/conversations/:id',
    async (request, reply) => {
      const userId = request.user!.id
      const { id } = request.params
      const { title, agentId } = request.body ?? {}

      const updates: Record<string, string> = {}
      if (title) updates.title = title
      if (agentId) updates.agent_id = agentId

      const { data, error } = await supabaseAdmin
        .from('conversations')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select('*, agents(id, slug, name, icon, color)')
        .single()

      if (error) return reply.status(500).send({ error: error.message })
      return { conversation: data }
    }
  )

  app.delete<{ Params: { id: string } }>(
    '/api/conversations/:id',
    async (request, reply) => {
      const userId = request.user!.id
      const { id } = request.params

      const { error } = await supabaseAdmin
        .from('conversations')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)

      if (error) return reply.status(500).send({ error: error.message })
      return { success: true }
    }
  )
}
