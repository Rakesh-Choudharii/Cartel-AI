import mammoth from 'mammoth'
import pdfParse from 'pdf-parse'

export async function parseDocument(
  buffer: Buffer,
  fileType: string
): Promise<string> {
  const type = fileType.toLowerCase()

  if (type === 'pdf' || type === 'application/pdf') {
    const data = await pdfParse(buffer)
    return data.text
  }

  if (
    type === 'docx' ||
    type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  }

  if (type === 'txt' || type === 'text/plain') {
    return buffer.toString('utf-8')
  }

  throw new Error(`Unsupported file type: ${fileType}`)
}

export function getFileExtension(filename: string): string {
  const parts = filename.split('.')
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : ''
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
