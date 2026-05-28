import { z } from 'zod'

const envSchema = z.object({
  VITE_FIREBASE_API_KEY: z.string().min(1),
  VITE_FIREBASE_AUTH_DOMAIN: z.string().min(1),
  VITE_FIREBASE_PROJECT_ID: z.string().min(1),
  VITE_FIREBASE_STORAGE_BUCKET: z.string().min(1),
  VITE_FIREBASE_MESSAGING_SENDER_ID: z.string().min(1),
  VITE_FIREBASE_APP_ID: z.string().min(1),
  VITE_OWNER_EMAIL: z.string().email(),
  VITE_TELEMETRY_ENABLED: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
})

export type AppEnv = z.output<typeof envSchema>

let envCache: AppEnv | null = null

export function parseEnv(rawEnv: Record<string, unknown>): AppEnv {
  return envSchema.parse(rawEnv)
}

export function getEnv(): AppEnv {
  envCache ??= parseEnv(import.meta.env)
  return envCache
}
