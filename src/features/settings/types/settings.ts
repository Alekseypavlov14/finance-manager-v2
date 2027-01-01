import type { Id } from '@/shared/types/entity'

export interface Settings {
  referenceCurrencyId: Id,

  statisticsShowBalanceTrendLine: boolean

  displayTransactionsComments: boolean
  displayTransactionsAmount: number
}
