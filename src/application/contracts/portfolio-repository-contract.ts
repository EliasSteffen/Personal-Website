import type {
  Certificate,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from '@/types'

export interface PortfolioRepositoryContract {
  getProfile: () => Promise<Profile | null>
  upsertProfile: (profile: Profile) => Promise<Profile>
  listProjects: () => Promise<Project[]>
  getProject: (projectId: string) => Promise<Project | null>
  listExperiences: () => Promise<Experience[]>
  upsertExperience: (experience: Experience) => Promise<Experience>
  removeExperience: (experienceId: string) => Promise<void>
  listCertificates: () => Promise<Certificate[]>
  upsertCertificate: (certificate: Certificate) => Promise<Certificate>
  removeCertificate: (certificateId: string) => Promise<void>
  listSkillCategories: () => Promise<SkillCategory[]>
  upsertSkillCategory: (skillCategory: SkillCategory) => Promise<SkillCategory>
  removeSkillCategory: (skillCategoryId: string) => Promise<void>
  upsertProject: (project: Project) => Promise<Project>
  removeProject: (projectId: string) => Promise<void>
}
