import { FastifyReply, FastifyRequest } from 'fastify'
import { supabaseAdmin } from '../lib/supabase.js'

export async function authPlugin(request: FastifyRequest, reply: FastifyReply) {
  const publicPaths = ['/health', '/api/agents']
  if (publicPaths.some((p) => request.url.startsWith(p))) return

  const authHeader = request.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return reply.status(401).send({ error: 'Missing or invalid authorization header' })
  }

  const token = authHeader.slice(7)
  const { data, error } = await supabaseAdmin.auth.getUser(token)

  if (error || !data.user) {
    return reply.status(401).send({ error: 'Invalid or expired token' })
  }

  request.user = { id: data.user.id, email: data.user.email ?? '' }
  request.accessToken = token
}
