import { DataTransferPipeline, FileDataTransferAdapter, LocalStorageDataTransferAdapter } from '@/features/data-transfer'
import { currenciesLocalStorage, type CurrencyEntity } from '@/entities/currency'

export const currenciesLocalStorageAdapter = new LocalStorageDataTransferAdapter<CurrencyEntity[]>(currenciesLocalStorage)
export const currenciesFileStorageAdapter = new FileDataTransferAdapter<CurrencyEntity[]>('currencies.data.json')

export const currenciesPipeline = new DataTransferPipeline<CurrencyEntity[]>(
  currenciesLocalStorageAdapter,
  currenciesFileStorageAdapter,
)
