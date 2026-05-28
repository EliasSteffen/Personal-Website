import type { MapperContract } from '@/application/contracts/mapper-contracts'
import {
  certificateSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillCategorySchema,
  type Certificate,
  type Experience,
  type Profile,
  type Project,
  type SkillCategory,
} from '@/types'

export type FirebaseProfileDto = Record<string, unknown>
export type FirebaseProjectDto = Record<string, unknown>
export type FirebaseExperienceDto = Record<string, unknown>
export type FirebaseCertificateDto = Record<string, unknown>
export type FirebaseSkillCategoryDto = Record<string, unknown>

export const profileMapper: MapperContract<Profile, FirebaseProfileDto> = {
  toDomain: (dto) => profileSchema.parse(dto),
  toDto: (domain) => profileSchema.parse(domain),
}

export const projectMapper: MapperContract<Project, FirebaseProjectDto> = {
  toDomain: (dto) => projectSchema.parse(dto),
  toDto: (domain) => projectSchema.parse(domain),
}

export const experienceMapper: MapperContract<
  Experience,
  FirebaseExperienceDto
> = {
  toDomain: (dto) => experienceSchema.parse(dto),
  toDto: (domain) => experienceSchema.parse(domain),
}

export const certificateMapper: MapperContract<
  Certificate,
  FirebaseCertificateDto
> = {
  toDomain: (dto) => certificateSchema.parse(dto),
  toDto: (domain) => certificateSchema.parse(domain),
}

export const skillCategoryMapper: MapperContract<
  SkillCategory,
  FirebaseSkillCategoryDto
> = {
  toDomain: (dto) => skillCategorySchema.parse(dto),
  toDto: (domain) => skillCategorySchema.parse(domain),
}
