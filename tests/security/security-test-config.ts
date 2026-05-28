export const SECURITY_TEST_PROJECT_ID =
  process.env.FIREBASE_EMULATOR_PROJECT_ID ?? 'demo-personal-website'

export const SECURITY_TEST_IDENTITIES = {
  OWNER_UID: process.env.FIREBASE_TEST_OWNER_UID ?? 'owner-test-uid',
  VIEWER_UID: process.env.FIREBASE_TEST_VIEWER_UID ?? 'viewer-test-uid',
} as const

export const SECURITY_TEST_DOCS = {
  ACCESS_CONFIG_PATH: 'config/access',
  PROJECT_PATH: 'projects/project-alpha',
  STORAGE_OBJECT_PATH: 'portfolio/projects/project-alpha/preview.png',
} as const
