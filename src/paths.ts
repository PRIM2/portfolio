import type { Language } from './portfolio/model'

export const root = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export const home = (language: Language) =>
  root + (language === 'en' ? 'en/' : '')
export const cv = root + 'CV-2026-v2.pdf'
