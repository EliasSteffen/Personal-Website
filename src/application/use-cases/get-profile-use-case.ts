import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import type { Profile } from '@/types'

export function createGetProfileUseCase(
  repository: PortfolioRepositoryContract,
): () => Promise<Profile | null> {
  return async () => repository.getProfile()
}
