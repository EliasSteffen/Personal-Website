import { describe } from 'vitest'
import type { IAuth } from '@/interfaces/core'
import { runAuthAdapterContractSuite } from '../../../support/adapter-contract-suite'

function createMockAuthAdapter(): IAuth {
  return {
    isAuthenticated: () => true,
    getCurrentSession: async () => ({ userId: 'mock-owner', email: 'owner@example.com' }),
    signInWithEmailPassword: async () => undefined,
    signOut: async () => undefined,
  }
}

describe('mock auth adapter', () => {
  runAuthAdapterContractSuite({
    adapterName: 'mock',
    createAdapter: createMockAuthAdapter,
    expectSignOutSideEffect: () => {
      // No side effects expected for in-memory mock provider.
    },
  })
})
