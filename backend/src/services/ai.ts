import { config } from '../config.js'
import type { Message } from '../types/index.js'

/**
 * Qwen 3 4B Instruct is the primary model (displayed as "Cartel AI Free")
 * Falls back to Ollama or OpenAI if Qwen is unavailable
 */

async function callQwenAPI(messages: Array<{ role: string; content: string }>, temperature = 0.7, maxTokens = 2048): Promise<string> {
  try {
    // Try Ollama first if enabled
    if (config.ollama.enabled) {
      return await callOllamaAPI(messages, temperature, maxTokens)
    }

    // Try Qwen API
    const response = await fetch(`${config.qwen.apiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.qwen.apiKey && config.qwen.apiKey !== 'not-required-for-local' && { Authorization: `Bearer ${config.qwen.apiKey}` }),
      },
      body: JSON.stringify({
        model: config.qwen.model,
        messages,
        temperature,
        max_tokens: maxTokens,
      }),
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(`Qwen API error: ${response.status} - ${error.message || response.statusText}`)
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (!content) {
      throw new Error('No response generated from Qwen model.')
    }

    return content
  } catch (error) {
    console.error('Qwen API error:', error)
    // Fallback to Ollama if Qwen fails
    if (!config.ollama.enabled) {
      try {
        return await callOllamaAPI(messages, temperature, maxTokens)
      } catch (ollamaError) {
        console.error('Ollama fallback failed:', ollamaError)
        // Final fallback to OpenAI
        if (config.openai.apiKey) {
          return await callOpenAIAPI(messages, temperature, maxTokens)
        }
        throw error
      }
    }
    throw error
  }
}

async function callOllamaAPI(messages: Array<{ role: string; content: string }>, temperature = 0.7, maxTokens = 2048): Promise<string> {
  try {
    const response = await fetch(`${config.ollama.apiUrl}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: config.ollama.model,
        messages,
        stream: false,
        options: {
          temperature,
          num_predict: maxTokens,
        },
      }),
    })

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`)
    }

    const data = await response.json()
    const content = data.message?.content

    if (!content) {
      throw new Error('No response generated from Ollama.')
    }

    return content
  } catch (error) {
    console.error('Ollama API error:', error)
    throw error
  }
}

async function callOpenAIAPI(messages: Array<{ role: string; content: string }>, temperature = 0.7, maxTokens = 2048): Promise<string> {
  const { default: OpenAI } = await import('openai')

  if (!config.openai.apiKey) {
    throw new Error('No AI model configured. Set QWEN_API_URL or enable Ollama or set OPENAI_API_KEY.')
  }

  const client = new OpenAI({ apiKey: config.openai.apiKey })

  const response = await client.chat.completions.create({
    model: config.openai.model,
    messages: messages as any,
    temperature,
    max_tokens: maxTokens,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response generated from OpenAI model.')
  }

  return content
}

export async function generateChatResponse(systemPrompt: string, messages: Pick<Message, 'role' | 'content'>[], _userApiKey?: string | null): Promise<string> {
  const allMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({
      role: m.role as 'user' | 'assistant' | 'system',
      content: m.content,
    })),
  ]

  return callQwenAPI(allMessages, 0.7, 2048)
}

export async function generateResearchSummary(query: string, sources: { title: string; url: string; snippet: string }[], _userApiKey?: string | null): Promise<string> {
  const sourceText = sources.map((s, i) => `[${i + 1}] ${s.title} (${s.url})\n${s.snippet}`).join('\n\n')

  const messages = [
    {
      role: 'system',
      content: 'You are the Cartel AI Research Agent. Produce a structured research summary with an executive overview, key findings (bullet points), and implications. Cite sources by number [1], [2], etc.',
    },
    {
      role: 'user',
      content: `Research query: ${query}\n\nSources:\n${sourceText}`,
    },
  ]

  return callQwenAPI(messages, 0.5, 2048)
}

export async function generateDocumentChatResponse(systemPrompt: string, documentContent: string, messages: Pick<Message, 'role' | 'content'>[], _userApiKey?: string | null): Promise<string> {
  const docContext = documentContent.slice(0, 12000)
  const enrichedPrompt = `${systemPrompt}\n\nYou have access to the following document content:\n\n---\n${docContext}\n---\n\nAnswer questions based on this document. If the answer isn't in the document, say so.`

  return generateChatResponse(enrichedPrompt, messages, _userApiKey)
}

