import { describe, expect, it } from 'vitest'
import type { IAuth } from '@/interfaces/core'

interface AuthAdapterContractHarness {
  adapterName: string
  createAdapter: () => IAuth
  expectSignOutSideEffect: () => void
}

export function runAuthAdapterContractSuite({
  adapterName,
  createAdapter,
  expectSignOutSideEffect,
}: AuthAdapterContractHarness): void {
  describe(`${adapterName} auth adapter contract`, () => {
    it('exposes promise-based signOut behavior', async () => {
      const adapter = createAdapter()

      await expect(adapter.signOut()).resolves.toBeUndefined()
      expectSignOutSideEffect()
    })
  })
}
