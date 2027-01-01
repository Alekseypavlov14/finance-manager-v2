import { DataTransferPipeline, FileDataTransferAdapter, LocalStorageDataTransferAdapter } from '@/features/data-transfer'
import { categoriesLocalStorage, type CategoryEntity } from '@/entities/categories'

export const categoriesLocalStorageAdapter = new LocalStorageDataTransferAdapter<CategoryEntity[]>(categoriesLocalStorage)
export const categoriesFileStorageAdapter = new FileDataTransferAdapter<CategoryEntity[]>('categories.data.json')

export const categoriesPipeline = new DataTransferPipeline<CategoryEntity[]>(
  categoriesLocalStorageAdapter,
  categoriesFileStorageAdapter,
)
