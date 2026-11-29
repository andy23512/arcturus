import { createContext, useContext } from 'react'
import { DEFAULT_LANGUAGE } from './languages'
import type { Language } from './languages'
import { MESSAGES } from './messages'
import type { Messages } from './messages'

export interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  messages: Messages
}

/** Without a provider the app is English, so components can be rendered on their own. */
export const LanguageContext = createContext<LanguageContextValue>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  messages: MESSAGES[DEFAULT_LANGUAGE],
})

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext)
}
