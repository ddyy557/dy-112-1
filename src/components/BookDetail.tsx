import { useBookStore } from '@/store/useBookStore'
import { STATUS_LABELS, STATUS_COLORS, type ReadingStatus } from '@/types/book'
import { X, Star, BookOpen, FileText, Trash2, Edit3, Bookmark, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export default function BookDetail() {
  const { books, selectedBookId, selectBook, updateBook, deleteBook, setEditingBookId, editingBookId } = useBookStore()
  const book = books.find((b) => b.id === selectedBookId)
  const isEditing = editingBookId === selectedBookId
  const [editRating, setEditRating] = useState(0)
  const [editDescription, setEditDescription] = useState('')

  if (!book) return null

  const statusStyle = STATUS_COLORS[book.status]

  const STATUS_ICON: Record<ReadingStatus, React.ReactNode> = {
    want_to_read: <Bookmark className="w-4 h-4" />,
    reading: <BookOpen className="w-4 h-4" />,
    read: <CheckCircle className="w-4 h-4" />,
  }

  const handleEditStart = () => {
    setEditRating(book.rating)
    setEditDescription(book.description)
    setEditingBookId(book.id)
  }

  const handleEditSave = () => {
    updateBook(book.id, { rating: editRating, description: editDescription })
    setEditingBookId(null)
  }

  const handleDelete = () => {
    deleteBook(book.id)
  }

  const nextStatus = (current: ReadingStatus): ReadingStatus => {
    const order: ReadingStatus[] = ['want_to_read', 'reading', 'read']
    const idx = order.indexOf(current)
    return order[(idx + 1) % order.length]
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      onClick={() => { selectBook(null); setEditingBookId(null) }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md h-full bg-[#FFF8F0] shadow-2xl overflow-y-auto animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <div className="aspect-[3/4] w-full overflow-hidden bg-gradient-to-br from-amber-100 to-amber-50">
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8F0] via-transparent to-transparent" />
          </div>

          <button
            onClick={() => { selectBook(null); setEditingBookId(null) }}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        <div className="px-6 pb-8 -mt-8 relative">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h2 className="text-xl font-serif font-bold text-amber-950 leading-tight">{book.title}</h2>
            <div className="flex gap-1">
              <button
                onClick={handleEditStart}
                className="p-1.5 rounded-lg hover:bg-amber-100 transition-colors"
                title="编辑"
              >
                <Edit3 className="w-4 h-4 text-amber-600" />
              </button>
              <button
                onClick={handleDelete}
                className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                title="删除"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>

          <p className="text-sm text-amber-700/70 mb-4">{book.author}</p>

          <div className="flex items-center gap-3 mb-4">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
              {STATUS_ICON[book.status]}
              {STATUS_LABELS[book.status]}
            </span>
            <button
              onClick={() => updateBook(book.id, { status: nextStatus(book.status) })}
              className="text-xs text-amber-600 hover:text-amber-800 underline underline-offset-2 transition-colors"
            >
              切换状态
            </button>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1 text-sm text-amber-700/70">
              <FileText className="w-4 h-4" />
              <span>{book.pageCount} 页</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-amber-700/70">
              <span>收藏于 {book.dateAdded}</span>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-xs text-amber-600/60 mb-1 font-medium">评分</p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`w-5 h-5 transition-colors ${
                    n <= (isEditing ? editRating : book.rating)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-amber-200'
                  } ${isEditing ? 'cursor-pointer hover:text-amber-300' : ''}`}
                  onClick={() => isEditing && setEditRating(n)}
                />
              ))}
              {(isEditing ? editRating : book.rating) > 0 && (
                <span className="ml-2 text-sm text-amber-600 font-medium">
                  {(isEditing ? editRating : book.rating)}/5
                </span>
              )}
              {!isEditing && book.rating === 0 && (
                <span className="ml-2 text-sm text-amber-400">未评分</span>
              )}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs text-amber-600/60 mb-1 font-medium">简介</p>
            {isEditing ? (
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 resize-none min-h-[100px]"
              />
            ) : (
              <p className="text-sm text-amber-800/80 leading-relaxed">{book.description || '暂无简介'}</p>
            )}
          </div>

          {isEditing && (
            <div className="flex gap-3">
              <button
                onClick={handleEditSave}
                className="flex-1 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors"
              >
                保存
              </button>
              <button
                onClick={() => setEditingBookId(null)}
                className="flex-1 py-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-medium transition-colors"
              >
                取消
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
