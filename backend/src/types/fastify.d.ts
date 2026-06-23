import { FastifyRequest } from 'fastify'

declare global {
  namespace FastifyInstance {
    interface FastifyRequest {
      user?: {
        id: string
        email: string
      }
      accessToken?: string
    }
  }
}

export {}
