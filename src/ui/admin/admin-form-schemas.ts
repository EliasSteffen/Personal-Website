import { z } from 'zod'

export const profileFormSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  title: z.string().min(1),
  bio: z.string().min(1),
  location: z.string().min(1),
  avatarUrl: z.string().url().or(z.literal('')).optional(),
})

export const projectFormSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  summary: z.string().min(1),
  tagsInput: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  repositoryUrl: z.string().url().or(z.literal('')).optional(),
  liveUrl: z.string().url().or(z.literal('')).optional(),
  featured: z.boolean(),
})

export const experienceFormSchema = z.object({
  id: z.string().min(1),
  organization: z.string().min(1),
  role: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  highlightsInput: z.string().min(1),
})

export const certificateFormSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  issuer: z.string().min(1),
  issuedAt: z.string().min(1),
  credentialUrl: z.string().url().or(z.literal('')).optional(),
})

export const skillCategoryFormSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  order: z.number().int().nonnegative(),
  skillsInput: z.string().min(1),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>
export type ProjectFormValues = z.infer<typeof projectFormSchema>
export type ExperienceFormValues = z.infer<typeof experienceFormSchema>
export type CertificateFormValues = z.infer<typeof certificateFormSchema>
export type SkillCategoryFormValues = z.infer<typeof skillCategoryFormSchema>
