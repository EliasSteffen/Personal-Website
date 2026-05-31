import { Route, Routes } from 'react-router-dom'
import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { AppServices } from '@/context/ServiceContext'
import { PortfolioLayout } from '@/ui/portfolio/PortfolioLayout'
import { createMockServices } from '../../../support/createMockServices'
import { renderWithProviders } from '../../../support/renderWithProviders'

function renderPortfolioLayout(services: AppServices) {
  return renderWithProviders(
    <Routes>
      <Route element={<PortfolioLayout />}>
        <Route index element={<div>Portfolio home content</div>} />
      </Route>
    </Routes>,
    { route: '/', services },
  )
}

function createPendingPortfolioRepository(): AppServices['portfolioRepository'] {
  const pending = () => new Promise<never>(() => {})

  return {
    getProfile: pending,
    listProjects: pending,
    getProject: pending,
    listExperiences: pending,
    upsertExperience: async (experience) => experience,
    removeExperience: async () => undefined,
    listCertificates: pending,
    upsertCertificate: async (certificate) => certificate,
    removeCertificate: async () => undefined,
    listSkillCategories: pending,
    upsertSkillCategory: async (skillCategory) => skillCategory,
    removeSkillCategory: async () => undefined,
    upsertProfile: async (profile) => profile,
    upsertProject: async (project) => project,
    removeProject: async () => undefined,
  }
}

function createFailingPortfolioRepository(): AppServices['portfolioRepository'] {
  const fail = () => Promise.reject(new Error('Portfolio request timed out.'))

  return {
    getProfile: fail,
    listProjects: fail,
    getProject: fail,
    listExperiences: fail,
    upsertExperience: async (experience) => experience,
    removeExperience: async () => undefined,
    listCertificates: fail,
    upsertCertificate: async (certificate) => certificate,
    removeCertificate: async () => undefined,
    listSkillCategories: fail,
    upsertSkillCategory: async (skillCategory) => skillCategory,
    removeSkillCategory: async () => undefined,
    upsertProfile: async (profile) => profile,
    upsertProject: async (project) => project,
    removeProject: async () => undefined,
  }
}

async function flushRetryTimers() {
  await act(async () => {
    await vi.runAllTimersAsync()
  })
}

describe('PortfolioLayout', () => {
  it('shows the branded loading screen while portfolio data is loading', () => {
    renderPortfolioLayout(
      createMockServices({
        portfolioRepository: createPendingPortfolioRepository(),
      }),
    )

    expect(screen.getByRole('status')).toHaveTextContent(/loading portfolio/i)
    expect(screen.queryByText('Portfolio home content')).not.toBeInTheDocument()
  })

  it('shows a friendly error message after load failures', async () => {
    vi.useFakeTimers()

    try {
      renderPortfolioLayout(
        createMockServices({
          portfolioRepository: createFailingPortfolioRepository(),
        }),
      )

      await flushRetryTimers()

      expect(
        screen.getByRole('heading', { name: /couldn't load the site/i }),
      ).toBeInTheDocument()
      expect(
        screen.getByText(
          /this is taking longer than expected\. check your internet connection and try again\./i,
        ),
      ).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })

  it('retries loading when Try again is clicked', async () => {
    const getProfile = vi
      .fn()
      .mockRejectedValueOnce(new Error('Portfolio request timed out.'))
      .mockRejectedValueOnce(new Error('Portfolio request timed out.'))
      .mockRejectedValueOnce(new Error('Portfolio request timed out.'))
      .mockResolvedValue({
        id: 'main',
        fullName: 'Elias Steffen',
        title: 'Engineer',
        bio: 'Bio',
        location: 'Earth',
        updatedAt: new Date().toISOString(),
      })

    renderPortfolioLayout(
      createMockServices({
        portfolioRepository: {
          ...createMockServices().portfolioRepository,
          getProfile,
          listProjects: async () => [],
          listExperiences: async () => [],
          listCertificates: async () => [],
          listSkillCategories: async () => [],
        },
      }),
    )

    expect(
      await screen.findByRole('button', { name: /try again/i }, { timeout: 5000 }),
    ).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /try again/i }))

    expect(
      await screen.findByText('Portfolio home content', {}, { timeout: 5000 }),
    ).toBeInTheDocument()
  }, 10000)
})
