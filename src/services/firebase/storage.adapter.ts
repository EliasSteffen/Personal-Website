import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
  type FirebaseStorage,
} from 'firebase/storage'
import type { IStorage } from '@/interfaces/core'

function normalizeStoragePath(path: string): string {
  return path.trim().replace(/^\/+/, '')
}

export function createFirebaseStorageAdapter(
  firebaseStorage: FirebaseStorage,
): IStorage {
  return {
    uploadFile: async (path, file) => {
      const normalizedPath = normalizeStoragePath(path)
      const storageRef = ref(firebaseStorage, normalizedPath)
      await uploadBytes(storageRef, file)

      return normalizedPath
    },
    getFileUrl: async (path) => {
      const storageRef = ref(firebaseStorage, normalizeStoragePath(path))
      return getDownloadURL(storageRef)
    },
    removeFile: async (path) => {
      const storageRef = ref(firebaseStorage, normalizeStoragePath(path))
      await deleteObject(storageRef)
    },
  }
}
