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

  it('renders admin CMS with portfolio nav when authenticated', async () => {
    const services = createMockServices({
      auth: {
        isAuthenticated: vi.fn(() => true),
        getCurrentSession: async () => ({ userId: 'owner', email: 'owner@example.com' }),
        signInWithEmailPassword: async () => undefined,
        signOut: async () => undefined,
      },
      telemetry: {
        track: vi.fn(),
      },
      portfolioRepository: {
        getProfile: async () => null,
        listProjects: async () => [],
        listExperiences: async () => [],
        listCertificates: async () => [],
        listSkillCategories: async () => [],
        upsertProfile: async (profile) => ({ ...profile, updatedAt: new Date().toISOString() }),
        upsertProject: async (project) => project,
        upsertExperience: async (experience) => experience,
        upsertCertificate: async (certificate) => certificate,
        upsertSkillCategory: async (skillCategory) => skillCategory,
        removeProject: async () => undefined,
        removeExperience: async () => undefined,
        removeCertificate: async () => undefined,
        removeSkillCategory: async () => undefined,
        getProject: async () => null,
      },
    })

    renderWithProviders(<AppRouter />, {
      route: ROUTES.ADMIN,
      services,
    })

    expect(await screen.findByRole('heading', { name: /admin cms/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(await screen.findByRole('link', { name: 'Admin' })).toBeInTheDocument()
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
