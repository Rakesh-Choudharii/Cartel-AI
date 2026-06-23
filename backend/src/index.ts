import Fastify from 'fastify'
import cors from '@fastify/cors'
import multipart from '@fastify/multipart'
import rateLimit from '@fastify/rate-limit'
import { config } from './config.js'
import { authPlugin } from './plugins/auth.js'
import { agentsRoutes } from './routes/agents.js'
import { chatRoutes } from './routes/chat.js'
import { conversationsRoutes } from './routes/conversations.js'
import { documentsRoutes } from './routes/documents.js'
import { researchRoutes } from './routes/research.js'
import { settingsRoutes } from './routes/settings.js'

const app = Fastify({
  logger: config.nodeEnv === 'development',
})

await app.register(cors, {
  origin: config.frontendUrl,
  credentials: true,
})

await app.register(rateLimit, {
  max: config.rateLimit.max,
  timeWindow: config.rateLimit.timeWindow,
})

await app.register(multipart, {
  limits: { fileSize: 10 * 1024 * 1024 },
})

app.addHook('onRequest', authPlugin)

app.get('/health', async () => ({ status: 'ok', service: 'cartel-ai-api' }))

await app.register(agentsRoutes)
await app.register(chatRoutes)
await app.register(conversationsRoutes)
await app.register(documentsRoutes)
await app.register(researchRoutes)
await app.register(settingsRoutes)

app.setErrorHandler((error, _request, reply) => {
  app.log.error(error)
  const statusCode = error.statusCode ?? 500
  reply.status(statusCode).send({
    error: error.message ?? 'Internal server error',
  })
})

try {
  await app.listen({ port: config.port, host: '0.0.0.0' })
  console.log(`Cartel AI API running on http://localhost:${config.port}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
