import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { getEnv } from '@/config/env'
import { getFirebaseClients } from '@/lib/firebase'
import { createFirebaseAuthAdapter } from '@/services/firebase/auth.adapter'
import { createFirebaseDatabaseAdapter } from '@/services/firebase/database.adapter'
import { createFirebasePortfolioRepository } from '@/services/firebase/portfolio.repository'
import { createFirebaseStorageAdapter } from '@/services/firebase/storage.adapter'
import { createFirebaseTelemetryAdapter } from '@/services/firebase/telemetry.adapter'
import { App } from '@/ui/App'
import type { RuntimeDependencies } from './runtime-dependencies'

function buildRuntimeDependencies(): RuntimeDependencies {
  const env = getEnv()
  const firebaseClients = getFirebaseClients()
  const database = createFirebaseDatabaseAdapter(firebaseClients.firestore)

  return {
    auth: createFirebaseAuthAdapter(firebaseClients.auth),
    database,
    storage: createFirebaseStorageAdapter(firebaseClients.storage),
    telemetry: createFirebaseTelemetryAdapter(env.VITE_TELEMETRY_ENABLED),
    portfolioRepository: createFirebasePortfolioRepository(database),
  }
}

export function bootstrapApp(rootElement: HTMLElement): void {
  const runtimeDependencies = buildRuntimeDependencies()

  createRoot(rootElement).render(
    <StrictMode>
      <App dependencies={runtimeDependencies} />
    </StrictMode>,
  )
}
