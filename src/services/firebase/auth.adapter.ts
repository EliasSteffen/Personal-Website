import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type Auth,
} from 'firebase/auth'
import type { IAuth } from '@/interfaces/core'

export function createFirebaseAuthAdapter(auth: Auth): IAuth {
  return {
    isAuthenticated: () => auth.currentUser !== null,
    getCurrentSession: async () => {
      const currentUser = auth.currentUser
      if (!currentUser || !currentUser.email) {
        return null
      }

      return {
        userId: currentUser.uid,
        email: currentUser.email,
      }
    },
    signInWithEmailPassword: async (email, password) => {
      await signInWithEmailAndPassword(auth, email, password)
    },
    signOut: async () => {
      await firebaseSignOut(auth)
    },
  }
}
