import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import { doc, setDoc } from 'firebase/firestore'
import { getDownloadURL, ref, uploadString } from 'firebase/storage'
import { afterAll, beforeAll, describe, it } from 'vitest'
import {
  SECURITY_TEST_DOCS,
  SECURITY_TEST_IDENTITIES,
  SECURITY_TEST_PROJECT_ID,
} from './security-test-config'

let testEnvironment: RulesTestEnvironment | null = null

beforeAll(async () => {
  const firestoreRules = readFileSync(
    resolve(process.cwd(), 'firestore.rules'),
    'utf8',
  )
  const storageRules = readFileSync(resolve(process.cwd(), 'storage.rules'), 'utf8')

  testEnvironment = await initializeTestEnvironment({
    projectId: SECURITY_TEST_PROJECT_ID,
    firestore: { rules: firestoreRules, host: '127.0.0.1', port: 8080 },
    storage: { rules: storageRules, host: '127.0.0.1', port: 9199 },
  })

  await testEnvironment.withSecurityRulesDisabled(async (context) => {
    const adminDb = context.firestore()
    await setDoc(
      doc(adminDb, SECURITY_TEST_DOCS.ACCESS_CONFIG_PATH),
      { ownerUids: { [SECURITY_TEST_IDENTITIES.OWNER_UID]: true } },
      { merge: true },
    )
  })
})

afterAll(async () => {
  if (testEnvironment) {
    await testEnvironment.cleanup()
  }
})

describe('storage security rules', () => {
  it('denies writes from non-owner identities', async () => {
    const viewerStorage = testEnvironment!
      .authenticatedContext(SECURITY_TEST_IDENTITIES.VIEWER_UID)
      .storage()

    const objectRef = ref(viewerStorage, SECURITY_TEST_DOCS.STORAGE_OBJECT_PATH)
    await assertFails(uploadString(objectRef, 'fake-bytes', 'raw'))
  })

  it('allows owner writes and public reads for portfolio objects', async () => {
    const ownerStorage = testEnvironment!
      .authenticatedContext(SECURITY_TEST_IDENTITIES.OWNER_UID)
      .storage()
    const ownerRef = ref(ownerStorage, SECURITY_TEST_DOCS.STORAGE_OBJECT_PATH)
    await assertSucceeds(uploadString(ownerRef, 'fake-bytes', 'raw'))

    const anonymousStorage = testEnvironment!.unauthenticatedContext().storage()
    const anonymousRef = ref(anonymousStorage, SECURITY_TEST_DOCS.STORAGE_OBJECT_PATH)
    await assertSucceeds(getDownloadURL(anonymousRef))
  })
})
