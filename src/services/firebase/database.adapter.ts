import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  type Firestore,
  type QueryConstraint,
} from 'firebase/firestore'
import type { CollectionName, IDatabase, ListOptions } from '@/interfaces/core'

function buildListQueryConstraints(options?: ListOptions): QueryConstraint[] {
  if (!options) {
    return []
  }

  const constraints: QueryConstraint[] = []

  if (options.orderBy) {
    constraints.push(orderBy(options.orderBy, options.direction ?? 'asc'))
  }
  if (typeof options.limit === 'number') {
    constraints.push(limit(options.limit))
  }

  return constraints
}

export function createFirebaseDatabaseAdapter(firestore: Firestore): IDatabase {
  return {
    list: async <TEntity>(
      collectionName: CollectionName,
      options?: ListOptions,
    ): Promise<TEntity[]> => {
      const listRef = query(
        collection(firestore, collectionName),
        ...buildListQueryConstraints(options),
      )
      const snapshot = await getDocs(listRef)

      return snapshot.docs.map((entry) => ({
        id: entry.id,
        ...entry.data(),
      })) as TEntity[]
    },
    getDoc: async <TEntity>(
      collectionName: CollectionName,
      id: string,
    ): Promise<TEntity | null> => {
      const entryRef = doc(firestore, collectionName, id)
      const snapshot = await getDoc(entryRef)

      if (!snapshot.exists()) {
        return null
      }

      return {
        id: snapshot.id,
        ...snapshot.data(),
      } as TEntity
    },
    create: async <TEntity>(
      collectionName: CollectionName,
      entity: TEntity,
    ): Promise<TEntity> => {
      if (typeof entity === 'object' && entity !== null && 'id' in entity) {
        const entityId = String(
          (entity as Record<string, unknown>).id,
        ).trim()
        if (entityId.length > 0) {
          await setDoc(
            doc(firestore, collectionName, entityId),
            entity as Record<string, unknown>,
            { merge: false },
          )
          return entity
        }
      }

      const collectionRef = collection(firestore, collectionName)
      const creationResult = await addDoc(
        collectionRef,
        entity as Record<string, unknown>,
      )

      return {
        ...(entity as Record<string, unknown>),
        id: creationResult.id,
      } as TEntity
    },
    update: async <TEntity>(
      collectionName: CollectionName,
      id: string,
      entity: Partial<TEntity>,
    ): Promise<TEntity> => {
      const entryRef = doc(firestore, collectionName, id)
      await setDoc(entryRef, entity as Record<string, unknown>, { merge: true })

      const updatedSnapshot = await getDoc(entryRef)

      if (!updatedSnapshot.exists()) {
        throw new Error(`Failed to update document "${collectionName}/${id}"`)
      }

      return {
        id: updatedSnapshot.id,
        ...updatedSnapshot.data(),
      } as TEntity
    },
    remove: async (collectionName: CollectionName, id: string): Promise<void> => {
      await deleteDoc(doc(firestore, collectionName, id))
    },
  }
}
