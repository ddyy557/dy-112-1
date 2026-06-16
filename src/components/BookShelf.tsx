import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useState, useCallback } from 'react'
import { useBookStore } from '@/store/useBookStore'
import { STATUS_LABELS, type ReadingStatus } from '@/types/book'
import BookCard from './BookCard'
import BookDetail from './BookDetail'
import AddBookForm from './AddBookForm'
import StatusFilter from './StatusFilter'
import SearchBar from './SearchBar'
import { Plus, Library, BookOpen, Bookmark, CheckCircle } from 'lucide-react'

const STATUS_COLUMNS: { key: ReadingStatus; label: string; icon: React.ReactNode; color: string }[] = [
  { key: 'want_to_read', label: STATUS_LABELS.want_to_read, icon: <Bookmark className="w-4 h-4" />, color: 'from-amber-50 to-amber-100/50' },
  { key: 'reading', label: STATUS_LABELS.reading, icon: <BookOpen className="w-4 h-4" />, color: 'from-sky-50 to-sky-100/50' },
  { key: 'read', label: STATUS_LABELS.read, icon: <CheckCircle className="w-4 h-4" />, color: 'from-emerald-50 to-emerald-100/50' },
]

export default function BookShelf() {
  const { books, filter, moveBook, selectBook, showAddForm, setShowAddForm } = useBookStore()
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  const getFilteredBooks = useCallback(
    (status: ReadingStatus) => {
      let filtered = books.filter((b) => b.status === status)
      const { searchQuery } = useBookStore.getState()
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase()
        filtered = filtered.filter(
          (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
        )
      }
      return filtered
    },
    [books]
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragOver = (_event: DragOverEvent) => {}

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)

    if (!over) return

    const activeBook = books.find((b) => b.id === active.id)
    if (!activeBook) return

    const overContainer = over.data.current?.status as ReadingStatus | undefined
    const overBook = books.find((b) => b.id === over.id)

    if (overContainer && overContainer !== activeBook.status) {
      moveBook(activeBook.id, overContainer)
    } else if (overBook && overBook.status !== activeBook.status) {
      moveBook(activeBook.id, overBook.status)
    }
  }

  const activeBook = activeId ? books.find((b) => b.id === activeId) : null

  const displayColumns = filter === 'all' ? STATUS_COLUMNS : STATUS_COLUMNS.filter((c) => c.key === filter)

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <header className="sticky top-0 z-40 bg-gradient-to-r from-[#8B6F47] to-[#6B5535] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Library className="w-7 h-7 text-amber-200" />
              <h1 className="text-2xl font-serif font-bold text-amber-50 tracking-wide">我的书架</h1>
            </div>
            <div className="flex items-center gap-3">
              <SearchBar />
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-amber-900 font-medium text-sm transition-colors shadow-md hover:shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">添加</span>
              </button>
            </div>
          </div>
          <div className="mt-3">
            <StatusFilter />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className={`grid gap-6 ${filter === 'all' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'}`}>
            {displayColumns.map((column) => {
              const columnBooks = getFilteredBooks(column.key)
              return (
                <div key={column.key} className="flex flex-col">
                  <div className={`flex items-center gap-2 mb-4 px-3 py-2 rounded-xl bg-gradient-to-r ${column.color} border border-white/50`}>
                    <span className="text-amber-800">{column.icon}</span>
                    <h2 className="text-sm font-semibold text-amber-900 font-serif">{column.label}</h2>
                    <span className="ml-auto text-xs text-amber-700/60 font-medium">{columnBooks.length} 本</span>
                  </div>
                  <SortableContext items={columnBooks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                    <div
                      className="grid gap-4 grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3"
                      data-status={column.key}
                    >
                      {columnBooks.map((book) => (
                        <BookCard
                          key={book.id}
                          book={book}
                          onClick={() => selectBook(book.id)}
                        />
                      ))}
                      {columnBooks.length === 0 && (
                        <div className="col-span-full py-12 text-center text-amber-400/60 text-sm">
                          暂无书籍，拖拽或添加到这里
                        </div>
                      )}
                    </div>
                  </SortableContext>
                </div>
              )
            })}
          </div>
          <DragOverlay>
            {activeBook ? (
              <div className="w-36 opacity-90 rotate-2">
                <BookCard book={activeBook} onClick={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      <BookDetail />
      {showAddForm && <AddBookForm />}
    </div>
  )
}
