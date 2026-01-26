import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '@/App'

test('move_n updates player position on the map', () => {
    const { container } = render(<App />)

    // initial map rows
    const rowsBefore = container.querySelectorAll('.map-row')
    expect(rowsBefore.length).toBeGreaterThan(7)
    // ensure there is a P in the original place
    expect(rowsBefore[7].textContent).toContain('P')

    const moveNorthBtn = screen.getByRole('button', { name: 'move_n' })
    fireEvent.click(moveNorthBtn)

    const rowsAfter = container.querySelectorAll('.map-row')
    // After moving north, the previous row should no longer have P and the row above should
    expect(rowsAfter[7].textContent).not.toContain('P')
    expect(rowsAfter[6].textContent).toContain('P')

    // Action log should include a move message
    const logs = container.querySelectorAll('.action-log p')
    expect(logs[0].textContent).toMatch(/Moved N/)
})

test('talk token updates action log', () => {
    const { container } = render(<App />)
    const talkBtn = screen.getByRole('button', { name: 'talk:sentinel-03' })
    fireEvent.click(talkBtn)
    const logs = container.querySelectorAll('.action-log p')
    expect(logs[0].textContent).toBe('You talk to sentinel-03.')
})
