import type { CategoryEntity } from '../category.entity'
import type { Option } from '@/shared/types/option'
import type { Id } from '@/shared/types/entity'

export function getCategoryOption(currency: CategoryEntity): Option<Id> {
  return ({
    label: currency.name,
    value: currency.id
  })
}
