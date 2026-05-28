import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import { projectSchema, type Project } from '@/types'

export function createUpsertProjectUseCase(
  repository: PortfolioRepositoryContract,
): (input: Project) => Promise<Project> {
  return async (input) => {
    const validatedProject = projectSchema.parse(input)
    return repository.upsertProject(validatedProject)
  }
}
