import type { DataItem } from '../../types/data-item'
import { DEFAULT_DISTRIBUTION_HEIGHT } from '../../constants'
import type { CSSProperties } from 'react'
import { sum } from '@/shared/utils/math'
import styles from './DistributionChartSetup.module.css'
import clsx from 'clsx'

interface DistributionChartSetupProps {
  data: DataItem[]
  colors: string[]

  valueFormatter?: (value: number) => string
  height?: number

  round?: boolean
}

export function DistributionChartSetup({
  data,
  colors,
  height = DEFAULT_DISTRIBUTION_HEIGHT,
  valueFormatter = value => value.toLocaleString(),
  round,
}: DistributionChartSetupProps) {
  const entries = data.filter(entry => entry.value > 0)
  const total = sum(entries.map(entry => entry.value))

  const entryInjection = (entry: DataItem, index: number) => ({
    flexBasis: `${(entry.value / total * 100)}%`,
    backgroundColor: colors[index % colors.length]
  }) as CSSProperties

  return (
    <div className={clsx(styles.DistributionChartSetup, round && styles.Round)}>
      <div className={styles.Bar} style={{ height }} aria-hidden="true">
        {entries.map((entry, index) => (
          <div
            key={entry.label}
            className={styles.Segment}
            style={entryInjection(entry, index)}
            title={`${entry.label}: ${valueFormatter(entry.value)}`}
          />
        ))}
      </div>
    </div>
  )
}
