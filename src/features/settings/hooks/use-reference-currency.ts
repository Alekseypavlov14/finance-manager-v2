import { referenceCurrencyIdSelector, useSettingsStore } from '../settings.store'
import { USD_CURRENCY, useCurrenciesActions, type CurrencyEntity } from '@/entities/currency'

export function useReferenceCurrency(): CurrencyEntity {
  const { getCurrencyById } = useCurrenciesActions()

  const referenceCurrencyId = useSettingsStore(referenceCurrencyIdSelector)
  const referenceCurrency = getCurrencyById(referenceCurrencyId) ?? USD_CURRENCY

  return referenceCurrency
}
