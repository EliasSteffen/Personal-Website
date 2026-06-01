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

export const EMPTY_PORTFOLIO_COLLECTIONS = {
  projects: [] as Project[],
  experiences: [] as Experience[],
  certificates: [] as Certificate[],
  skills: [] as SkillCategory[],
}

export function createLoadPublicPortfolioProfileUseCase(
  repository: PortfolioRepositoryContract,
): () => Promise<Profile | null> {
  return () => repository.getProfile()
}

export function createLoadPublicPortfolioCollectionsUseCase(
  repository: PortfolioRepositoryContract,
): () => Promise<
  Pick<PublicPortfolioData, 'projects' | 'experiences' | 'certificates' | 'skills'>
> {
  return async () => {
    const [projects, experiences, certificates, skills] = await Promise.all([
      repository.listProjects(),
      repository.listExperiences(),
      repository.listCertificates(),
      repository.listSkillCategories(),
    ])

    return { projects, experiences, certificates, skills }
  }
}

export function createLoadPublicPortfolioUseCase(
  repository: PortfolioRepositoryContract,
): () => Promise<PublicPortfolioData> {
  const loadProfile = createLoadPublicPortfolioProfileUseCase(repository)
  const loadCollections = createLoadPublicPortfolioCollectionsUseCase(repository)

  return async () => {
    const profile = await loadProfile()
    const collections = await loadCollections()
    return { profile, ...collections }
  }
}
