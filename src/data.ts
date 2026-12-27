import { activities } from './portfolio/activities'
import { barYears, calendar, endYear } from './portfolio/calendar.mjs'
import { categories, type Project } from './portfolio/model'
import particleFlow from './portfolio/projects/particleFlow'
import hyperToolkit from './portfolio/projects/hyperToolkit'
import citic from './portfolio/projects/citic'

const projects: Project[] = [particleFlow, hyperToolkit, citic]

function validateContent() {
  const ids = new Set<string>()
  const codes = Object.values(categories).map((category) => category.code)
  if (new Set(codes).size !== codes.length)
    throw new Error('Duplicate category code')

  for (const activity of activities) {
    const { id, start, end, timelineParent } = activity
    const { from, until } = barYears(activity)
    if (ids.has(id)) throw new Error('Duplicate activity: ' + id)
    ids.add(id)
    if (
      start < calendar.first ||
      start > endYear(end) ||
      from >= until ||
      endYear(end) > calendar.last
    ) {
      throw new Error('Invalid timeline dates: ' + id)
    }
    if (timelineParent) {
      const parent = activities.find((item) => item.id === timelineParent)
      if (!parent || parent.timelineParent)
        throw new Error('Invalid timeline parent: ' + id)
    }
  }

  const references = new Set<string>()
  for (const { activityId, blocks } of projects) {
    if (!ids.has(activityId) || references.has(activityId)) {
      throw new Error(
        'Missing or duplicate activity for project: ' + activityId
      )
    }
    if (!blocks.some((block) => block.kind === 'heading')) {
      throw new Error('Project needs a heading: ' + activityId)
    }
    references.add(activityId)
  }
  for (const activity of activities) {
    if (
      activity.categories.includes('projects') !== references.has(activity.id)
    ) {
      throw new Error('Inconsistent project category: ' + activity.id)
    }
  }
}

validateContent()

export const events = activities.map((activity) => {
  const project = projects.find((item) => item.activityId === activity.id)
  const heading = project?.blocks.find((block) => block.kind === 'heading')
  return {
    ...activity,
    project,
    projectLabel: heading?.text,
  }
})

export const featured = events.flatMap((activity) =>
  activity.project ? [{ activity, project: activity.project }] : []
)
