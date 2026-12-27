export const languages = ['es', 'en'] as const
export type Language = (typeof languages)[number]
export type Translation = Record<Language, string>

// URL identifiers are public. Keep them stable when reordering the filters.
export const categories = {
  education: {
    code: '0',
    label: { es: 'Formación', en: 'Education' },
    color: '#00685e',
  },
  experience: {
    code: '1',
    label: { es: 'Experiencia', en: 'Experience' },
    color: '#a7502c',
  },
  projects: {
    code: '2',
    label: { es: 'Proyectos', en: 'Projects' },
    color: '#4c608e',
  },
  personal: {
    code: '3',
    label: { es: 'Vida personal', en: 'Personal' },
    color: '#816389',
  },
} as const satisfies Record<
  string,
  { code: string; label: Translation; color: string }
>

export type Category = keyof typeof categories
export interface Activity {
  id: string
  timelineParent?: string
  start: number
  end: number | 'ongoing'
  startsInSeptember?: true
  endsBeforeSeptember?: true
  categories: [Category, ...Category[]]
  organization: string
  title: Translation
  shortTitle?: Translation
  summary: Translation
}

export type ProjectBlock =
  | { kind: 'heading'; text: Translation }
  | { kind: 'paragraph'; text: Translation }
  | {
      kind: 'image'
      file: string
      width: number
      height: number
      caption: Translation
      lazy?: boolean
    }
  | { kind: 'wave' }
  | {
      kind: 'timings'
      caption: Translation
      measurements: { label: Translation; milliseconds: number }[]
    }

export interface Project {
  activityId: string
  repository?: string
  demo?: { url: string; label: Translation }
  blocks: ProjectBlock[]
}

export function period(activity: Activity, language: Language): string {
  const { start, end } = activity
  if (start === end) return String(start)
  const present = language === 'es' ? 'actualidad' : 'present'
  return start + ' – ' + (end === 'ongoing' ? present : end)
}
