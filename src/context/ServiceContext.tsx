import { createContext } from 'react'
import type { PortfolioRepositoryContract } from '@/application/contracts/portfolio-repository-contract'
import type { IAuth, IDatabase, IStorage, ITelemetry } from '@/interfaces/core'

export interface AppServices {
  auth: IAuth
  database: IDatabase
  storage: IStorage
  telemetry: ITelemetry
  portfolioRepository: PortfolioRepositoryContract
}

export const ServiceContext = createContext<AppServices | null>(null)
