import { FastifyInstance } from 'fastify'
import { supabaseAdmin } from '../lib/supabase.js'
import { generateChatResponse } from '../services/ai.js'

const DEFAULT_SYSTEM_PROMPT =
  'You are Cartel AI, an autonomous intelligence assistant. Help users with research, coding, planning, creativity, and automation. Be helpful, precise, and professional.'

export async function chatRoutes(app: FastifyInstance) {
  app.post<{
    Body: {
      conversationId?: string
      message: string
      agentId?: string
    }
  }>('/api/chat', async (request, reply) => {
    const userId = request.user!.id
    const { conversationId, message, agentId } = request.body

    if (!message?.trim()) {
      return reply.status(400).send({ error: 'Message is required' })
    }

    let convId = conversationId
    let agentSystemPrompt = DEFAULT_SYSTEM_PROMPT
    let resolvedAgentId = agentId

    if (!convId) {
      const { data: newConv, error: convError } = await supabaseAdmin
        .from('conversations')
        .insert({
          user_id: userId,
          title: message.slice(0, 60) + (message.length > 60 ? '...' : ''),
          agent_id: agentId ?? null,
        })
        .select()
        .single()

      if (convError) return reply.status(500).send({ error: convError.message })
      convId = newConv.id
      resolvedAgentId = agentId ?? null
    } else {
      const { data: conv } = await supabaseAdmin
        .from('conversations')
        .select('agent_id')
        .eq('id', convId)
        .eq('user_id', userId)
        .single()

      if (!conv) return reply.status(404).send({ error: 'Conversation not found' })
      resolvedAgentId = agentId ?? conv.agent_id ?? undefined
    }

    if (resolvedAgentId) {
      const { data: agent } = await supabaseAdmin
        .from('agents')
        .select('system_prompt')
        .eq('id', resolvedAgentId)
        .single()

      if (agent?.system_prompt) {
        agentSystemPrompt = agent.system_prompt
      }
    }

    const { error: userMsgError } = await supabaseAdmin.from('messages').insert({
      conversation_id: convId,
      role: 'user',
      content: message.trim(),
    })

    if (userMsgError) return reply.status(500).send({ error: userMsgError.message })

    const { data: history } = await supabaseAdmin
      .from('messages')
      .select('role, content')
      .eq('conversation_id', convId)
      .order('created_at', { ascending: true })

    const { data: settings } = await supabaseAdmin
      .from('user_settings')
      .select('openai_api_key')
      .eq('user_id', userId)
      .single()

    let assistantContent: string
    try {
      assistantContent = await generateChatResponse(
        agentSystemPrompt,
        history ?? [],
        settings?.openai_api_key
      )
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'AI generation failed'
      return reply.status(500).send({ error: msg })
    }

    const { data: assistantMsg, error: assistantError } = await supabaseAdmin
      .from('messages')
      .insert({
        conversation_id: convId,
        role: 'assistant',
        content: assistantContent,
      })
      .select()
      .single()

    if (assistantError) return reply.status(500).send({ error: assistantError.message })

    await supabaseAdmin
      .from('conversations')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', convId)

    return {
      conversationId: convId,
      message: assistantMsg,
    }
  })
}
