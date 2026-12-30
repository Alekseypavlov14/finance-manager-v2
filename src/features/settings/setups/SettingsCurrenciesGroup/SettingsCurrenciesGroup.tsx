import { useSettingsStore, referenceCurrencyIdSelector, updateReferenceCurrencyIdSelector } from '../../settings.store'
import { useCurrenciesStore, currenciesSelector, getCurrencyOption } from '@/entities/currency'
import { SettingsFieldLabel } from '../../components/SettingsFieldLabel'
import { SettingsGroupLabel } from '../../components/SettingsGroupLabel'
import { SettingsGroup } from '../../components/SettingsGroup'
import { SettingsField } from '../../components/SettingsField'
import { Select } from 'antd'
import styles from './SettingsCurrenciesGroup.module.css'

export function SettingsCurrenciesGroup() {
  const currencies = useCurrenciesStore(currenciesSelector)
  const currencyOptions = currencies.map(getCurrencyOption)

  const referenceCurrencyId = useSettingsStore(referenceCurrencyIdSelector)
  const updateReferenceCurrencyId = useSettingsStore(updateReferenceCurrencyIdSelector)

  const referenceCurrencyIdId = 'reference-currency-id'

  return (
    <SettingsGroup className={styles.SettingsCurrenciesGroup}>
      <SettingsGroupLabel>
        Currencies
      </SettingsGroupLabel>

      <SettingsField>
        <SettingsFieldLabel htmlFor={referenceCurrencyIdId}>
          Reference currency
        </SettingsFieldLabel>

        <Select  
          id={referenceCurrencyIdId}
          options={currencyOptions}
          value={referenceCurrencyId}
          onChange={updateReferenceCurrencyId}
          className={styles.Control}
        />
      </SettingsField>
    </SettingsGroup>
  )
}
