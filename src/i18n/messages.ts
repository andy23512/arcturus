import type { ErrorCode } from '../types'
import type { Language } from './languages'
import en from './messages/en'
import ja from './messages/ja'
import zhTW from './messages/zh-TW'

/** Every text of the page, in one language. */
export interface Messages {
  pageTitle: string
  pageDescription: string
  subtitle: string
  print: string
  startOver: string
  sourceOnGitHub: string
  language: string
  form: {
    birthday: string
    charaStart: string
    charaFull: string
    optional: string
    submit: string
  }
  stats: {
    weeksLived: string
    lifeElapsed: string
    weeksWithChara: string
    shareWithChara: string
    weeksFullySwitched: string
    shareFullySwitched: string
    shareOfUseFullySwitched: string
  }
  legend: {
    preChara: string
    charaPartial: string
    charaFull: string
    future: string
  }
  errors: Record<ErrorCode, string>
}

export const MESSAGES: Record<Language, Messages> = {
  en,
  'zh-TW': zhTW,
  ja,
}
