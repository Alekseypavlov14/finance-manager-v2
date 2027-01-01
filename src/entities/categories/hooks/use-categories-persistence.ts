import { categoriesSelector, useCategoriesStore } from '../categories.store'
import { categoriesLocalStorage } from '../categories.storage'
import { useEffect } from 'react'

export function useCategoriesPersistence() {
  const categories = useCategoriesStore(categoriesSelector)
  useEffect(() => categoriesLocalStorage.setValue(categories), [categories])
}
