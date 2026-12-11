import { useState } from 'react'
import { fetchSampleData } from './api.ts'
import { Counter } from './components/Counter.tsx'
import { HtmlPreview } from './components/HtmlPreview.tsx'
import { TodoList } from './components/TodoList.tsx'

export default function App() {
  const [note, setNote] = useState('Sample note')
  const [fetchStatus, setFetchStatus] = useState('Not requested')

  async function loadSample() {
    setFetchStatus('Requesting…')
    try {
      const body = await fetchSampleData()
      setFetchStatus(body.slice(0, 80) || 'Empty response')
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Request failed'
      setFetchStatus(message)
    }
  }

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
        <section className="card fixtures" aria-labelledby="fixtures-heading">
          <div className="card-heading">
            <h2 id="fixtures-heading">Preview</h2>
            <p>Type a short note and preview it below.</p>
          </div>
          <form
            className="field"
            onSubmit={(event) => {
              event.preventDefault()
            }}
          >
            <label htmlFor="note-input">Note</label>
            <input
              id="note-input"
              type="text"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </form>
          <HtmlPreview markup={note} />
          <div className="row fetch-row">
            <button type="button" onClick={() => void loadSample()}>
              Load sample
            </button>
            <p className="fetch-status">{fetchStatus}</p>
          </div>
        </section>
      </main>
    </div>
  )
}
