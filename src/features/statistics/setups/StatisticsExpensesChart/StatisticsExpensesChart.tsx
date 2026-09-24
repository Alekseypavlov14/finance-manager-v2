import { useStatisticsExpensesData } from '../../diagrams/expenses'
import { useReferenceCurrency } from '@/features/settings'
import { StatisticsBlockLabel } from '../../components/StatisticsBlockLabel'
import { StatisticsBlock } from '../../components/StatisticsBlock'
import { BarChartSetup } from '@/features/charts'
import { formatAsMoney } from '@/shared/utils/formatters'
import { redColor } from '@/app/theme'

export function StatisticsExpensesChart() {
  const statisticsExpensesData = useStatisticsExpensesData()
  const referenceCurrency = useReferenceCurrency()
  
  function valueFormatter(value: number) {
    return `${formatAsMoney(value)} ${referenceCurrency.code}`
  }

  return (
    <StatisticsBlock>
      <StatisticsBlockLabel>Expenses</StatisticsBlockLabel>

      <BarChartSetup 
        data={statisticsExpensesData} 
        displayValueKey='Expenses' 
        valueFormatter={valueFormatter}
        color={redColor} 
      />
    </StatisticsBlock>
  )
}
