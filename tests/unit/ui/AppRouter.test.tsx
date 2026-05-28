import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ROUTES } from '@/config/constants'
import { AppRouter } from '@/ui/AppRouter'
import { createMockServices } from '../../support/createMockServices'
import { renderWithProviders } from '../../support/renderWithProviders'

describe('AppRouter', () => {
  it('renders portfolio placeholder on home route', async () => {
    const services = createMockServices({
      telemetry: {
        track: vi.fn(),
      },
    })

    renderWithProviders(<AppRouter />, {
      route: ROUTES.HOME,
      services,
    })

    expect(
      await screen.findByRole('heading', {
        name: /hello, i'm/i,
      }),
    ).toBeInTheDocument()
  })

  it('redirects admin route to login when unauthenticated', async () => {
    const services = createMockServices({
      auth: {
        isAuthenticated: vi.fn(() => false),
        getCurrentSession: async () => null,
        signInWithEmailPassword: async () => undefined,
        signOut: async () => undefined,
      },
      telemetry: {
        track: vi.fn(),
      },
    })

    renderWithProviders(<AppRouter />, {
      route: ROUTES.ADMIN,
      services,
    })

    expect(await screen.findByRole('heading', { name: /owner login/i })).toBeInTheDocument()
  })
})
