import { initializeApp, cert, applicationDefault } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { readFileSync } from 'node:fs'

function parseOwnerUids(rawValue) {
  return rawValue
    .split(',')
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
}

function loadServiceAccount() {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
  if (!serviceAccountPath) {
    return null
  }

  const fileContent = readFileSync(serviceAccountPath, 'utf8')
  return JSON.parse(fileContent)
}

function buildCredential() {
  const serviceAccount = loadServiceAccount()
  if (serviceAccount) {
    return cert(serviceAccount)
  }

  return applicationDefault()
}

function buildOwnerUidMap(ownerUids) {
  return ownerUids.reduce((accumulator, uid) => {
    accumulator[uid] = true
    return accumulator
  }, {})
}

async function main() {
  const projectId =
    process.env.FIREBASE_PROJECT_ID ?? process.env.VITE_FIREBASE_PROJECT_ID
  const rawOwnerUids = process.env.FIREBASE_OWNER_UIDS

  if (!projectId) {
    throw new Error(
      'Missing FIREBASE_PROJECT_ID (or VITE_FIREBASE_PROJECT_ID) for access bootstrap.',
    )
  }
  if (!rawOwnerUids) {
    throw new Error('Missing FIREBASE_OWNER_UIDS for access bootstrap.')
  }

  const ownerUids = parseOwnerUids(rawOwnerUids)
  if (ownerUids.length === 0) {
    throw new Error('FIREBASE_OWNER_UIDS did not include any valid UID values.')
  }

  initializeApp({
    credential: buildCredential(),
    projectId,
  })

  const firestore = getFirestore()
  const ownerUidMap = buildOwnerUidMap(ownerUids)

  await firestore.collection('config').doc('access').set(
    {
      ownerUids: ownerUidMap,
      updatedAt: new Date(),
    },
    { merge: true },
  )

  console.info('Seeded config/access owner allowlist.', {
    projectId,
    ownerUidCount: ownerUids.length,
  })
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
