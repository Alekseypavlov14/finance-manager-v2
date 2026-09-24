import type { StatisticsBalanceDataItem } from './data-item'
import { transactionsSelector, useTransactionsStore } from '@/entities/transactions'
import { intervalStartSelector, useStatisticsStore } from '../../statistics.store'
import { getTransactionsGroupLabel } from '../../utils/get-transactions-group-label'
import { useStatisticApproaches } from '../../hooks/use-statistics-approaches'
import { useTransactionsGroups } from '../../hooks/use-transactions-groups'
import { useReferenceCurrency } from '@/features/settings'
import { useCurrencyRates } from '@/features/currencies-rates'
import { sum } from '@/shared/utils/math'

export function useStatisticsBalanceData(): StatisticsBalanceDataItem[] {
  const transactions = useTransactionsStore(transactionsSelector)
  const statisticsStart = useStatisticsStore(intervalStartSelector)

  const statisticsGroups = useTransactionsGroups()
  const { getTransactionsTotalAmount } = useStatisticApproaches()

  const referenceCurrency = useReferenceCurrency()
  const { getCurrencyRate } = useCurrencyRates()

  const referenceCurrencyRate = getCurrencyRate(referenceCurrency.code)
  if (!referenceCurrencyRate) return []

  // get data about transactions before the analyzing interval
  const transactionsBeforeGroup = transactions.filter(transaction => transaction.date < statisticsStart)
  const totalReceivedAmount = getTransactionsTotalAmount(transactionsBeforeGroup.map(transaction => transaction.received))
  const totalLostAmount = getTransactionsTotalAmount(transactionsBeforeGroup.map(transaction => transaction.lost))
  const transactionsBeforeGroupAmount = totalReceivedAmount - totalLostAmount

  const referenceTransactionsBeforeGroupAmount = transactionsBeforeGroupAmount * referenceCurrencyRate

  const groupAmounts = statisticsGroups.map(group => {
    const groupReceivedAmount = getTransactionsTotalAmount(group.transactions.map(transaction => transaction.received))
    const groupLostAmount = getTransactionsTotalAmount(group.transactions.map(transaction => transaction.lost))
    return (groupReceivedAmount - groupLostAmount) * referenceCurrencyRate
  })

  return statisticsGroups.map<StatisticsBalanceDataItem>((group, index) => {
    const amount = referenceTransactionsBeforeGroupAmount + sum(groupAmounts.slice(0, index + 1))

    return ({
      label: getTransactionsGroupLabel({ start: group.start, end: group.end }),
      value: amount
    })
  })
}
