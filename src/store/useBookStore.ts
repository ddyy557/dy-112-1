import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Book, ReadingStatus } from '@/types/book'
import { initialBooks } from '@/data/initialBooks'

interface BookStore {
  books: Book[]
  filter: ReadingStatus | 'all'
  searchQuery: string
  selectedBookId: string | null
  showAddForm: boolean
  editingBookId: string | null
  addBook: (book: Omit<Book, 'id' | 'dateAdded'>) => void
  updateBook: (id: string, updates: Partial<Book>) => void
  deleteBook: (id: string) => void
  moveBook: (id: string, status: ReadingStatus) => void
  setFilter: (filter: ReadingStatus | 'all') => void
  setSearchQuery: (query: string) => void
  selectBook: (id: string | null) => void
  setShowAddForm: (show: boolean) => void
  setEditingBookId: (id: string | null) => void
  getFilteredBooks: () => Book[]
}

export const useBookStore = create<BookStore>()(
  persist(
    (set, get) => ({
      books: initialBooks,
      filter: 'all',
      searchQuery: '',
      selectedBookId: null,
      showAddForm: false,
      editingBookId: null,

      addBook: (book) =>
        set((state) => ({
          books: [
            ...state.books,
            {
              ...book,
              id: crypto.randomUUID(),
              dateAdded: new Date().toISOString().split('T')[0],
            },
          ],
        })),

      updateBook: (id, updates) =>
        set((state) => ({
          books: state.books.map((b) =>
            b.id === id ? { ...b, ...updates } : b
          ),
        })),

      deleteBook: (id) =>
        set((state) => ({
          books: state.books.filter((b) => b.id !== id),
          selectedBookId: state.selectedBookId === id ? null : state.selectedBookId,
        })),

      moveBook: (id, status) =>
        set((state) => ({
          books: state.books.map((b) =>
            b.id === id ? { ...b, status } : b
          ),
        })),

      setFilter: (filter) => set({ filter }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      selectBook: (selectedBookId) => set({ selectedBookId }),
      setShowAddForm: (showAddForm) => set({ showAddForm }),
      setEditingBookId: (editingBookId) => set({ editingBookId }),

      getFilteredBooks: () => {
        const { books, filter, searchQuery } = get()
        let filtered = books

        if (filter !== 'all') {
          filtered = filtered.filter((b) => b.status === filter)
        }

        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase()
          filtered = filtered.filter(
            (b) =>
              b.title.toLowerCase().includes(q) ||
              b.author.toLowerCase().includes(q)
          )
        }

        return filtered
      },
    }),
    {
      name: 'bookshelf-storage',
    }
  )
)
