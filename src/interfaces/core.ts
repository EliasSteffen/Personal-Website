import type { COLLECTION_NAMES } from '@/config/constants'
import type { TelemetryEvent } from '@/types'

export type CollectionName = (typeof COLLECTION_NAMES)[number]

export interface ListOptions {
  limit?: number
  orderBy?: string
  direction?: 'asc' | 'desc'
}

export interface AuthSession {
  userId: string
  email: string
}

export interface IAuth {
  isAuthenticated: () => boolean
  getCurrentSession: () => Promise<AuthSession | null>
  signInWithEmailPassword: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

export interface IDatabase {
  list: <TEntity>(
    collection: CollectionName,
    options?: ListOptions,
  ) => Promise<TEntity[]>
  getDoc: <TEntity>(
    collection: CollectionName,
    id: string,
  ) => Promise<TEntity | null>
  create: <TEntity>(
    collection: CollectionName,
    entity: TEntity,
  ) => Promise<TEntity>
  update: <TEntity>(
    collection: CollectionName,
    id: string,
    entity: Partial<TEntity>,
  ) => Promise<TEntity>
  remove: (collection: CollectionName, id: string) => Promise<void>
}

export interface IStorage {
  uploadFile: (path: string, file: File) => Promise<string>
  getFileUrl: (path: string) => Promise<string>
  removeFile: (path: string) => Promise<void>
}

export interface ITelemetry {
  track: (eventName: TelemetryEvent, payload?: Record<string, unknown>) => void
}
