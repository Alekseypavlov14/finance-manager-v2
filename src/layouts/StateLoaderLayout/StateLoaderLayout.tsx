import type { ReactNode } from 'react'
import { useInitialStatisticsInterval } from '@/features/statistics'
import { useTransactionsPersistence } from '@/entities/transactions'
import { useCategoriesPersistence } from '@/entities/categories'
import { useCurrenciesPersistence } from '@/entities/currency'
import { useRequestCurrencyRates } from '@/features/currencies-rates'
import { useSettingsPersistence } from '@/features/settings'

interface StateLoaderLayoutProps {
  children: ReactNode
}

export function StateLoaderLayout({ children }: StateLoaderLayoutProps) {
  useRequestCurrencyRates()

  useTransactionsPersistence()
  useCurrenciesPersistence()
  useCategoriesPersistence()
  useSettingsPersistence()

  useInitialStatisticsInterval()

  return children
}
