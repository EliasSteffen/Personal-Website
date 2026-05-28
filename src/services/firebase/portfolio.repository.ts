import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import { COLLECTION_KEYS, DOCUMENT_KEYS } from '@/config/constants'
import type { IDatabase } from '@/interfaces/core'
import type { Certificate, Experience, Profile, Project, SkillCategory } from '@/types'
import {
  certificateMapper,
  experienceMapper,
  profileMapper,
  projectMapper,
  skillCategoryMapper,
  type FirebaseCertificateDto,
  type FirebaseExperienceDto,
  type FirebaseProfileDto,
  type FirebaseProjectDto,
  type FirebaseSkillCategoryDto,
} from '@/services/firebase/mappers/portfolio.mappers'

export function createFirebasePortfolioRepository(
  database: IDatabase,
): PortfolioRepositoryContract {
  return {
    getProfile: async () => {
      const profile = await database.getDoc<FirebaseProfileDto>(
        COLLECTION_KEYS.PROFILE,
        DOCUMENT_KEYS.PROFILE_MAIN,
      )

      return profile ? profileMapper.toDomain(profile) : null
    },
    upsertProfile: async (profile: Profile) => {
      const profileDto = profileMapper.toDto(profile)
      await database.update<FirebaseProfileDto>(
        COLLECTION_KEYS.PROFILE,
        DOCUMENT_KEYS.PROFILE_MAIN,
        profileDto,
      )

      return profile
    },
    listProjects: async () => {
      const projects = await database.list<FirebaseProjectDto>(
        COLLECTION_KEYS.PROJECTS,
      )
      return projects.map((project) => projectMapper.toDomain(project))
    },
    getProject: async (projectId: string) => {
      const project = await database.getDoc<FirebaseProjectDto>(
        COLLECTION_KEYS.PROJECTS,
        projectId,
      )
      return project ? projectMapper.toDomain(project) : null
    },
    listExperiences: async () => {
      const experiences = await database.list<FirebaseExperienceDto>(
        COLLECTION_KEYS.EXPERIENCES,
      )
      return experiences.map((experience) =>
        experienceMapper.toDomain(experience),
      )
    },
    upsertExperience: async (experience: Experience) => {
      const experienceDto = experienceMapper.toDto(experience)
      await database.update<FirebaseExperienceDto>(
        COLLECTION_KEYS.EXPERIENCES,
        experience.id,
        experienceDto,
      )
      return experience
    },
    removeExperience: async (experienceId: string) => {
      await database.remove(COLLECTION_KEYS.EXPERIENCES, experienceId)
    },
    listCertificates: async () => {
      const certificates = await database.list<FirebaseCertificateDto>(
        COLLECTION_KEYS.CERTIFICATES,
      )
      return certificates.map((certificate) =>
        certificateMapper.toDomain(certificate),
      )
    },
    upsertCertificate: async (certificate: Certificate) => {
      const certificateDto = certificateMapper.toDto(certificate)
      await database.update<FirebaseCertificateDto>(
        COLLECTION_KEYS.CERTIFICATES,
        certificate.id,
        certificateDto,
      )
      return certificate
    },
    removeCertificate: async (certificateId: string) => {
      await database.remove(COLLECTION_KEYS.CERTIFICATES, certificateId)
    },
    listSkillCategories: async () => {
      const categories = await database.list<FirebaseSkillCategoryDto>(
        COLLECTION_KEYS.SKILLS,
      )
      return categories.map((category) => skillCategoryMapper.toDomain(category))
    },
    upsertSkillCategory: async (skillCategory: SkillCategory) => {
      const skillCategoryDto = skillCategoryMapper.toDto(skillCategory)
      await database.update<FirebaseSkillCategoryDto>(
        COLLECTION_KEYS.SKILLS,
        skillCategory.id,
        skillCategoryDto,
      )
      return skillCategory
    },
    removeSkillCategory: async (skillCategoryId: string) => {
      await database.remove(COLLECTION_KEYS.SKILLS, skillCategoryId)
    },
    upsertProject: async (project: Project) => {
      const projectDto = projectMapper.toDto(project)
      await database.update<FirebaseProjectDto>(
        COLLECTION_KEYS.PROJECTS,
        project.id,
        projectDto,
      )
      return project
    },
    removeProject: async (projectId: string) => {
      await database.remove(COLLECTION_KEYS.PROJECTS, projectId)
    },
  }
}
