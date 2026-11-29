import { useLanguage } from '../i18n/LanguageContext'
import type { Stats } from '../types'
import './StatsPanel.css'

interface StatsPanelProps {
  stats: Stats
  hasFullSwitch: boolean
}

export function StatsPanel({ stats, hasFullSwitch }: StatsPanelProps) {
  const { language, messages } = useLanguage()
  const count = (n: number) => n.toLocaleString(language)
  const percent = (n: number) => `${n.toFixed(1)}%`
  return (
    <dl className="stats-panel">
      <StatItem label={messages.stats.weeksLived} value={count(stats.weeksLived)} />
      <StatItem label={messages.stats.lifeElapsed} value={percent(stats.percentLifeElapsed)} />
      <StatItem label={messages.stats.weeksWithChara} value={count(stats.weeksWithChara)} />
      <StatItem label={messages.stats.shareWithChara} value={percent(stats.percentOfLifeWithChara)} />
      {hasFullSwitch && stats.weeksFullySwitched !== null && (
        <>
          <StatItem label={messages.stats.weeksFullySwitched} value={count(stats.weeksFullySwitched)} />
          <StatItem label={messages.stats.shareFullySwitched} value={percent(stats.percentOfLifeFullySwitched!)} />
          <StatItem
            label={messages.stats.shareOfUseFullySwitched}
            value={percent(stats.percentOfCharaUseFullySwitched!)}
          />
        </>
      )}
    </dl>
  )
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat-item">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}
