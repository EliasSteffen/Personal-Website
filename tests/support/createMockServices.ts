import type { AppServices } from '@/context/ServiceContext'

export function createMockServices(
  overrides: Partial<AppServices> = {},
): AppServices {
  return {
    auth: {
      isAuthenticated: () => false,
      getCurrentSession: async () => null,
      signInWithEmailPassword: async () => undefined,
      signOut: async () => undefined,
    },
    database: {
      list: async () => [],
      getDoc: async () => null,
      create: async (_collection, entity) => entity,
      update: async (_collection, _id, entity) => entity as never,
      remove: async () => undefined,
    },
    storage: {
      uploadFile: async () => '',
      getFileUrl: async () => '',
      removeFile: async () => undefined,
    },
    telemetry: {
      track: () => undefined,
    },
    portfolioRepository: {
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
    },
    ...overrides,
  }
}
