## 1. 架构设计

```mermaid
flowchart TB
    subgraph 前端
        A["React + TypeScript"] --> B["Zustand 状态管理"]
        B --> C["localStorage 持久化"]
        A --> D["组件层"]
        D --> D1["BookCard 书籍卡片"]
        D --> D2["BookDetail 详情面板"]
        D --> D3["AddBookForm 添加表单"]
        D --> D4["SearchBar 搜索栏"]
        D --> D5["StatusFilter 状态筛选"]
        D --> D6["BookShelf 书架布局"]
    end
    C <-->|"读写"| E["本地存储层"]
```

纯前端架构，无后端服务。所有数据存储在浏览器 localStorage 中，实现完全离线可用。

## 2. 技术说明

- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**：vite-init
- **后端**：无
- **数据库**：localStorage（浏览器本地存储）
- **状态管理**：Zustand（含 persist 中间件自动持久化）
- **拖拽库**：@dnd-kit/core + @dnd-kit/sortable（轻量级 React 拖拽方案）
- **图标库**：lucide-react

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 书架主页，展示所有书籍卡片和交互功能 |

单页应用，无需多路由。

## 4. API定义

无后端 API，所有数据操作通过 Zustand store 完成。

### 数据操作接口

```typescript
interface BookStore {
  books: Book[]
  filter: ReadingStatus | 'all'
  searchQuery: string
  addBook: (book: Omit<Book, 'id'>) => void
  updateBook: (id: string, updates: Partial<Book>) => void
  deleteBook: (id: string) => void
  moveBook: (id: string, status: ReadingStatus) => void
  setFilter: (filter: ReadingStatus | 'all') => void
  setSearchQuery: (query: string) => void
}
```

## 5. 服务端架构图

不适用（纯前端项目）

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    Book {
        string id PK
        string title
        string author
        string coverUrl
        string description
        number pageCount
        number rating
        ReadingStatus status
        string dateAdded
    }
```

### 6.2 数据定义

```typescript
type ReadingStatus = 'want_to_read' | 'reading' | 'read'

interface Book {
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
```

初始数据：预置 8-10 本中文经典书籍，覆盖三种阅读状态，确保页面加载即有内容展示。
