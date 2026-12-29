import { useStatisticsBalanceData } from '../../diagrams/balance'
import { useReferenceCurrency } from '@/features/settings'
import { StatisticsBlockLabel } from '../../components/StatisticsBlockLabel'
import { StatisticsBlock } from '../../components/StatisticsBlock'
import { LineChartSetup } from '@/features/charts'
import { formatAsMoney } from '@/shared/utils/formatters'
import { primaryColor } from '@/app/theme'

export function StatisticsBalanceChart() {
  const statisticsBalanceData = useStatisticsBalanceData()
  const referenceCurrency = useReferenceCurrency()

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
        displayHorizontalLines
        optimalDataDomain
      />
    </StatisticsBlock>
  )
}
