import { describe, expect, it } from 'vitest'
import { parseEnv } from '@/config/env'

const validEnv = {
  VITE_FIREBASE_API_KEY: 'demo-key',
  VITE_FIREBASE_AUTH_DOMAIN: 'demo.firebaseapp.com',
  VITE_FIREBASE_PROJECT_ID: 'demo-project',
  VITE_FIREBASE_STORAGE_BUCKET: 'demo.appspot.com',
  VITE_FIREBASE_MESSAGING_SENDER_ID: '123456',
  VITE_FIREBASE_APP_ID: '1:123456:web:abc123',
  VITE_OWNER_EMAIL: 'owner@example.com',
  VITE_TELEMETRY_ENABLED: 'false',
}

describe('parseEnv', () => {
  it('returns typed env values when input is valid', () => {
    const env = parseEnv(validEnv)

    expect(env.VITE_FIREBASE_PROJECT_ID).toBe(validEnv.VITE_FIREBASE_PROJECT_ID)
    expect(env.VITE_TELEMETRY_ENABLED).toBe(false)
  })

  it('fails fast when a required value is missing', () => {
    const { VITE_FIREBASE_API_KEY: _unused, ...envWithoutApiKey } = validEnv

    expect(() => parseEnv(envWithoutApiKey)).toThrow()
  })
})
