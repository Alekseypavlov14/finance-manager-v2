import { statisticsShowBalanceTrendLineSelector, useReferenceCurrency, useSettingsStore } from '@/features/settings'
import { useStatisticsBalanceData } from '../../diagrams/balance'
import { StatisticsBlockLabel } from '../../components/StatisticsBlockLabel'
import { StatisticsBlock } from '../../components/StatisticsBlock'
import { LineChartSetup } from '@/features/charts'
import { formatAsMoney } from '@/shared/utils/formatters'
import { primaryColor } from '@/app/theme'

export function StatisticsBalanceChart() {
  const statisticsBalanceData = useStatisticsBalanceData()
  const referenceCurrency = useReferenceCurrency()

  const statisticsShowBalanceTrendLine = useSettingsStore(statisticsShowBalanceTrendLineSelector)

  function valueFormatter(value: number) {
    return `${formatAsMoney(value)} ${referenceCurrency.code}`
  }

  return (
    <StatisticsBlock>
      <StatisticsBlockLabel>Balance</StatisticsBlockLabel>
      
      <LineChartSetup 
        data={statisticsBalanceData}
        displayValueKey='Balance'
        
        valueFormatter={valueFormatter}
        color={primaryColor}

        displayTrendLine={statisticsShowBalanceTrendLine}
        displayHorizontalLines
        optimalDataDomain
      />
    </StatisticsBlock>
  )
}
