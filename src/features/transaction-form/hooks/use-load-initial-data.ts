import { useTransactionFormStore, updateTransactionTypeSelector, updateTransactionDescriptionSelector, updateTransactionReceivedSelector, updateTransactionLostSelector, updateTransactionDateSelector, updateTransactionCategoryIdSelector } from '../transaction-form.store'
import type { TransactionData } from '@/entities/transactions'
import { useEffect } from 'react'

export function useLoadInitialData(initialData: TransactionData) {
  const updateTransactionType = useTransactionFormStore(updateTransactionTypeSelector)
  const updateTransactionDescription = useTransactionFormStore(updateTransactionDescriptionSelector)
  const updateTransactionCategoryId = useTransactionFormStore(updateTransactionCategoryIdSelector)
  const updateTransactionReceived = useTransactionFormStore(updateTransactionReceivedSelector)
  const updateTransactionLost = useTransactionFormStore(updateTransactionLostSelector)
  const updateTransactionDate = useTransactionFormStore(updateTransactionDateSelector)

  useEffect(() => {
    updateTransactionType(initialData.type)
    updateTransactionDescription(initialData.description)
    
    updateTransactionCategoryId(initialData.categoryId)

    updateTransactionReceived(initialData.received)
    updateTransactionLost(initialData.lost)

    updateTransactionDate(initialData.date)
  }, [])
}
