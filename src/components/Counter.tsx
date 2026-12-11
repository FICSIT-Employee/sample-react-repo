import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)

  return (
    <section className="card" aria-labelledby="counter-heading">
      <div className="card-heading">
        <h2 id="counter-heading">Counter</h2>
        <p>Increment, decrement, or reset a value stored in component state.</p>
      </div>
      <p className="count" aria-live="polite">
        <span className="count-label">Current count</span>
        <span data-testid="count">{count}</span>
      </p>
      <div className="row">
        <button type="button" onClick={() => setCount((value) => value - 1)}>
          Decrement
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
        <button
          type="button"
          className="primary"
          onClick={() => setCount((value) => value + 1)}
        >
          Increment
        </button>
      </div>
    </section>
  )
}
