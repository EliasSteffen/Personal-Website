import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PORTFOLIO_NAV_ITEMS, ROUTES } from '@/config/constants'
import { AppRouter } from '@/ui/AppRouter'
import { renderWithProviders } from '../support/renderWithProviders'

describe('Portfolio multipage smoke', () => {
  it('renders home hero and multipage navigation', async () => {
    renderWithProviders(<AppRouter />, { route: ROUTES.HOME })

    expect(await screen.findByRole('heading', { name: /hello, i'm/i })).toBeInTheDocument()

    const nav = screen.getByRole('navigation', { name: /portfolio pages/i })
    const links = within(nav).getAllByRole('link')
    const hrefs = links.map((link) => link.getAttribute('href'))

    for (const item of PORTFOLIO_NAV_ITEMS) {
      expect(hrefs).toContain(item.to)
    }
  })

  it('navigates to about page content', async () => {
    renderWithProviders(<AppRouter />, { route: ROUTES.ABOUT })

    expect(
      await screen.findByRole('heading', { name: /the mind behind the craft/i }),
    ).toBeInTheDocument()
  })
})
