import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AdminPage } from '@/ui/pages/AdminPage'
import { createMockServices } from '../../../support/createMockServices'
import { renderWithProviders } from '../../../support/renderWithProviders'

function createAdminServices() {
  const upsertProject = vi.fn(async (project) => project)

  return createMockServices({
    auth: {
      isAuthenticated: () => true,
      getCurrentSession: async () => ({ userId: 'owner', email: 'owner@example.com' }),
      signInWithEmailPassword: async () => undefined,
      signOut: async () => undefined,
    },
    portfolioRepository: {
      getProfile: async () => null,
      upsertProfile: async (profile) => ({ ...profile, updatedAt: new Date().toISOString() }),
      listProjects: async () => [],
      getProject: async () => null,
      listExperiences: async () => [],
      upsertExperience: async (experience) => experience,
      removeExperience: async () => undefined,
      listCertificates: async () => [],
      upsertCertificate: async (certificate) => certificate,
      removeCertificate: async () => undefined,
      listSkillCategories: async () => [],
      upsertSkillCategory: async (skillCategory) => skillCategory,
      removeSkillCategory: async () => undefined,
      upsertProject,
      removeProject: async () => undefined,
    },
  })
}

describe('AdminPage project form', () => {
  it('shows inline validation and prevents invalid submit', async () => {
    const services = createAdminServices()
    renderWithProviders(<AdminPage />, { services })

    const projectSection = (
      await screen.findByRole('heading', { name: 'Projects' })
    ).closest('section')
    expect(projectSection).toBeTruthy()
    const projectScope = within(projectSection!)

    fireEvent.click(projectScope.getByRole('button', { name: /^save project$/i }))

    await waitFor(() => {
      expect(
        projectScope.getAllByText(/at least 1|required|too small/i).length,
      ).toBeGreaterThan(0)
    })
    expect(services.portfolioRepository.upsertProject).not.toHaveBeenCalled()
  })

  it('submits valid project data through service layer', async () => {
    const services = createAdminServices()
    renderWithProviders(<AdminPage />, { services })

    const projectSection = (
      await screen.findByRole('heading', { name: 'Projects' })
    ).closest('section')
    expect(projectSection).toBeTruthy()
    const projectScope = within(projectSection!)

    fireEvent.change(projectScope.getByLabelText('ID'), {
      target: { value: 'project-new' },
    })
    fireEvent.change(projectScope.getByLabelText('Name'), {
      target: { value: 'New Project' },
    })
    fireEvent.change(projectScope.getByLabelText('Summary'), {
      target: { value: 'Admin managed summary.' },
    })
    fireEvent.change(projectScope.getByLabelText('Tags (comma separated)'), {
      target: { value: 'React, TypeScript' },
    })
    fireEvent.change(projectScope.getByLabelText('Start date'), {
      target: { value: '2026-01-05' },
    })

    fireEvent.click(projectScope.getByRole('button', { name: /^save project$/i }))

    await waitFor(() => {
      expect(services.portfolioRepository.upsertProject).toHaveBeenCalledTimes(1)
    })
  })
})
