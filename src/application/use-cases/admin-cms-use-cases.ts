import { formatISO } from 'date-fns'
import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import {
  certificateSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillCategorySchema,
  type Certificate,
  type Experience,
  type Profile,
  type Project,
  type SkillCategory,
} from '@/types'

export interface AdminCmsPayload {
  profile: Profile | null
  projects: Project[]
  experiences: Experience[]
  certificates: Certificate[]
  skills: SkillCategory[]
}

export function createLoadAdminCmsUseCase(
  repository: PortfolioRepositoryContract,
): () => Promise<AdminCmsPayload> {
  return async () => {
    const [profile, projects, experiences, certificates, skills] =
      await Promise.all([
        repository.getProfile(),
        repository.listProjects(),
        repository.listExperiences(),
        repository.listCertificates(),
        repository.listSkillCategories(),
      ])

    return { profile, projects, experiences, certificates, skills }
  }
}

function withUpdatedAt(profile: Omit<Profile, 'updatedAt'>): Profile {
  return {
    ...profile,
    updatedAt: formatISO(new Date()),
  }
}

export function createUpsertProfileUseCase(
  repository: PortfolioRepositoryContract,
): (profile: Omit<Profile, 'updatedAt'>) => Promise<Profile> {
  return async (profile) => {
    const validatedProfile = profileSchema.parse(withUpdatedAt(profile))
    return repository.upsertProfile(validatedProfile)
  }
}

export function createUpsertProjectUseCaseForAdmin(
  repository: PortfolioRepositoryContract,
): (project: Project) => Promise<Project> {
  return async (project) => repository.upsertProject(projectSchema.parse(project))
}

export function createUpsertExperienceUseCase(
  repository: PortfolioRepositoryContract,
): (experience: Experience) => Promise<Experience> {
  return async (experience) =>
    repository.upsertExperience(experienceSchema.parse(experience))
}

export function createUpsertCertificateUseCase(
  repository: PortfolioRepositoryContract,
): (certificate: Certificate) => Promise<Certificate> {
  return async (certificate) =>
    repository.upsertCertificate(certificateSchema.parse(certificate))
}

export function createUpsertSkillCategoryUseCase(
  repository: PortfolioRepositoryContract,
): (skillCategory: SkillCategory) => Promise<SkillCategory> {
  return async (skillCategory) =>
    repository.upsertSkillCategory(skillCategorySchema.parse(skillCategory))
}

export function createRemoveEntityUseCases(repository: PortfolioRepositoryContract) {
  return {
    removeProject: repository.removeProject,
    removeExperience: repository.removeExperience,
    removeCertificate: repository.removeCertificate,
    removeSkillCategory: repository.removeSkillCategory,
  }
}
