import type { TransactionData } from '@/entities/transactions'
import { useTransactionFormStore, transactionTypeSelector, transactionDescriptionSelector, transactionReceivedSelector, transactionLostSelector, transactionDateSelector, transactionCategoryIdSelector } from '../transaction-form.store'

export function useTransactionFormData(): TransactionData {
  const transactionType = useTransactionFormStore(transactionTypeSelector)
  const transactionDescription = useTransactionFormStore(transactionDescriptionSelector)
  const transactionCategoryId = useTransactionFormStore(transactionCategoryIdSelector)
  const transactionReceived = useTransactionFormStore(transactionReceivedSelector)
  const transactionLost = useTransactionFormStore(transactionLostSelector)
  const transactionDate = useTransactionFormStore(transactionDateSelector)

  return ({
    type: transactionType,
    description: transactionDescription,

    categoryId: transactionCategoryId,

    received: transactionReceived,
    lost: transactionLost,

    date: transactionDate,
  })
}
