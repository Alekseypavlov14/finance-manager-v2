import { normalizeSettingsConfig } from './utils/normalize-settings-config'
import { settingsLocalStorage } from './settings.storage'
import type { Settings } from './types/settings'
import type { Id } from '@/shared/types/entity'
import { create } from 'zustand'

export interface SettingsState extends Settings {}

export interface SettingsActions {
  updateReferenceCurrencyId: (referenceCurrencyId: Id) => void

  updateStatisticsShowBalanceTrendLine: (statisticsShowBalanceTrendLine: boolean) => void

  updateDisplayTransactionsComments: (displayTransactionsComments: boolean) => void
  updateDisplayTransactionsAmount: (displayTransactionsAmount: number) => void
}

export interface SettingsStore extends SettingsState, SettingsActions {}

export const useSettingsStore = create<SettingsStore>(set => ({
  ...normalizeSettingsConfig(settingsLocalStorage.getValue() ?? {}),

  updateReferenceCurrencyId: (referenceCurrencyId) => set({ referenceCurrencyId }),

  updateStatisticsShowBalanceTrendLine: (statisticsShowBalanceTrendLine) => set({ statisticsShowBalanceTrendLine }),

  updateDisplayTransactionsComments: (displayTransactionsComments) => set({ displayTransactionsComments }),
  updateDisplayTransactionsAmount: (displayTransactionsAmount) => set({ displayTransactionsAmount }),
}))

export const referenceCurrencyIdSelector = (store: SettingsStore) => store.referenceCurrencyId
export const statisticsShowBalanceTrendLineSelector = (store: SettingsStore) => store.statisticsShowBalanceTrendLine
export const displayTransactionsCommentsSelector = (store: SettingsStore) => store.displayTransactionsComments
export const displayTransactionsAmountSelector = (store: SettingsStore) => store.displayTransactionsAmount

export const updateReferenceCurrencyIdSelector = (store: SettingsStore) => store.updateReferenceCurrencyId
export const updateStatisticsShowBalanceTrendLineSelector = (store: SettingsStore) => store.updateStatisticsShowBalanceTrendLine
export const updateDisplayTransactionsCommentsSelector = (store: SettingsStore) => store.updateDisplayTransactionsComments
export const updateDisplayTransactionsAmountSelector = (store: SettingsStore) => store.updateDisplayTransactionsAmount
