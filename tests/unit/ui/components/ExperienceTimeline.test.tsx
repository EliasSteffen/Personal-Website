import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Experience } from '@/types'
import { ExperienceTimeline } from '@/ui/components/ExperienceTimeline'
import { buildExperienceTimelineLayout } from '@/ui/components/experience-timeline-layout'
import { renderWithProviders } from '../../../support/renderWithProviders'

const overlapExperiences: Experience[] = [
  {
    id: 'exp-1',
    organization: 'A',
    role: 'Frontend Engineer',
    startDate: '2024-01-01T00:00:00.000Z',
    endDate: '2024-12-31T00:00:00.000Z',
    highlights: ['Feature delivery'],
  },
  {
    id: 'exp-2',
    organization: 'B',
    role: 'Research Assistant',
    startDate: '2024-06-01T00:00:00.000Z',
    endDate: '2025-01-31T00:00:00.000Z',
    highlights: ['Paper support'],
  },
]

describe('ExperienceTimeline', () => {
  it('builds parallel lanes for overlapping experiences', () => {
    const layout = buildExperienceTimelineLayout(overlapExperiences)
    expect(layout.hasOverlap).toBe(true)
    expect(layout.lanes.length).toBeGreaterThan(1)
  })

  it('renders desktop lanes and mobile stacked timeline containers', () => {
    renderWithProviders(<ExperienceTimeline items={overlapExperiences} />)

    const desktop = screen.getByTestId('timeline-desktop-lanes')
    const mobile = screen.getByTestId('timeline-mobile-stack')

    expect(desktop).toBeInTheDocument()
    expect(mobile).toBeInTheDocument()
    expect(screen.getAllByText('Frontend Engineer').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Research Assistant').length).toBeGreaterThan(0)
  })
})
