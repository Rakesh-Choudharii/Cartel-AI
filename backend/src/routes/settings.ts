import { FastifyInstance } from 'fastify'
import { supabaseAdmin } from '../lib/supabase.js'

export async function settingsRoutes(app: FastifyInstance) {
  app.get('/api/settings/profile', async (request, reply) => {
    const userId = request.user!.id

    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) return reply.status(500).send({ error: error.message })
    return { profile: data }
  })

  app.patch<{
    Body: { displayName?: string; organization?: string }
  }>('/api/settings/profile', async (request, reply) => {
    const userId = request.user!.id
    const { displayName, organization } = request.body ?? {}

    const updates: Record<string, string> = {}
    if (displayName !== undefined) updates.display_name = displayName
    if (organization !== undefined) updates.organization = organization

    const { data, error } = await supabaseAdmin
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    if (error) return reply.status(500).send({ error: error.message })
    return { profile: data }
  })

  app.get('/api/settings', async (request, reply) => {
    const userId = request.user!.id

    const { data, error } = await supabaseAdmin
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) return reply.status(500).send({ error: error.message })

    const safe = data
      ? {
          ...data,
          openai_api_key: data.openai_api_key ? '••••••••' + data.openai_api_key.slice(-4) : null,
        }
      : null

    return { settings: safe }
  })

  app.patch<{
    Body: {
      theme?: string
      notificationsEnabled?: boolean
      openaiApiKey?: string
      localLlmPriority?: boolean
      privacyShield?: boolean
    }
  }>('/api/settings', async (request, reply) => {
    const userId = request.user!.id
    const body = request.body ?? {}

    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() }
    if (body.theme !== undefined) updates.theme = body.theme
    if (body.notificationsEnabled !== undefined) {
      updates.notifications_enabled = body.notificationsEnabled
    }
    if (body.openaiApiKey !== undefined) updates.openai_api_key = body.openaiApiKey || null
    if (body.localLlmPriority !== undefined) {
      updates.local_llm_priority = body.localLlmPriority
    }
    if (body.privacyShield !== undefined) updates.privacy_shield = body.privacyShield

    const { data, error } = await supabaseAdmin
      .from('user_settings')
      .update(updates)
      .eq('user_id', userId)
      .select()
      .single()

    if (error) return reply.status(500).send({ error: error.message })

    const safe = {
      ...data,
      openai_api_key: data.openai_api_key ? '••••••••' + data.openai_api_key.slice(-4) : null,
    }

    return { settings: safe }
  })
}
