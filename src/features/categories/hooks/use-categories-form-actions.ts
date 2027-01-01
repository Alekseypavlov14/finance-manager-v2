import { useCategoriesStore, categoriesSelector, useCategoriesActions } from '@/entities/categories'
import { useTransactionsStore, transactionsSelector } from '@/entities/transactions'
import { useCategoriesFormStore } from '../categories-form.store'
import type { Id } from '@/shared/types/entity'

export function useCategoriesFormActions() {
  const categories = useCategoriesStore(categoriesSelector)
  const transactions = useTransactionsStore(transactionsSelector)

  const { createCategory, updateCategory, deleteCategory } = useCategoriesActions()
  
  const form = useCategoriesFormStore()

  const isModifyingById = (id: Id) => form.modifyingIds.includes(id)
  const isDeletableById = (id: Id) => !transactions.some(transaction => transaction.categoryId === id)

  function updateCategoryName(id: Id, name: string) {
    const category = categories.find(category => category.id === id)
    if (!category) return

    const { id: _, ...data } = category
    updateCategory(id, { ...data, name })
  }

  function saveCreatingCategory(index: number) {
    const data = form.creatingCategories[index]
    const name = data.name.trim()
    if (!name) return false

    createCategory({ ...data, name })
    form.removeCreatingCategory(index)
    return true
  }

  function finishModifying(id: Id) {
    const name = categories.find(category => category.id === id)?.name.trim()
    if (!name) return false

    updateCategoryName(id, name)
    form.toggleModifyingId(id)
    return true
  }

  return {
    ...form,
    isModifyingById,
    isDeletableById,
    updateCategoryName,
    saveCreatingCategory,
    finishModifying,
    deleteCategory,
  }
}
