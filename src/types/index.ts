import { z } from 'zod'
import { TELEMETRY_EVENTS } from '@/config/constants'

const nonEmptyIdSchema = z.string().min(1)
const isoDateSchema = z.string().datetime({ offset: true })

export const profileSchema = z.object({
  id: nonEmptyIdSchema,
  fullName: z.string().min(1),
  title: z.string().min(1),
  bio: z.string().min(1),
  location: z.string().min(1),
  avatarUrl: z.string().url().optional(),
  updatedAt: isoDateSchema,
})

export const projectSchema = z.object({
  id: nonEmptyIdSchema,
  name: z.string().min(1),
  summary: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  startDate: isoDateSchema,
  endDate: isoDateSchema.optional(),
  repositoryUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  coverImageUrl: z.string().url().optional(),
  galleryImageUrls: z.array(z.string().url()).optional(),
  featured: z.boolean(),
})

export const experienceSchema = z.object({
  id: nonEmptyIdSchema,
  organization: z.string().min(1),
  role: z.string().min(1),
  startDate: isoDateSchema,
  endDate: isoDateSchema.optional(),
  highlights: z.array(z.string().min(1)),
})

export const certificateSchema = z.object({
  id: nonEmptyIdSchema,
  name: z.string().min(1),
  issuer: z.string().min(1),
  issuedAt: isoDateSchema,
  credentialUrl: z.string().url().optional(),
  imageUrl: z.string().url().optional(),
})

export const skillCategorySchema = z.object({
  id: nonEmptyIdSchema,
  name: z.string().min(1),
  order: z.number().int().nonnegative(),
  skills: z.array(z.string().min(1)).min(1),
})

export const telemetryEventSchema = z.enum([
  TELEMETRY_EVENTS.PAGE_VIEW,
  TELEMETRY_EVENTS.LOGIN_ATTEMPT,
  TELEMETRY_EVENTS.ADMIN_VIEW,
])

export type Profile = z.infer<typeof profileSchema>
export type Project = z.infer<typeof projectSchema>
export type Experience = z.infer<typeof experienceSchema>
export type Certificate = z.infer<typeof certificateSchema>
export type SkillCategory = z.infer<typeof skillCategorySchema>
export type TelemetryEvent = z.infer<typeof telemetryEventSchema>
