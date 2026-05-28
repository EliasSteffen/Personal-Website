import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PORTFOLIO_NAV_ITEMS } from '@/config/constants'
import { AppRouter } from '@/ui/AppRouter'
import { renderWithProviders } from '../../../support/renderWithProviders'

describe('Portfolio accessibility basics', () => {
  it('renders a skip link to main content', async () => {
    renderWithProviders(<AppRouter />)

    expect(
      await screen.findByRole('link', { name: /skip to content/i }),
    ).toHaveAttribute('href', '#main-content')
  })

  it('renders route navigation links for portfolio pages', async () => {
    renderWithProviders(<AppRouter />)

    const nav = await screen.findByRole('navigation', { name: /portfolio pages/i })
    const links = nav.querySelectorAll('a')
    expect(links.length).toBeGreaterThanOrEqual(PORTFOLIO_NAV_ITEMS.length)
    for (const item of PORTFOLIO_NAV_ITEMS) {
      expect(
        Array.from(links).some((link) => link.getAttribute('href') === item.to),
      ).toBe(true)
    }
  })
})
