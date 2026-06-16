import { useState } from 'react'
import { useBookStore } from '@/store/useBookStore'
import { STATUS_LABELS, type ReadingStatus } from '@/types/book'
import { X, Star, ImageIcon } from 'lucide-react'

export default function AddBookForm() {
  const { addBook, setShowAddForm } = useBookStore()

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [description, setDescription] = useState('')
  const [pageCount, setPageCount] = useState('')
  const [rating, setRating] = useState(0)
  const [coverUrl, setCoverUrl] = useState('')
  const [status, setStatus] = useState<ReadingStatus>('want_to_read')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !author.trim()) return

    addBook({
      title: title.trim(),
      author: author.trim(),
      description: description.trim(),
      pageCount: parseInt(pageCount) || 0,
      rating,
      coverUrl: coverUrl.trim() || `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20book%20cover%20${encodeURIComponent(title.trim())}%20abstract%20elegant&image_size=portrait_4_3`,
      status,
    })

    setShowAddForm(false)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={() => setShowAddForm(false)}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg bg-[#FFF8F0] rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#8B6F47] to-[#6B5535]">
          <h2 className="text-lg font-serif font-bold text-amber-50">添加新书</h2>
          <button
            onClick={() => setShowAddForm(false)}
            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4 text-amber-100" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-medium text-amber-700/70 mb-1">书名 *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入书名"
              className="w-full px-3 py-2 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 placeholder:text-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-amber-700/70 mb-1">作者 *</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="输入作者"
              className="w-full px-3 py-2 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 placeholder:text-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-amber-700/70 mb-1">简介</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="输入书籍简介..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 placeholder:text-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/40 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-amber-700/70 mb-1">页数</label>
              <input
                type="number"
                value={pageCount}
                onChange={(e) => setPageCount(e.target.value)}
                placeholder="0"
                min="0"
                className="w-full px-3 py-2 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 placeholder:text-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-amber-700/70 mb-1">阅读状态</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ReadingStatus)}
                className="w-full px-3 py-2 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              >
                <option value="want_to_read">{STATUS_LABELS.want_to_read}</option>
                <option value="reading">{STATUS_LABELS.reading}</option>
                <option value="read">{STATUS_LABELS.read}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-amber-700/70 mb-1">评分</label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`w-6 h-6 cursor-pointer transition-colors ${
                    n <= rating ? 'text-amber-400 fill-amber-400' : 'text-amber-200 hover:text-amber-300'
                  }`}
                  onClick={() => setRating(n === rating ? 0 : n)}
                />
              ))}
              {rating > 0 && <span className="ml-2 text-sm text-amber-600">{rating}/5</span>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-amber-700/70 mb-1">封面图片链接</label>
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <input
                type="url"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="留空将自动生成封面"
                className="w-full px-3 py-2 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 placeholder:text-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors shadow-md"
            >
              添加到书架
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex-1 py-2.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-medium transition-colors"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
