import { describe, expect, it } from 'vitest'
import { projectMapper } from '@/services/firebase/mappers/portfolio.mappers'

describe('projectMapper', () => {
  const dto = {
    id: 'project-alpha',
    name: 'Portfolio',
    summary: 'Portfolio with secure admin CMS.',
    tags: ['react', 'firebase'],
    startDate: '2026-05-01T00:00:00.000Z',
    featured: true,
  }

  it('maps firebase dto to domain shape', () => {
    expect(projectMapper.toDomain(dto)).toEqual(dto)
  })

  it('maps domain entity back to dto shape', () => {
    expect(projectMapper.toDto(dto)).toEqual(dto)
  })
})
