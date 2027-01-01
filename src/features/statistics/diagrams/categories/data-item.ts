import type { CategoryEntity } from '@/entities/categories'
import type { StatisticMoney } from '../../types/statistic-money'

export interface StatisticsCategoriesDataItem {
  category: CategoryEntity
  real: StatisticMoney
  percent: number
}
