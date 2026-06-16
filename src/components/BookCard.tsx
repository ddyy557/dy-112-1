import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Book } from '@/types/book'
import { STATUS_LABELS, STATUS_COLORS } from '@/types/book'
import { Star, GripVertical } from 'lucide-react'

interface BookCardProps {
  book: Book
  onClick: () => void
}

export default function BookCard({ book, onClick }: BookCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: book.id, data: { status: book.status } })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const statusStyle = STATUS_COLORS[book.status]

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        group relative flex flex-col rounded-xl overflow-hidden cursor-pointer
        bg-white border border-amber-100/60 shadow-sm
        hover:shadow-lg hover:-translate-y-1 hover:border-amber-200
        transition-all duration-300 ease-out
        ${isDragging ? 'opacity-50 shadow-2xl scale-105 z-50' : ''}
      `}
      onClick={onClick}
    >
      <div
        className="absolute top-2 left-2 z-10 p-1 rounded-md bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-4 h-4 text-amber-600" />
      </div>

      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = ''
            ;(e.target as HTMLImageElement).style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className={`absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
          {STATUS_LABELS[book.status]}
        </div>
        {book.rating > 0 && (
          <div className="absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-black/40 backdrop-blur-sm">
            <Star className="w-3 h-3 text-amber-300 fill-amber-300" />
            <span className="text-[10px] text-white font-medium">{book.rating}</span>
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-amber-950 leading-tight line-clamp-2 font-serif">
          {book.title}
        </h3>
        <p className="text-xs text-amber-700/70 truncate">{book.author}</p>
      </div>
    </div>
  )
}
