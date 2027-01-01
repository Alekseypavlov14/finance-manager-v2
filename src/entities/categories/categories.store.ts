import type { CategoryEntity } from './category.entity'
import { categoriesLocalStorage } from './categories.storage'
import { create } from 'zustand'

export interface CategoriesState {
  categories: CategoryEntity[]
}

export interface CategoriesActions {
  updateCategories: (categories: CategoryEntity[]) => void
}

export interface CategoriesStore extends CategoriesState, CategoriesActions {}

export const useCategoriesStore = create<CategoriesStore>(set => ({
  categories: categoriesLocalStorage.getValue() ?? [],
  updateCategories: (categories) => set({ categories })
}))

export const categoriesSelector = (store: CategoriesStore) => store.categories
export const updateCategoriesSelector = (store: CategoriesStore) => store.updateCategories
