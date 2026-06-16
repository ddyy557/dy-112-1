import type { ReadingStatus } from '@/types/book'
import { STATUS_LABELS } from '@/types/book'
import { useBookStore } from '@/store/useBookStore'
import { BookOpen, Bookmark, CheckCircle } from 'lucide-react'

const STATUS_ICONS: Record<ReadingStatus, React.ReactNode> = {
  want_to_read: <Bookmark className="w-3.5 h-3.5" />,
  reading: <BookOpen className="w-3.5 h-3.5" />,
  read: <CheckCircle className="w-3.5 h-3.5" />,
}

const STATUS_STYLES: Record<ReadingStatus | 'all', string> = {
  all: 'bg-amber-100 text-amber-800 border-amber-300',
  want_to_read: 'bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100',
  reading: 'bg-sky-50 text-sky-700 border-sky-300 hover:bg-sky-100',
  read: 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100',
}

export default function StatusFilter() {
  const { filter, setFilter, books } = useBookStore()

  const counts = {
    all: books.length,
    want_to_read: books.filter((b) => b.status === 'want_to_read').length,
    reading: books.filter((b) => b.status === 'reading').length,
    read: books.filter((b) => b.status === 'read').length,
  }

  const items: { key: ReadingStatus | 'all'; label: string; icon?: React.ReactNode }[] = [
    { key: 'all', label: '全部' },
    { key: 'want_to_read', label: STATUS_LABELS.want_to_read, icon: STATUS_ICONS.want_to_read },
    { key: 'reading', label: STATUS_LABELS.reading, icon: STATUS_ICONS.reading },
    { key: 'read', label: STATUS_LABELS.read, icon: STATUS_ICONS.read },
  ]

  return (
    <div className="flex gap-2 flex-wrap">
      {items.map(({ key, label, icon }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`
            inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all
            ${filter === key
              ? `${STATUS_STYLES[key]} shadow-sm scale-105`
              : 'bg-white/40 text-amber-800/60 border-amber-200/40 hover:bg-white/60'
            }
          `}
        >
          {icon}
          {label}
          <span className="ml-0.5 opacity-60">{counts[key]}</span>
        </button>
      ))}
    </div>
  )
}
