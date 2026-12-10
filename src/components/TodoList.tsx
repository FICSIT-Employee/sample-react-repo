import { useState, type FormEvent } from 'react'

type Todo = {
  id: string
  text: string
  done: boolean
}

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [draft, setDraft] = useState('')

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) {
      return
    }

    setTodos((items) => [
      ...items,
      { id: crypto.randomUUID(), text, done: false },
    ])
    setDraft('')
  }

  function toggleTodo(id: string) {
    setTodos((items) =>
      items.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    )
  }

  function deleteTodo(id: string) {
    setTodos((items) => items.filter((item) => item.id !== id))
  }

  const remaining = todos.filter((item) => !item.done).length

  return (
    <section className="card" aria-labelledby="todo-heading">
      <div className="card-heading">
        <h2 id="todo-heading">Todo list</h2>
        <p>Add a task, mark it done, or remove it.</p>
      </div>
      <form className="todo-form" onSubmit={addTodo}>
        <label htmlFor="todo-input">New task</label>
        <div className="row">
          <input
            id="todo-input"
            name="task"
            type="text"
            value={draft}
            placeholder="Write a task"
            autoComplete="off"
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" className="primary">
            Add
          </button>
        </div>
      </form>
      <p className="status">
        {todos.length > 0
          ? `${remaining} remaining of ${todos.length}`
          : `${remaining} remaining`}
      </p>
      {todos.length === 0 ? (
        <p className="empty">Nothing on the list yet.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.done ? 'done' : undefined}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>
              <button
                type="button"
                onClick={() => deleteTodo(todo.id)}
                aria-label={`Delete ${todo.text}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
