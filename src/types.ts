export interface LifeWeeksInput {
  birthday: Date
  charaStart: Date
  charaFull?: Date
}

export type WeekState = 'future' | 'pre-chara' | 'chara-partial' | 'chara-full'

export interface Stats {
  weeksLived: number
  totalWeeks: number
  percentLifeElapsed: number
  weeksWithChara: number
  percentOfLifeWithChara: number
  weeksFullySwitched: number | null
  percentOfLifeFullySwitched: number | null
  percentOfCharaUseFullySwitched: number | null
}

export interface DateFormValues {
  birthday: string
  charaStart: string
  charaFull: string
}

/** Why a date was refused; the page shows the text for it in the current language. */
export type ErrorCode =
  | 'birthdayRequired'
  | 'birthdayFuture'
  | 'startRequired'
  | 'dateFuture'
  | 'startBeforeBirthday'
  | 'fullInvalid'
  | 'fullBeforeStart'

export interface ValidationErrors {
  birthday?: ErrorCode
  charaStart?: ErrorCode
  charaFull?: ErrorCode
}
