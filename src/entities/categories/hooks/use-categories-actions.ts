import type { CategoryData, CategoryEntity } from '../category.entity'
import type { Nullable } from '@/shared/types/nullable'
import type { Id } from '@/shared/types/entity'
import { categoriesSelector, updateCategoriesSelector, useCategoriesStore } from '../categories.store'
import { categoriesLocalStorage } from '../categories.storage'
import { generateId } from '@/shared/utils/id'
import { useEffect } from 'react'

export function useCategoriesActions() {
  const categories = useCategoriesStore(categoriesSelector)
  const updateCategories = useCategoriesStore(updateCategoriesSelector)

  // operations are persistent
  useEffect(() => categoriesLocalStorage.setValue(categories), [categories])

  function getCategoryById(id: Id): Nullable<CategoryEntity> {
    return categories.find(category => category.id === id) ?? null
  }

  function createCategory(data: CategoryData) {
    const newCategory: CategoryEntity = {
      ...data,
      id: generateId(),
    }

    const newCategories = categories.concat([ newCategory ])
    updateCategories(newCategories)
  }

  function updateCategory(id: Id, data: CategoryData) {
    updateCategories(categories.map(category => category.id === id ? { id, ...data } : category))
  }

  function deleteCategory(id: Id) {
    updateCategories(categories.filter(category => category.id !== id))
  }

  return ({
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
  })
}
