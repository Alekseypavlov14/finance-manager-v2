import { settingsLocalStorage } from './../settings.storage'
import { useEffect } from 'react'
import {
  displayTransactionsAmountSelector,
  displayTransactionsCommentsSelector,
  referenceCurrencyIdSelector,
  statisticsShowBalanceTrendLineSelector,
  useSettingsStore,
} from '../settings.store'

export function useSettingsPersistence() {
  const referenceCurrencyId = useSettingsStore(referenceCurrencyIdSelector)

  const statisticsShowBalanceTrendLine = useSettingsStore(statisticsShowBalanceTrendLineSelector)

  const displayTransactionsComments = useSettingsStore(displayTransactionsCommentsSelector)
  const displayTransactionsAmount = useSettingsStore(displayTransactionsAmountSelector)

  useEffect(() => {
    settingsLocalStorage.setValue({
      referenceCurrencyId,
      statisticsShowBalanceTrendLine,
      displayTransactionsComments,
      displayTransactionsAmount,
    })
  }, [
    referenceCurrencyId,
    statisticsShowBalanceTrendLine,
    displayTransactionsComments,
    displayTransactionsAmount,
  ])
}
