import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import type { Project } from '@/types'

export function createListProjectsUseCase(
  repository: PortfolioRepositoryContract,
): () => Promise<Project[]> {
  return async () => repository.listProjects()
}
