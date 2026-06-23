import { FastifyInstance } from 'fastify'
import { supabaseAdmin } from '../lib/supabase.js'
import { parseDocument, getFileExtension } from '../services/documentParser.js'
import { generateDocumentChatResponse } from '../services/ai.js'

const ALLOWED_EXTENSIONS = ['pdf', 'docx', 'txt']
const MAX_FILE_SIZE = 10 * 1024 * 1024

export async function documentsRoutes(app: FastifyInstance) {
  app.get('/api/documents', async (request, reply) => {
    const userId = request.user!.id

    const { data, error } = await supabaseAdmin
      .from('documents')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) return reply.status(500).send({ error: error.message })
    return { documents: data }
  })

  app.post('/api/documents/upload', async (request, reply) => {
    const userId = request.user!.id
    const data = await request.file()

    if (!data) {
      return reply.status(400).send({ error: 'No file uploaded' })
    }

    const buffer = await data.toBuffer()
    if (buffer.length > MAX_FILE_SIZE) {
      return reply.status(400).send({ error: 'File exceeds 10MB limit' })
    }

    const filename = data.filename ?? 'document'
    const ext = getFileExtension(filename)

    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return reply.status(400).send({
        error: `Unsupported file type. Allowed: ${ALLOWED_EXTENSIONS.join(', ')}`,
      })
    }

    const storagePath = `${userId}/${Date.now()}-${filename}`

    const { error: uploadError } = await supabaseAdmin.storage
      .from('documents')
      .upload(storagePath, buffer, {
        contentType: data.mimetype,
        upsert: false,
      })

    if (uploadError) {
      return reply.status(500).send({ error: `Storage upload failed: ${uploadError.message}` })
    }

    let contentText = ''
    let status: 'pending' | 'indexed' | 'failed' = 'pending'

    try {
      contentText = await parseDocument(buffer, ext)
      status = contentText.trim() ? 'indexed' : 'failed'
    } catch {
      status = 'failed'
    }

    const { data: doc, error: dbError } = await supabaseAdmin
      .from('documents')
      .insert({
        user_id: userId,
        name: filename,
        file_type: ext,
        file_size: buffer.length,
        storage_path: storagePath,
        content_text: contentText || null,
        status,
      })
      .select()
      .single()

    if (dbError) return reply.status(500).send({ error: dbError.message })
    return { document: doc }
  })

  app.delete<{ Params: { id: string } }>(
    '/api/documents/:id',
    async (request, reply) => {
      const userId = request.user!.id
      const { id } = request.params

      const { data: doc } = await supabaseAdmin
        .from('documents')
        .select('storage_path')
        .eq('id', id)
        .eq('user_id', userId)
        .single()

      if (!doc) return reply.status(404).send({ error: 'Document not found' })

      await supabaseAdmin.storage.from('documents').remove([doc.storage_path])

      const { error } = await supabaseAdmin
        .from('documents')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)

      if (error) return reply.status(500).send({ error: error.message })
      return { success: true }
    }
  )

  app.post<{
    Body: { documentId: string; message: string; conversationId?: string }
  }>('/api/documents/chat', async (request, reply) => {
    const userId = request.user!.id
    const { documentId, message, conversationId } = request.body

    if (!documentId || !message?.trim()) {
      return reply.status(400).send({ error: 'documentId and message are required' })
    }

    const { data: doc } = await supabaseAdmin
      .from('documents')
      .select('*')
      .eq('id', documentId)
      .eq('user_id', userId)
      .single()

    if (!doc) return reply.status(404).send({ error: 'Document not found' })
    if (!doc.content_text) {
      return reply.status(400).send({ error: 'Document has no extracted text' })
    }

    let convId = conversationId

    if (!convId) {
      const { data: newConv, error: convError } = await supabaseAdmin
        .from('conversations')
        .insert({
          user_id: userId,
          title: `Chat: ${doc.name}`,
        })
        .select()
        .single()

      if (convError) return reply.status(500).send({ error: convError.message })
      convId = newConv.id
    }

    await supabaseAdmin.from('messages').insert({
      conversation_id: convId,
      role: 'user',
      content: message.trim(),
    })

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

    const systemPrompt =
      'You are Cartel AI document assistant. Answer questions based on the provided document content.'

    let assistantContent: string
    try {
      assistantContent = await generateDocumentChatResponse(
        systemPrompt,
        doc.content_text,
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

    return { conversationId: convId, message: assistantMsg }
  })
}
