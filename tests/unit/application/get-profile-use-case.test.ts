import { describe, expect, it, vi } from 'vitest'
import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import { createGetProfileUseCase } from '@/application/use-cases/get-profile-use-case'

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

describe('createGetProfileUseCase', () => {
  it('returns profile data when repository resolves successfully', async () => {
    const repository = createRepository({
      getProfile: vi.fn(async () => ({
        id: 'profile',
        fullName: 'Elias Steffen',
        title: 'Software and AI Engineer',
        bio: '...',
        location: 'Berlin',
        updatedAt: '2026-05-28T10:00:00+00:00',
      })),
    })

    const getProfile = createGetProfileUseCase(repository)

    await expect(getProfile()).resolves.toMatchObject({
      id: 'profile',
      fullName: 'Elias Steffen',
    })
  })

  it('propagates repository failures unchanged', async () => {
    const expectedError = new Error('repository unavailable')
    const repository = createRepository({
      getProfile: vi.fn(async () => {
        throw expectedError
      }),
    })

    const getProfile = createGetProfileUseCase(repository)

    await expect(getProfile()).rejects.toBe(expectedError)
  })
})
