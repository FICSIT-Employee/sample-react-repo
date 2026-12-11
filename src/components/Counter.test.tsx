import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Counter } from './Counter.tsx'

describe('Counter', () => {
  it('starts at zero and updates when the buttons are used', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const count = screen.getByTestId('count')
    expect(count).toHaveTextContent('0')

    await user.click(screen.getByRole('button', { name: 'Increment' }))
    await user.click(screen.getByRole('button', { name: 'Increment' }))
    expect(count).toHaveTextContent('2')

    await user.click(screen.getByRole('button', { name: 'Decrement' }))
    expect(count).toHaveTextContent('1')

    await user.click(screen.getByRole('button', { name: 'Reset' }))
    expect(count).toHaveTextContent('0')
  })
})
