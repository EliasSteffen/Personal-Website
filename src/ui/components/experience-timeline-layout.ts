import { compareAsc, parseISO } from 'date-fns'
import type { Experience } from '@/types'

export interface TimelineItemLayout {
  item: Experience
  lane: number
}

export interface ExperienceTimelineLayout {
  lanes: TimelineItemLayout[][]
  stackedItems: Experience[]
  hasOverlap: boolean
}

function getEndDate(item: Experience): Date {
  return parseISO(item.endDate ?? item.startDate)
}

function getStartDate(item: Experience): Date {
  return parseISO(item.startDate)
}

export function buildExperienceTimelineLayout(
  items: Experience[],
): ExperienceTimelineLayout {
  const sorted = [...items].sort((left, right) =>
    compareAsc(getStartDate(left), getStartDate(right)),
  )
  const laneAvailability: Date[] = []
  const lanes: TimelineItemLayout[][] = []
  let hasOverlap = false

  for (const item of sorted) {
    const start = getStartDate(item)
    const end = getEndDate(item)
    let selectedLane = -1

    for (let laneIndex = 0; laneIndex < laneAvailability.length; laneIndex += 1) {
      const laneEnd = laneAvailability[laneIndex]
      if (laneEnd && start > laneEnd) {
        selectedLane = laneIndex
        break
      }
    }

    if (selectedLane === -1) {
      selectedLane = laneAvailability.length
      laneAvailability.push(end)
      lanes.push([])
    } else {
      const selectedLaneEnd = laneAvailability[selectedLane]
      if (selectedLaneEnd && start <= selectedLaneEnd) {
        hasOverlap = true
      }
      laneAvailability[selectedLane] = end
    }

    for (let laneIndex = 0; laneIndex < laneAvailability.length; laneIndex += 1) {
      const laneEnd = laneAvailability[laneIndex]
      if (laneIndex !== selectedLane && laneEnd && start <= laneEnd) {
        hasOverlap = true
      }
    }

    const selectedLaneItems = lanes[selectedLane]
    if (selectedLaneItems) {
      selectedLaneItems.push({ item, lane: selectedLane })
    }
  }

  const stackedItems = [...sorted].sort((left, right) =>
    compareAsc(getStartDate(right), getStartDate(left)),
  )

  return {
    lanes: lanes.map((laneItems) =>
      laneItems.sort((left, right) =>
        compareAsc(getStartDate(right.item), getStartDate(left.item)),
      ),
    ),
    stackedItems,
    hasOverlap,
  }
}
