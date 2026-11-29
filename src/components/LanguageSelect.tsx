import { LANGUAGES, isLanguage } from '../i18n/languages'
import { useLanguage } from '../i18n/LanguageContext'
import './LanguageSelect.css'

export function LanguageSelect() {
  const { language, setLanguage, messages } = useLanguage()
  return (
    <select
      className="language-select no-print"
      aria-label={messages.language}
      value={language}
      onChange={(e) => {
        if (isLanguage(e.target.value)) setLanguage(e.target.value)
      }}
    >
      {LANGUAGES.map(({ id, name }) => (
        <option key={id} value={id}>
          {name}
        </option>
      ))}
    </select>
  )
}
