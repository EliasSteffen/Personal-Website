import { describe, expect, it } from 'vitest'
import type { Experience } from '@/types'
import { buildExperienceTimelineLayout } from '@/ui/components/experience-timeline-layout'

const makeExperience = (overrides: Partial<Experience>): Experience => ({
  id: 'exp-default',
  organization: 'Example Org',
  role: 'Engineer',
  startDate: '2024-01-01T00:00:00.000Z',
  highlights: ['Built features'],
  ...overrides,
})

describe('buildExperienceTimelineLayout edge cases', () => {
  it('uses one lane when entries are strictly sequential', () => {
    const layout = buildExperienceTimelineLayout([
      makeExperience({
        id: 'a',
        startDate: '2024-01-01T00:00:00.000Z',
        endDate: '2024-03-01T00:00:00.000Z',
      }),
      makeExperience({
        id: 'b',
        startDate: '2024-03-02T00:00:00.000Z',
        endDate: '2024-04-01T00:00:00.000Z',
      }),
    ])

    expect(layout.hasOverlap).toBe(false)
    expect(layout.lanes).toHaveLength(1)
    expect(layout.lanes[0]?.map((item) => item.item.id)).toEqual(['b', 'a'])
  })

  it('creates multiple lanes when ranges overlap', () => {
    const layout = buildExperienceTimelineLayout([
      makeExperience({
        id: 'a',
        startDate: '2024-01-01T00:00:00.000Z',
        endDate: '2024-06-01T00:00:00.000Z',
      }),
      makeExperience({
        id: 'b',
        startDate: '2024-03-01T00:00:00.000Z',
        endDate: '2024-04-01T00:00:00.000Z',
      }),
    ])

    expect(layout.hasOverlap).toBe(true)
    expect(layout.lanes.length).toBeGreaterThan(1)
  })

  it('treats same-day handoff as overlap for stable chronology', () => {
    const layout = buildExperienceTimelineLayout([
      makeExperience({
        id: 'a',
        startDate: '2024-01-01T00:00:00.000Z',
        endDate: '2024-03-01T00:00:00.000Z',
      }),
      makeExperience({
        id: 'b',
        startDate: '2024-03-01T00:00:00.000Z',
        endDate: '2024-05-01T00:00:00.000Z',
      }),
    ])

    expect(layout.hasOverlap).toBe(true)
    expect(layout.lanes.length).toBe(2)
  })

  it('sorts mobile stack newest first', () => {
    const layout = buildExperienceTimelineLayout([
      makeExperience({
        id: 'a',
        startDate: '2022-01-01T00:00:00.000Z',
      }),
      makeExperience({
        id: 'b',
        startDate: '2025-01-01T00:00:00.000Z',
      }),
      makeExperience({
        id: 'c',
        startDate: '2024-01-01T00:00:00.000Z',
      }),
    ])

    expect(layout.stackedItems.map((item) => item.id)).toEqual(['b', 'c', 'a'])
  })
})
