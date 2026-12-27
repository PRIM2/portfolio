import type { Language } from './portfolio/model'

export const root = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export const languagePrefix = (language: Language) => language === 'es' ? 'es/' : ''
export const home = (language: Language) => root + languagePrefix(language)
export const cv = root + 'CV-2026-v2.pdf'
