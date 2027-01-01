import { formatAsMoney, formatAsPercent } from '@/shared/utils/formatters'
import { useStatisticsCurrenciesData } from '../../diagrams/currencies'
import { DistributionChartSetup, type DataItem } from '@/features/charts'
import { useReferenceCurrency } from '@/features/settings'
import { StatisticsBlock } from '../../components/StatisticsBlock'
import { ColorIndicator } from '@/shared/components/ColorIndicator'
import { colorSequence } from '../../constants'
import { Palette } from '@/shared/components/Palette'
import styles from './StatisticsCurrenciesChart.module.css'

export function StatisticsCurrenciesChart() {
  const { groups, total } = useStatisticsCurrenciesData()
  const referenceCurrency = useReferenceCurrency()

  const data = groups.map<DataItem>(group => ({
    label: group.nominal.currency.code,
    value: group.real.value,
  }))

  return (
    <StatisticsBlock className={styles.CurrenciesChart}>
      <Palette className={styles.Total}>
        <div className={styles.TotalLabel}>Total balance</div> 

        <div className={styles.TotalValue}>
          <strong>{formatAsMoney(total)} {referenceCurrency.code}</strong>
        </div>
      </Palette>

      <DistributionChartSetup 
        data={data}
        colors={colorSequence}
        round
      />
      
      <div className={styles.CurrenciesBlocks}>
        {groups.map((data, index) => (
          <div key={index}>
            <Palette className={styles.CurrenciesBlock}>
              <div className={styles.CurrenciesBlockHeader}>
                <div className={styles.CurrenciesBlockLabel}>
                  <ColorIndicator color={colorSequence[index]} />
                  <span>{data.nominal.currency.code}</span>
                </div>

                <div className={styles.CurrenciesBlockPercent}>
                  {formatAsPercent(data.percent)}%
                </div>
              </div>

              <div className={styles.CurrenciesBlockBody}>
                <div className={styles.CurrenciesBlockValue}>
                  {formatAsMoney(data.nominal.value)}&nbsp;{data.nominal.currency.code} 
                </div>

                <div className={styles.CurrenciesBlockReference}>
                  {formatAsMoney(data.real.value)}&nbsp;{data.real.currency.code} 
                </div>
              </div>
            </Palette>
          </div>
        ))}
      </div>
    </StatisticsBlock>
  )
}
