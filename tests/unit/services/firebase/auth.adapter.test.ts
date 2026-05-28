import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createFirebaseAuthAdapter } from '@/services/firebase/auth.adapter'
import { runAuthAdapterContractSuite } from '../../../support/adapter-contract-suite'

const firebaseSignOutMock = vi.hoisted(() => vi.fn())
const signInWithEmailAndPasswordMock = vi.hoisted(() => vi.fn())

vi.mock('firebase/auth', async (importOriginal) => {
  const module = await importOriginal<typeof import('firebase/auth')>()
  return {
    ...module,
    signOut: firebaseSignOutMock,
    signInWithEmailAndPassword: signInWithEmailAndPasswordMock,
  }
})

const mockAuth = {
  currentUser: {
    uid: 'owner-id',
    email: 'owner@example.com',
  },
} as never

describe('createFirebaseAuthAdapter', () => {
  beforeEach(() => {
    firebaseSignOutMock.mockReset()
    signInWithEmailAndPasswordMock.mockReset()
  })

  runAuthAdapterContractSuite({
    adapterName: 'firebase',
    createAdapter: () => createFirebaseAuthAdapter(mockAuth),
    expectSignOutSideEffect: () => {
      expect(firebaseSignOutMock).toHaveBeenCalledWith(mockAuth)
    },
  })

  it('returns authenticated session metadata from current user', async () => {
    const adapter = createFirebaseAuthAdapter(mockAuth)

    await expect(adapter.getCurrentSession()).resolves.toEqual({
      userId: 'owner-id',
      email: 'owner@example.com',
    })
  })
})
