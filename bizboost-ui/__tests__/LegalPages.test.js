import { render, screen } from '@testing-library/react'
import TermsPage from '../app/legal/terms/page'

describe('Terms of Service Page', () => {
  it('renders a heading', () => {
    render(<TermsPage />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent(/Terms of Service/i)
  })
})
