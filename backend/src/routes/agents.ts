import { FastifyInstance } from 'fastify'
import { supabaseAdmin } from '../lib/supabase.js'

export async function agentsRoutes(app: FastifyInstance) {
  app.get('/api/agents', async (_request, reply) => {
    const { data, error } = await supabaseAdmin
      .from('agents')
      .select('*')
      .order('name')

    if (error) {
      return reply.status(500).send({ error: error.message })
    }

    return { agents: data }
  })
}
