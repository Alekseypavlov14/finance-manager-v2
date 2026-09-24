import type { StatisticMoney } from '../../types/statistic-money'

export interface StatisticsCurrenciesDataItem {
  nominal: StatisticMoney
  real: StatisticMoney
  percent: number
}
