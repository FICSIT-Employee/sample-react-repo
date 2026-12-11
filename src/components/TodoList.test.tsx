import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { TodoList } from './TodoList.tsx'

describe('TodoList', () => {
  it('adds, completes, and deletes a task', async () => {
    const user = userEvent.setup()
    render(<TodoList />)

    expect(screen.getByText('Nothing on the list yet.')).toBeInTheDocument()
    expect(screen.getByText('0 remaining')).toBeInTheDocument()

    await user.type(screen.getByLabelText('New task'), 'Ship the sample')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('Ship the sample')).toBeInTheDocument()
    expect(screen.getByText('1 remaining of 1')).toBeInTheDocument()
    expect(screen.queryByText('Nothing on the list yet.')).not.toBeInTheDocument()

    await user.click(screen.getByRole('checkbox', { name: 'Ship the sample' }))
    expect(screen.getByText('0 remaining of 1')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Delete Ship the sample' }),
    )
    expect(screen.queryByText('Ship the sample')).not.toBeInTheDocument()
    expect(screen.getByText('Nothing on the list yet.')).toBeInTheDocument()
  })

  it('ignores a blank task', async () => {
    const user = userEvent.setup()
    render(<TodoList />)

    await user.type(screen.getByLabelText('New task'), '   ')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('Nothing on the list yet.')).toBeInTheDocument()
    expect(screen.getByText('0 remaining')).toBeInTheDocument()
  })
})
