import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'

import App from './App'

// Logged out, "/" redirects to the auth page, so the login form must show.
test('renders the auth page for a logged-out visitor', () => {
  render(<App />)

  expect(screen.getByLabelText('E-mail')).toBeInTheDocument()
  expect(screen.getByLabelText('Password')).toBeInTheDocument()
})
