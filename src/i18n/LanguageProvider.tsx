import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LanguageContext } from './LanguageContext'
import { STORAGE_KEY, detectLanguage, parseStoredLanguage } from './languages'
import type { Language } from './languages'
import { MESSAGES } from './messages'

function readStoredLanguage(): Language | null {
  try {
    return parseStoredLanguage(localStorage.getItem(STORAGE_KEY))
  } catch {
    // Storage can be blocked (private mode, strict cookie settings).
    return null
  }
}

function initialLanguage(): Language {
  return readStoredLanguage() ?? detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language])
}

function setMeta(selector: string, value: string) {
  document.querySelector(selector)?.setAttribute('content', value)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The choice still applies for this visit.
    }
  }, [])

  useEffect(() => {
    const messages = MESSAGES[language]
    document.documentElement.lang = language
    document.title = messages.pageTitle
    setMeta('meta[name="description"]', messages.pageDescription)
    setMeta('meta[property="og:title"]', messages.pageTitle)
    setMeta('meta[property="og:description"]', messages.pageDescription)
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, messages: MESSAGES[language] }),
    [language, setLanguage],
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
