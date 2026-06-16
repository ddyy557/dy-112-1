import { Search, X } from 'lucide-react'
import { useBookStore } from '@/store/useBookStore'

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useBookStore()

  return (
    <div className="relative w-full max-w-xs">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-800/40" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="搜索书名或作者..."
        className="w-full pl-9 pr-8 py-2 rounded-lg bg-white/60 border border-amber-200/50 text-sm text-amber-900 placeholder:text-amber-700/40 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-300 transition-all"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full hover:bg-amber-100 transition-colors"
        >
          <X className="w-3 h-3 text-amber-600" />
        </button>
      )}
    </div>
  )
}
