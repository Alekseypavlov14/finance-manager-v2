import { defaultCategory, useCategoriesActions } from '@/entities/categories'
import { transactionTypeDeposit, transactionTypeWithdraw, type TransactionEntity, type TransactionMoney, type TransactionType } from '@/entities/transactions'
import { useStatisticApproaches } from '../../hooks/use-statistics-approaches'
import { transactionsSelector, useStatisticsStore } from '../../statistics.store'
import type { StatisticsCategoriesDataItem } from './data-item'
import { useReferenceCurrency } from '@/features/settings'
import { useCurrencyRates } from '@/features/currencies-rates'
import { Collection } from '@oleksii-pavlov/collections'
import { unique } from '@/shared/utils/arrays'

export function useStatisticsCategoriesData() {
  const { getCurrencyRate } = useCurrencyRates()

  const transactions = useStatisticsStore(transactionsSelector)

  const referenceCurrency = useReferenceCurrency()
  const referenceCurrencyRate = getCurrencyRate(referenceCurrency.code)

  const { getCategoryById } = useCategoriesActions()
  const { getTransactionsTotalAmount } = useStatisticApproaches()

  function getCategoriesShares(type: TransactionType, getMoney: (transaction: TransactionEntity) => TransactionMoney): StatisticsCategoriesDataItem[] {
    const entries = transactions
      .filter(transaction => transaction.type === type)
      .map(transaction => {
        const category = transaction.categoryId != null 
          ? getCategoryById(transaction.categoryId) 
          : null

        return {
          category: category ?? defaultCategory,
          money: getMoney(transaction),
        }
      })

    const total = getTransactionsTotalAmount(entries.map(entry => entry.money)) * referenceCurrencyRate

    const items: StatisticsCategoriesDataItem[] = unique(entries.map(entry => entry.category.id)).map<StatisticsCategoriesDataItem>(categoryId => {
      const categoryEntries = entries.filter(entry => entry.category.id === categoryId)
      const amount = getTransactionsTotalAmount(categoryEntries.map(entry => entry.money)) * referenceCurrencyRate

      return {
        category: categoryEntries[0].category,
        real: {
          value: amount,
          currency: referenceCurrency,
        },
        percent: amount / total || 0,
      }
    })

    return new Collection(items).sortDescendingBy(item => item.percent).getItems()
  }

  return {
    incomes: getCategoriesShares(transactionTypeDeposit, transaction => transaction.received),
    expenses: getCategoriesShares(transactionTypeWithdraw, transaction => transaction.lost),
  }
}
