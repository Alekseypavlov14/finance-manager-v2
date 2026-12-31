import type { StatisticsIncomesDataItem } from './data-item'
import { transactionTypeDeposit, type TransactionMoney } from '@/entities/transactions'
import { getTransactionsGroupLabel } from '../../utils/get-transactions-group-label'
import { useStatisticApproaches } from '../../hooks/use-statistics-approaches'
import { useTransactionsGroups } from '../../hooks/use-transactions-groups'
import { useReferenceCurrency } from '@/features/settings'
import { useCurrencyRates } from '@/features/currencies-rates'

export function useStatisticsIncomesData() {
  const statisticsGroups = useTransactionsGroups()
  const { getTransactionsTotalAmount } = useStatisticApproaches()

  const referenceCurrency = useReferenceCurrency()
  const { getCurrencyRate } = useCurrencyRates()

  const referenceCurrencyRate = getCurrencyRate(referenceCurrency.code)
  if (!referenceCurrencyRate) return []

  return statisticsGroups.map<StatisticsIncomesDataItem>(group => {
    const transactions = group.transactions.filter(transaction => transaction.type === transactionTypeDeposit)

    const money: TransactionMoney[] = transactions.map(transaction => transaction.received)
    const amount = getTransactionsTotalAmount(money) * referenceCurrencyRate
    
    return ({
      label: getTransactionsGroupLabel({ start: group.start, end: group.end }),
      value: amount
    })
  })
}
