import { describe, expect, it, vi } from 'vitest'
import { createFirebaseDatabaseAdapter } from '@/services/firebase/database.adapter'

const queryMock = vi.hoisted(() => vi.fn())
const collectionMock = vi.hoisted(() => vi.fn())
const getDocsMock = vi.hoisted(() => vi.fn())
const limitMock = vi.hoisted(() => vi.fn())
const orderByMock = vi.hoisted(() => vi.fn())

vi.mock('firebase/firestore', async (importOriginal) => {
  const module = await importOriginal<typeof import('firebase/firestore')>()
  return {
    ...module,
    query: queryMock,
    collection: collectionMock,
    getDocs: getDocsMock,
    limit: limitMock,
    orderBy: orderByMock,
  }
})

describe('createFirebaseDatabaseAdapter.list', () => {
  it('maps firestore docs into entities and passes query options', async () => {
    const firestore = { name: 'firestore' } as never
    const collectionRef = { kind: 'collection-ref' }
    const queryRef = { kind: 'query-ref' }

    collectionMock.mockReturnValue(collectionRef)
    orderByMock.mockReturnValue({ kind: 'order-by' })
    limitMock.mockReturnValue({ kind: 'limit' })
    queryMock.mockReturnValue(queryRef)
    getDocsMock.mockResolvedValue({
      docs: [
        {
          id: 'project-1',
          data: () => ({ name: 'My Project' }),
        },
      ],
    })

    const adapter = createFirebaseDatabaseAdapter(firestore)
    const result = await adapter.list<{ id: string; name: string }>('projects', {
      orderBy: 'startDate',
      direction: 'desc',
      limit: 4,
    })

    expect(collectionMock).toHaveBeenCalledWith(firestore, 'projects')
    expect(orderByMock).toHaveBeenCalledWith('startDate', 'desc')
    expect(limitMock).toHaveBeenCalledWith(4)
    expect(queryMock).toHaveBeenCalled()
    expect(getDocsMock).toHaveBeenCalledWith(queryRef)
    expect(result).toEqual([{ id: 'project-1', name: 'My Project' }])
  })
})
