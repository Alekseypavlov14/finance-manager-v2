import { useStatisticsCurrenciesData } from '../../diagrams/currencies'
import { StatisticsBlockContent } from '../../components/StatisticsBlockContent'
import { useReferenceCurrency } from '@/features/settings'
import { StatisticsBlockLabel } from '../../components/StatisticsBlockLabel'
import { StatisticsBlock } from '../../components/StatisticsBlock'
import { formatAsMoney } from '@/shared/utils/formatters'
import { PieChartSetup } from '@/features/charts/setups/PieChartSetup'
import { colorSequence } from '../../constants'
import type { DataItem } from '@/features/charts'
import styles from './StatisticsCurrenciesChart.module.css'
import clsx from 'clsx'

export function StatisticsCurrenciesChart() {
  const { groups, total } = useStatisticsCurrenciesData()
  const referenceCurrency = useReferenceCurrency()

  const chartData = groups.map<DataItem>(group => ({
    label: group.nominal.currency.code,
    value: group.real.value
  }))

  function valueFormatter(value: number) {
    return `${formatAsMoney(value)} ${referenceCurrency.code}`
  }

  return (
    <StatisticsBlock>
      <StatisticsBlockLabel>Currencies</StatisticsBlockLabel>

      <StatisticsBlockContent>
        <PieChartSetup 
          data={chartData}
          valueFormatter={valueFormatter}
          colors={colorSequence}
        />
      </StatisticsBlockContent>

      <StatisticsBlockContent>
        <div className={styles.Currencies}>
          {groups.map((data, index) => (
            <div className={styles.CurrenciesLine} key={index}>
              <div className={styles.CurrenciesLabel}>{data.nominal.currency.code}:</div> 

              <div className={styles.CurrenciesValue}>
                {formatAsMoney(data.nominal.value)}&nbsp;{data.nominal.currency.code} 
              </div>
              
              <div className={styles.CurrenciesValue}>
                {formatAsMoney(data.real.value)}&nbsp;{data.real.currency.code} 
              </div>
            </div>
          ))}

          {groups.length ? (
            <div className={clsx(styles.CurrenciesLine, styles.Total)}>
              <div className={styles.CurrenciesLabel}>Total:</div> 

              <div className={styles.CurrenciesValue}></div>

              <div className={styles.CurrenciesValue}>
                <strong>{formatAsMoney(total)}&nbsp;{referenceCurrency.code}</strong>
              </div>
            </div>
          ) : null}

          {groups.length ? null : (
            <div className={styles.CurrenciesFallback}>No data added</div>
          )}
        </div>
      </StatisticsBlockContent>
    </StatisticsBlock>
  )
}
