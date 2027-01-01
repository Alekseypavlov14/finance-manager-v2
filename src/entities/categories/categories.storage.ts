import { LocalStorage } from '@oleksii-pavlov/storages'
import type { CategoryEntity } from './category.entity'

export const categoriesLocalStorage = new LocalStorage<CategoryEntity[]>('entities/categories')
