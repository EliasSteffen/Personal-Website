import { describe, expect, it } from 'vitest'
import { TELEMETRY_EVENTS } from '@/config/constants'
import {
  certificateSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillCategorySchema,
  telemetryEventSchema,
} from '@/types'

describe('domain schemas', () => {
  it('accepts valid profile payloads', () => {
    expect(() =>
      profileSchema.parse({
        id: 'profile',
        fullName: 'Elliot Steffen',
        title: 'Frontend Engineer',
        bio: 'Builds polished and testable web applications.',
        location: 'Berlin',
        updatedAt: '2026-05-28T10:00:00+00:00',
      }),
    ).not.toThrow()
  })

  it('rejects profile payloads without required fields', () => {
    expect(() =>
      profileSchema.parse({
        id: '',
      }),
    ).toThrow()
  })

  it('accepts valid project payloads', () => {
    expect(() =>
      projectSchema.parse({
        id: 'project-1',
        name: 'Personal Website',
        summary: 'Portfolio and owner-only CMS.',
        tags: ['React', 'TypeScript'],
        startDate: '2026-01-01T00:00:00+00:00',
        featured: true,
      }),
    ).not.toThrow()
  })

  it('rejects project payloads with invalid dates', () => {
    expect(() =>
      projectSchema.parse({
        id: 'project-1',
        name: 'Broken Project',
        summary: 'Invalid date sample.',
        tags: ['React'],
        startDate: 'not-a-date',
        featured: false,
      }),
    ).toThrow()
  })

  it('accepts valid experience payloads', () => {
    expect(() =>
      experienceSchema.parse({
        id: 'exp-1',
        organization: 'Example Org',
        role: 'Engineer',
        startDate: '2025-01-01T00:00:00+00:00',
        highlights: ['Shipped UI platform'],
      }),
    ).not.toThrow()
  })

  it('rejects experience payloads with empty highlights', () => {
    expect(() =>
      experienceSchema.parse({
        id: 'exp-1',
        organization: 'Example Org',
        role: 'Engineer',
        startDate: '2025-01-01T00:00:00+00:00',
        highlights: [''],
      }),
    ).toThrow()
  })

  it('accepts valid certificate payloads', () => {
    expect(() =>
      certificateSchema.parse({
        id: 'cert-1',
        name: 'Cloud Certification',
        issuer: 'Example Institute',
        issuedAt: '2024-06-01T00:00:00+00:00',
      }),
    ).not.toThrow()
  })

  it('rejects certificate payloads with invalid URL', () => {
    expect(() =>
      certificateSchema.parse({
        id: 'cert-1',
        name: 'Cloud Certification',
        issuer: 'Example Institute',
        issuedAt: '2024-06-01T00:00:00+00:00',
        credentialUrl: 'invalid-url',
      }),
    ).toThrow()
  })

  it('accepts valid skill category payloads', () => {
    expect(() =>
      skillCategorySchema.parse({
        id: 'skills-frontend',
        name: 'Frontend',
        order: 0,
        skills: ['React', 'TypeScript'],
      }),
    ).not.toThrow()
  })

  it('rejects skill category payloads without skills', () => {
    expect(() =>
      skillCategorySchema.parse({
        id: 'skills-frontend',
        name: 'Frontend',
        order: 0,
        skills: [],
      }),
    ).toThrow()
  })

  it('accepts known telemetry events', () => {
    expect(() =>
      telemetryEventSchema.parse(TELEMETRY_EVENTS.PAGE_VIEW),
    ).not.toThrow()
  })

  it('rejects unknown telemetry events', () => {
    expect(() => telemetryEventSchema.parse('unknown_event')).toThrow()
  })
})
