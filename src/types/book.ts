export type ReadingStatus = 'want_to_read' | 'reading' | 'read'

export interface Book {
  id: string
  title: string
  author: string
  coverUrl: string
  description: string
  pageCount: number
  rating: number
  status: ReadingStatus
  dateAdded: string
}

export const STATUS_LABELS: Record<ReadingStatus, string> = {
  want_to_read: '想读',
  reading: '在读',
  read: '已读',
}

export const STATUS_COLORS: Record<ReadingStatus, { bg: string; text: string; border: string }> = {
  want_to_read: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-300' },
  reading: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-300' },
  read: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-300' },
}
