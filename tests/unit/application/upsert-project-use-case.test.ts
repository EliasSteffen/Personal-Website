import { describe, expect, it, vi } from 'vitest'
import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import { createUpsertProjectUseCase } from '@/application/use-cases/upsert-project-use-case'

const validProject = {
  id: 'project-1',
  name: 'Portfolio',
  summary: 'Portfolio and owner-only CMS.',
  tags: ['React', 'TypeScript'],
  startDate: '2026-01-01T00:00:00+00:00',
  featured: true,
}

const createRepository = (
  overrides: Partial<PortfolioRepositoryContract> = {},
): PortfolioRepositoryContract => ({
  getProfile: async () => null,
  upsertProfile: async (profile) => profile,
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
  upsertProject: async (project) => project,
  removeProject: async () => undefined,
  ...overrides,
})

describe('createUpsertProjectUseCase', () => {
  it('stores a validated project and returns repository output', async () => {
    const upsertProject = vi.fn(async (project) => project)
    const repository = createRepository({ upsertProject })
    const useCase = createUpsertProjectUseCase(repository)

    await expect(useCase(validProject)).resolves.toMatchObject({
      id: validProject.id,
    })
    expect(upsertProject).toHaveBeenCalledTimes(1)
  })

  it('rejects invalid project input before repository call', async () => {
    const upsertProject = vi.fn(async (project) => project)
    const repository = createRepository({ upsertProject })
    const useCase = createUpsertProjectUseCase(repository)

    await expect(
      useCase({
        ...validProject,
        startDate: 'invalid-date',
      }),
    ).rejects.toThrow()
    expect(upsertProject).not.toHaveBeenCalled()
  })
})
