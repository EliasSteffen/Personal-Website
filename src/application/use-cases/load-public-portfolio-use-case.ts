import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import type {
  Certificate,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from '@/types'

export interface PublicPortfolioData {
  profile: Profile | null
  projects: Project[]
  experiences: Experience[]
  certificates: Certificate[]
  skills: SkillCategory[]
}

export function createLoadPublicPortfolioUseCase(
  repository: PortfolioRepositoryContract,
): () => Promise<PublicPortfolioData> {
  return async () => {
    const [profile, projects, experiences, certificates, skills] =
      await Promise.all([
        repository.getProfile(),
        repository.listProjects(),
        repository.listExperiences(),
        repository.listCertificates(),
        repository.listSkillCategories(),
      ])

    return {
      profile,
      projects,
      experiences,
      certificates,
      skills,
    }
  }
}
