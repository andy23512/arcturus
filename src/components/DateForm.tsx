import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { validateInput } from '../lib/weeks'
import type { DateFormValues, LifeWeeksInput, ValidationErrors } from '../types'
import './DateForm.css'

interface DateFormProps {
  onSubmit: (input: LifeWeeksInput) => void
}

const EMPTY_VALUES: DateFormValues = { birthday: '', charaStart: '', charaFull: '' }

export function DateForm({ onSubmit }: DateFormProps) {
  const { messages } = useLanguage()
  const [values, setValues] = useState<DateFormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<ValidationErrors>({})

  function handleChange(field: keyof DateFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const { errors: nextErrors, input } = validateInput(values)
    setErrors(nextErrors)
    if (input) {
      onSubmit(input)
    }
  }

  return (
    <form className="date-form" onSubmit={handleSubmit} noValidate>
      <div className="date-form-field">
        <label htmlFor="birthday">{messages.form.birthday}</label>
        <input
          id="birthday"
          type="date"
          value={values.birthday}
          onChange={(e) => handleChange('birthday', e.target.value)}
        />
        {errors.birthday && <p className="date-form-error">{messages.errors[errors.birthday]}</p>}
      </div>

      <div className="date-form-field">
        <label htmlFor="charaStart">{messages.form.charaStart}</label>
        <input
          id="charaStart"
          type="date"
          value={values.charaStart}
          onChange={(e) => handleChange('charaStart', e.target.value)}
        />
        {errors.charaStart && <p className="date-form-error">{messages.errors[errors.charaStart]}</p>}
      </div>

      <div className="date-form-field">
        <label htmlFor="charaFull">
          {messages.form.charaFull} <span className="optional-tag">{messages.form.optional}</span>
        </label>
        <input
          id="charaFull"
          type="date"
          value={values.charaFull}
          onChange={(e) => handleChange('charaFull', e.target.value)}
        />
        {errors.charaFull && <p className="date-form-error">{messages.errors[errors.charaFull]}</p>}
      </div>

      <button type="submit" className="date-form-submit">
        {messages.form.submit}
      </button>
    </form>
  )
}
