import type { Settings } from '../types/settings'
import { defaultSettings } from '../constants'

export function normalizeSettingsConfig(config: Partial<Settings>): Settings {
  return ({ ...defaultSettings, ...config })
}
