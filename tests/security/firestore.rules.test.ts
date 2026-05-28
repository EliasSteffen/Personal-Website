import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { afterAll, beforeAll, describe, it } from 'vitest'
import {
  SECURITY_TEST_DOCS,
  SECURITY_TEST_IDENTITIES,
  SECURITY_TEST_PROJECT_ID,
} from './security-test-config'

let testEnvironment: RulesTestEnvironment | null = null

function createProjectPayload() {
  return {
    id: 'project-alpha',
    name: 'Phase 3 Project',
    summary: 'Security rules validation sample.',
    tags: ['react'],
    startDate: new Date(),
    featured: true,
  }
}

beforeAll(async () => {
  const firestoreRules = readFileSync(
    resolve(process.cwd(), 'firestore.rules'),
    'utf8',
  )

  testEnvironment = await initializeTestEnvironment({
    projectId: SECURITY_TEST_PROJECT_ID,
    firestore: { rules: firestoreRules, host: '127.0.0.1', port: 8080 },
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

describe('firestore security rules', () => {
  it('denies writes from unauthenticated users', async () => {
    const anonymousDb = testEnvironment!.unauthenticatedContext().firestore()
    const projectRef = doc(anonymousDb, SECURITY_TEST_DOCS.PROJECT_PATH)

    await assertFails(setDoc(projectRef, createProjectPayload()))
  })

  it('allows owner writes', async () => {
    const ownerDb = testEnvironment!
      .authenticatedContext(SECURITY_TEST_IDENTITIES.OWNER_UID)
      .firestore()
    const projectRef = doc(ownerDb, SECURITY_TEST_DOCS.PROJECT_PATH)

    await assertSucceeds(setDoc(projectRef, createProjectPayload()))
  })

  it('allows public reads for portfolio collections', async () => {
    const ownerDb = testEnvironment!
      .authenticatedContext(SECURITY_TEST_IDENTITIES.OWNER_UID)
      .firestore()
    const ownerProjectRef = doc(ownerDb, SECURITY_TEST_DOCS.PROJECT_PATH)
    await assertSucceeds(setDoc(ownerProjectRef, createProjectPayload()))

    const viewerDb = testEnvironment!
      .authenticatedContext(SECURITY_TEST_IDENTITIES.VIEWER_UID)
      .firestore()
    const viewerProjectRef = doc(viewerDb, SECURITY_TEST_DOCS.PROJECT_PATH)
    await assertSucceeds(getDoc(viewerProjectRef))
  })
})
