import { File, FileText, FolderOpen, Image, Plus, Upload } from 'lucide-react'
import { motion } from 'framer-motion'
import GlassPanel from '../components/GlassPanel'

const documents = [
  { name: 'Q3 Strategy Document.pdf', type: 'pdf', size: '2.4 MB', date: 'Today', analyzed: true },
  { name: 'API Specification v3.md', type: 'doc', size: '156 KB', date: 'Yesterday', analyzed: true },
  { name: 'Market Research Data.xlsx', type: 'sheet', size: '8.1 MB', date: '3 days ago', analyzed: true },
  { name: 'Brand Guidelines.pdf', type: 'pdf', size: '12.3 MB', date: '1 week ago', analyzed: false },
  { name: 'Product Roadmap 2030.docx', type: 'doc', size: '890 KB', date: '1 week ago', analyzed: true },
  { name: 'Architecture Diagram.png', type: 'image', size: '4.2 MB', date: '2 weeks ago', analyzed: false },
]

const typeIcons: Record<string, typeof File> = {
  pdf: FileText,
  doc: FileText,
  sheet: FileText,
  image: Image,
}

export default function DocumentsPage() {
  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Documents</h1>
          <p className="section-subtitle">Knowledge base management and file analysis</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Upload className="w-4 h-4" />
          Upload Knowledge
        </button>
      </header>

      <div className="max-w-6xl mx-auto space-y-4">
        <GlassPanel className="p-8 border-dashed border-white/[0.1]">
          <div className="flex flex-col items-center text-center">
            <motion.div
              className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-4"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Upload className="w-6 h-6 text-white/40" />
            </motion.div>
            <h3 className="font-semibold mb-1">Drop files to upload</h3>
            <p className="text-xs text-cartel-silver mb-4">
              PDF, DOCX, XLSX, MD, images — AI-powered analysis and indexing
            </p>
            <button className="btn-secondary text-xs">Browse Files</button>
          </div>
        </GlassPanel>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total Documents', value: '47' },
            { label: 'Indexed', value: '42' },
            { label: 'Storage Used', value: '1.2 GB' },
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
          <div className="space-y-1">
            {documents.map((doc, i) => {
              const Icon = typeIcons[doc.type] || File
              return (
                <motion.div
                  key={doc.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.03] transition-colors cursor-pointer group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/[0.05] flex items-center justify-center">
                    <Icon className="w-4 h-4 text-white/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate group-hover:text-white transition-colors">
                      {doc.name}
                    </div>
                    <div className="text-[10px] text-cartel-silver">{doc.size} · {doc.date}</div>
                  </div>
                  {doc.analyzed ? (
                    <span className="text-[10px] text-emerald-400 px-2 py-1 rounded-full bg-emerald-400/10">
                      Analyzed
                    </span>
                  ) : (
                    <span className="text-[10px] text-amber-400 px-2 py-1 rounded-full bg-amber-400/10">
                      Pending
                    </span>
                  )}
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
    </div>
  )
}
