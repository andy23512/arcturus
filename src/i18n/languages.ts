export type Language = 'en' | 'zh-TW' | 'ja'

export const DEFAULT_LANGUAGE: Language = 'en'

/** `name` is shown in the language's own script, so it can be found from any language. */
export const LANGUAGES: { id: Language; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'zh-TW', name: '繁體中文' },
  { id: 'ja', name: '日本語' },
]

// localStorage is shared by every project on andy23512.github.io, so the key is prefixed.
export const STORAGE_KEY = 'arcturus-language'

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((language) => language.id === value)
}

/** The saved language, or `null` when nothing usable is saved. */
export function parseStoredLanguage(stored: string | null): Language | null {
  return isLanguage(stored) ? stored : null
}

/** Maps a browser language such as "ja-JP" or "zh-Hant-TW" to a supported language. */
export function detectLanguage(browserLanguages: readonly string[]): Language {
  for (const tag of browserLanguages) {
    const lower = tag.toLowerCase()
    if (lower === 'ja' || lower.startsWith('ja-')) return 'ja'
    if (lower === 'zh' || lower.startsWith('zh-')) {
      // Simplified Chinese is not offered; fall back to English for it.
      return /^zh-(cn|sg|hans)/.test(lower) ? 'en' : 'zh-TW'
    }
    if (lower === 'en' || lower.startsWith('en-')) return 'en'
  }
  return DEFAULT_LANGUAGE
}
