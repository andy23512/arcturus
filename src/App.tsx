import { useState } from 'react'
import { DateForm } from './components/DateForm'
import { WeeksGrid } from './components/WeeksGrid'
import { StatsPanel } from './components/StatsPanel'
import { LanguageSelect } from './components/LanguageSelect'
import { useLanguage } from './i18n/LanguageContext'
import { buildWeekStates, computeStats, startOfToday } from './lib/weeks'
import type { LifeWeeksInput } from './types'
import './App.css'

function SourceFooter() {
  const { messages } = useLanguage()
  return (
    <footer className="app-footer no-print">
      <a
        href="https://github.com/andy23512/arcturus"
        target="_blank"
        rel="noopener"
      >
        {messages.sourceOnGitHub}
      </a>
    </footer>
  )
}

function App() {
  const { messages } = useLanguage()
  const [input, setInput] = useState<LifeWeeksInput | null>(null)

  if (!input) {
    return (
      <div className="app-root">
        <header className="app-header">
          <h1>Arcturus</h1>
          <p className="app-subtitle">{messages.subtitle}</p>
          <div className="app-actions no-print">
            <LanguageSelect />
          </div>
        </header>
        <DateForm onSubmit={setInput} />
        <SourceFooter />
      </div>
    )
  }

  const today = startOfToday()
  const weekStates = buildWeekStates(input, today)
  const stats = computeStats(input, today)

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Arcturus</h1>
        <div className="app-actions no-print">
          <LanguageSelect />
          <button type="button" onClick={() => window.print()}>
            {messages.print}
          </button>
          <button type="button" onClick={() => setInput(null)}>
            {messages.startOver}
          </button>
        </div>
      </header>

      <StatsPanel stats={stats} hasFullSwitch={Boolean(input.charaFull)} />
      <WeeksGrid weekStates={weekStates} />
      <SourceFooter />
    </div>
  )
}

export default App
