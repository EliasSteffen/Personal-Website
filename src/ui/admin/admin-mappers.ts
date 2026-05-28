import { formatISO, parseISO } from 'date-fns'
import type {
  Certificate,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from '@/types'
import type {
  CertificateFormValues,
  ExperienceFormValues,
  ProfileFormValues,
  ProjectFormValues,
  SkillCategoryFormValues,
} from './admin-form-schemas'

function splitCommaSeparated(value: string): string[] {
  return value
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0)
}

function isoFromInput(value: string): string {
  return formatISO(parseISO(value))
}

export function mapProfileFormValues(values: ProfileFormValues): Omit<Profile, 'updatedAt'> {
  return {
    id: values.id,
    fullName: values.fullName,
    title: values.title,
    bio: values.bio,
    location: values.location,
    avatarUrl: values.avatarUrl || undefined,
  }
}

export function mapProjectFormValues(
  values: ProjectFormValues,
): Project {
  return {
    id: values.id,
    name: values.name,
    summary: values.summary,
    tags: splitCommaSeparated(values.tagsInput),
    startDate: isoFromInput(values.startDate),
    endDate: values.endDate ? isoFromInput(values.endDate) : undefined,
    repositoryUrl: values.repositoryUrl || undefined,
    liveUrl: values.liveUrl || undefined,
    featured: values.featured,
  }
}

export function mapExperienceFormValues(values: ExperienceFormValues): Experience {
  return {
    id: values.id,
    organization: values.organization,
    role: values.role,
    startDate: isoFromInput(values.startDate),
    endDate: values.endDate ? isoFromInput(values.endDate) : undefined,
    highlights: splitCommaSeparated(values.highlightsInput),
  }
}

export function mapCertificateFormValues(
  values: CertificateFormValues,
): Certificate {
  return {
    id: values.id,
    name: values.name,
    issuer: values.issuer,
    issuedAt: isoFromInput(values.issuedAt),
    credentialUrl: values.credentialUrl || undefined,
  }
}

export function mapSkillCategoryFormValues(
  values: SkillCategoryFormValues,
): SkillCategory {
  return {
    id: values.id,
    name: values.name,
    order: values.order,
    skills: splitCommaSeparated(values.skillsInput),
  }
}
