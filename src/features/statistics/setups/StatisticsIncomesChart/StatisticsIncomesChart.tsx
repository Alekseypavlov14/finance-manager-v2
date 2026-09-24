import { useStatisticsIncomesData } from '../../diagrams/incomes'
import { useReferenceCurrency } from '@/features/settings'
import { StatisticsBlockLabel } from '../../components/StatisticsBlockLabel'
import { StatisticsBlock } from '../../components/StatisticsBlock'
import { formatAsMoney } from '@/shared/utils/formatters'
import { BarChartSetup } from '@/features/charts'
import { greenColor } from '@/app/theme'

export function StatisticsIncomesChart() {
  const statisticsIncomesData = useStatisticsIncomesData()
  const referenceCurrency = useReferenceCurrency()
    
  function valueFormatter(value: number) {
    return `${formatAsMoney(value)} ${referenceCurrency.code}`
  }
  
  return (
    <StatisticsBlock>
      <StatisticsBlockLabel>Incomes</StatisticsBlockLabel>

      <BarChartSetup 
        data={statisticsIncomesData} 
        displayValueKey='Incomes' 
        valueFormatter={valueFormatter}
        color={greenColor} 
      />
    </StatisticsBlock>
  )
}
