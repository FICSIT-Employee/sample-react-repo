import { Counter } from './components/Counter.tsx'
import { TodoList } from './components/TodoList.tsx'

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">Vite · React · TypeScript</p>
        <h1>Sample React</h1>
        <p className="lede">
          A small working starter: a counter, a todo list, ESLint, and tests
          with Vitest and React Testing Library.
        </p>
      </header>
      <main className="grid">
        <Counter />
        <TodoList />
      </main>
    </div>
  )
}
