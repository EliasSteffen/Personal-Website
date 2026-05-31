import { describe, expect, it } from 'vitest'
import { formatPortfolioLoadError } from '@/ui/portfolio/formatPortfolioLoadError'

describe('formatPortfolioLoadError', () => {
  it('maps timeout errors to a connection-focused message', () => {
    expect(
      formatPortfolioLoadError(new Error('Portfolio request timed out.')),
    ).toBe(
      'This is taking longer than expected. Check your internet connection and try again.',
    )
  })

  it('maps unknown errors to a generic message', () => {
    expect(formatPortfolioLoadError(new Error('Firestore unavailable'))).toBe(
      "We couldn't load the site right now. Please try again in a moment.",
    )
  })

  it('maps non-Error values to a generic message', () => {
    expect(formatPortfolioLoadError('unexpected failure')).toBe(
      "We couldn't load the site right now. Please try again in a moment.",
    )
  })
})
