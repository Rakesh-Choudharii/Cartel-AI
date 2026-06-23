import { useState, useEffect, useRef } from 'react'
import { File, FileText, FolderOpen, Image, Plus, Upload, Loader2, MessageSquare, Trash2, X } from 'lucide-react'
import { motion } from 'framer-motion'
import GlassPanel from '../components/GlassPanel'
import { LogoAvatar } from '../components/Logo'
import { api, ApiError } from '../lib/api'
import type { Document, Message } from '../types'

const typeIcons: Record<string, typeof File> = {
  pdf: FileText,
  docx: FileText,
  txt: FileText,
  doc: FileText,
  image: Image,
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  if (diff < 86400000) return 'Today'
  if (diff < 172800000) return 'Yesterday'
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} days ago`
  return date.toLocaleDateString()
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [chatDoc, setChatDoc] = useState<Document | null>(null)
  const [chatMessages, setChatMessages] = useState<Message[]>([])
  const [chatInput, setChatInput] = useState('')
  const [chatSending, setChatSending] = useState(false)
  const [chatConvId, setChatConvId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadDocuments = () => {
    api.documents
      .list()
      .then(({ documents: docs }) => setDocuments(docs))
      .catch(() => setDocuments([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadDocuments()
  }, [])

  const handleUpload = async (files: FileList | null) => {
    if (!files?.length) return
    setUploading(true)
    try {
      for (const file of Array.from(files)) {
        await api.documents.upload(file)
      }
      loadDocuments()
    } catch {
      // silent
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await api.documents.delete(id)
      setDocuments((prev) => prev.filter((d) => d.id !== id))
      if (chatDoc?.id === id) setChatDoc(null)
    } catch {
      // silent
    }
  }

  const openChat = (doc: Document) => {
    setChatDoc(doc)
    setChatMessages([])
    setChatConvId(null)
    setChatInput('')
  }

  const sendChat = async () => {
    if (!chatDoc || !chatInput.trim() || chatSending) return
    const msg = chatInput.trim()
    setChatInput('')
    setChatSending(true)

    const tempMsg: Message = {
      id: `temp-${Date.now()}`,
      conversation_id: chatConvId ?? '',
      role: 'user',
      content: msg,
      created_at: new Date().toISOString(),
    }
    setChatMessages((prev) => [...prev, tempMsg])

    try {
      const { conversationId, message } = await api.documents.chat(
        chatDoc.id,
        msg,
        chatConvId ?? undefined
      )
      setChatConvId(conversationId)
      setChatMessages((prev) => [...prev, message])
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Failed to get a response. Ensure the document is indexed and try again.'
      setChatMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          conversation_id: chatConvId ?? '',
          role: 'assistant',
          content: message,
          created_at: new Date().toISOString(),
        },
      ])
    } finally {
      setChatSending(false)
    }
  }

  const indexed = documents.filter((d) => d.status === 'indexed').length
  const totalSize = documents.reduce((sum, d) => sum + d.file_size, 0)

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Documents</h1>
          <p className="section-subtitle">Knowledge base management and file analysis</p>
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          Upload Knowledge
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          multiple
          className="hidden"
          onChange={(e) => handleUpload(e.target.files)}
        />
      </header>

      <div className="max-w-6xl mx-auto space-y-4">
        <div
          className="glass-panel p-8 border-dashed border-white/[0.1] cursor-pointer"
          onClick={() => !uploading && fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            handleUpload(e.dataTransfer.files)
          }}
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-4"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {uploading ? (
                <Loader2 className="w-6 h-6 text-white/40 animate-spin" />
              ) : (
                <Upload className="w-6 h-6 text-white/40" />
              )}
            </motion.div>
            <h3 className="font-semibold mb-1">Drop files to upload</h3>
            <p className="text-xs text-cartel-silver mb-4">
              PDF, DOCX, TXT — AI-powered analysis and indexing
            </p>
            <button
              className="btn-secondary text-xs"
              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click() }}
            >
              Browse Files
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total Documents', value: String(documents.length) },
            { label: 'Indexed', value: String(indexed) },
            { label: 'Storage Used', value: formatFileSize(totalSize) },
          ].map((stat, i) => (
            <GlassPanel key={stat.label} delay={i * 0.05} className="p-4 text-center">
              <div className="text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-cartel-silver mt-1">{stat.label}</div>
            </GlassPanel>
          ))}
        </div>

        <GlassPanel className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <FolderOpen className="w-4 h-4 text-white/50" />
            <h3 className="font-semibold text-sm">Knowledge Base</h3>
          </div>

          {loading && <p className="text-sm text-cartel-silver p-4 text-center">Loading documents...</p>}

          {!loading && documents.length === 0 && (
            <p className="text-sm text-cartel-silver p-4 text-center">No documents uploaded yet.</p>
          )}

          <div className="space-y-1">
            {documents.map((doc, i) => {
              const Icon = typeIcons[doc.file_type] || File
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.03] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/[0.05] flex items-center justify-center">
                    <Icon className="w-4 h-4 text-white/50" />
                  </div>
                  <div className="flex-1 min-w-0 cursor-pointer" onClick={() => openChat(doc)}>
                    <div className="text-sm font-medium truncate group-hover:text-white transition-colors">
                      {doc.name}
                    </div>
                    <div className="text-[10px] text-cartel-silver">
                      {formatFileSize(doc.file_size)} · {formatDate(doc.created_at)}
                    </div>
                  </div>
                  <button
                    onClick={() => openChat(doc)}
                    className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-white transition-colors"
                    title="Chat with document"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </button>
                  {doc.status === 'indexed' ? (
                    <span className="text-[10px] text-emerald-400 px-2 py-1 rounded-full bg-emerald-400/10">
                      Analyzed
                    </span>
                  ) : doc.status === 'pending' ? (
                    <span className="text-[10px] text-amber-400 px-2 py-1 rounded-full bg-amber-400/10">
                      Pending
                    </span>
                  ) : (
                    <span className="text-[10px] text-red-400 px-2 py-1 rounded-full bg-red-400/10">
                      Failed
                    </span>
                  )}
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="p-2 rounded-lg hover:bg-white/[0.05] text-cartel-silver hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )
            })}
          </div>
        </GlassPanel>

        <button className="w-full glass-panel-hover p-4 flex items-center justify-center gap-2 text-sm text-cartel-silver hover:text-white transition-colors">
          <Plus className="w-4 h-4" />
          Create Knowledge Collection
        </button>
      </div>

      {chatDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <GlassPanel className="w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">Chat with {chatDoc.name}</h3>
                <p className="text-[10px] text-cartel-silver">Ask questions about this document</p>
              </div>
              <button onClick={() => setChatDoc(null)} className="p-2 rounded-lg hover:bg-white/[0.05]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px]">
              {chatMessages.length === 0 && (
                <p className="text-sm text-cartel-silver text-center py-8">
                  Ask a question about this document to get started.
                </p>
              )}
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  {msg.role === 'assistant' ? (
                    <LogoAvatar size={28} />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">U</div>
                  )}
                  <div className={`max-w-[80%] p-3 rounded-xl text-sm ${
                    msg.role === 'user' ? 'bg-white/10' : 'bg-white/[0.03] border border-white/[0.06]'
                  }`}>
                    <p className="text-cartel-chrome whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {chatSending && (
                <div className="flex gap-3">
                  <LogoAvatar size={28} />
                  <Loader2 className="w-4 h-4 animate-spin text-cartel-silver mt-2" />
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/[0.06] flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                placeholder="Ask about this document..."
                className="input-field flex-1"
                disabled={chatSending || chatDoc.status !== 'indexed'}
              />
              <button
                onClick={sendChat}
                disabled={chatSending || !chatInput.trim() || chatDoc.status !== 'indexed'}
                className="btn-primary px-4 py-2 text-sm"
              >
                Send
              </button>
            </div>
          </GlassPanel>
        </div>
      )}
    </div>
  )
}
