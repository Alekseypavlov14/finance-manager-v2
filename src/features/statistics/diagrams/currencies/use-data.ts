import { transactionsSelector, useTransactionsStore } from '@/entities/transactions'
import type { StatisticsCurrenciesDataItem } from './data-item'
import { useCurrenciesActions } from '@/entities/currency'
import { useReferenceCurrency } from '@/features/settings'
import { useCurrencyRates } from '@/features/currencies-rates'
import type { Nullable } from '@/shared/types/nullable'
import { Collection } from '@oleksii-pavlov/collections'
import type { Id } from '@/shared/types/entity'
import { unique } from '@/shared/utils/arrays'
import { sum } from '@/shared/utils/math'

export function useStatisticsCurrenciesData() {
  const transactions = useTransactionsStore(transactionsSelector)
  const referenceCurrency = useReferenceCurrency()

  const { getCurrencyById } = useCurrenciesActions()
  const { getCurrencyRate } = useCurrencyRates()

  const currencyIds: Id[] = unique(transactions.map(transaction => [
    transaction.received.currencyId, 
    transaction.lost.currencyId
  ]).flat())

  const currenciesGroups: StatisticsCurrenciesDataItem[] = currencyIds.map<Nullable<StatisticsCurrenciesDataItem>>(currencyId => {
    const currency = getCurrencyById(currencyId)
    if (!currency) return null

    const currencyRate = getCurrencyRate(currency.code)
    if (!currencyRate) return null

    const referenceCurrencyRate = getCurrencyRate(referenceCurrency.code)
    if (!referenceCurrencyRate) return null

    const receivedTransactions = transactions.filter(transaction => transaction.received.currencyId === currencyId)
    const lostTransactions = transactions.filter(transaction => transaction.lost.currencyId === currencyId)

    const receivedAmount = sum(receivedTransactions.map(transaction => transaction.received.amount))
    const lostAmount = sum(lostTransactions.map(transaction => transaction.lost.amount))

    const nominalBalance = receivedAmount - lostAmount
    const realBalance = nominalBalance / currencyRate * referenceCurrencyRate

    return ({
      nominal: {
        value: nominalBalance,
        currency: currency,
      },
      real: {
        value: realBalance,
        currency: referenceCurrency,
      },
      percent: 0,
    })
  }).filter(Boolean) as StatisticsCurrenciesDataItem[]

  const sortedCurrenciesGroups = new Collection(currenciesGroups).sortDescendingBy(group => group.real.value).getItems()

  const totalAmount = sum(sortedCurrenciesGroups.map(group => group.real.value))
  const completedSortedCurrenciesGroups = sortedCurrenciesGroups.map(group => ({
    ...group,
    percent: (group.real.value / totalAmount) || 0
  }))

  return ({
    groups: completedSortedCurrenciesGroups,
    total: totalAmount,
  })
}
