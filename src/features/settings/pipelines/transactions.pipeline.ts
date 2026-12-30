import { DataTransferPipeline, FileDataTransferAdapter, LocalStorageDataTransferAdapter } from '@/features/data-transfer'
import { transactionsLocalStorage, type TransactionEntity } from '@/entities/transactions'

export const transactionsLocalStorageAdapter = new LocalStorageDataTransferAdapter<TransactionEntity[]>(transactionsLocalStorage)
export const transactionsFileStorageAdapter = new FileDataTransferAdapter<TransactionEntity[]>('transactions.data.json')

export const transactionsPipeline = new DataTransferPipeline<TransactionEntity[]>(
  transactionsLocalStorageAdapter,
  transactionsFileStorageAdapter,
)
