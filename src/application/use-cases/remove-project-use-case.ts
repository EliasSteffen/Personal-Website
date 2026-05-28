import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'

export function createRemoveProjectUseCase(
  repository: PortfolioRepositoryContract,
): (projectId: string) => Promise<void> {
  return async (projectId) => repository.removeProject(projectId)
}
