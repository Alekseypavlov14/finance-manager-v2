import type { Entity } from '@/shared/types/entity'

export interface CategoryData {
  name: string
}

export interface CategoryEntity extends Entity, CategoryData {}
