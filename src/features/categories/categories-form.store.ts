import type { CategoryData } from '@/entities/categories'
import type { Id } from '@/shared/types/entity'
import { create } from 'zustand'

export interface CategoriesFormStore {
  creatingCategories: CategoryData[]
  modifyingIds: Id[]

  addCreatingCategory: () => void
  updateCreatingCategoryName: (index: number, name: string) => void
  removeCreatingCategory: (index: number) => void
  toggleModifyingId: (id: Id) => void
}

export const useCategoriesFormStore = create<CategoriesFormStore>(set => ({
  creatingCategories: [],
  modifyingIds: [],

  addCreatingCategory: () => set(state => ({
    creatingCategories: [...state.creatingCategories, { name: '' }],
  })),
  updateCreatingCategoryName: (index, name) => set(state => ({
    creatingCategories: state.creatingCategories.map((data, i) => i === index ? { ...data, name } : data),
  })),
  removeCreatingCategory: (index) => set(state => ({
    creatingCategories: state.creatingCategories.filter((_, i) => i !== index),
  })),
  toggleModifyingId: (id) => set(state => ({
    modifyingIds: state.modifyingIds.includes(id)
      ? state.modifyingIds.filter(modifyingId => modifyingId !== id)
      : [...state.modifyingIds, id],
  })),
}))
