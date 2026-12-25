import { render, screen } from '@testing-library/react'
import Privacy from '../app/legal/privacy/page'

describe('Privacy Policy Page', () => {
  it('documents voice, photo, and data deletion rights', () => {
    render(<Privacy />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Privacy Policy/i)
    expect(screen.getAllByText(/Browser speech recognition/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/Right to Erasure/i)).toBeInTheDocument()
  })
})
