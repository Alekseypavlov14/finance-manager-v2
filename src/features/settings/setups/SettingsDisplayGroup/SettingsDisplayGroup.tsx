import { useSettingsStore, displayTransactionsCommentsSelector, displayTransactionsAmountSelector, updateDisplayTransactionsAmountSelector, updateDisplayTransactionsCommentsSelector } from '../../settings.store'
import { SettingsFieldLabel } from '../../components/SettingsFieldLabel'
import { SettingsGroupLabel } from '../../components/SettingsGroupLabel'
import { defaultSettings } from '../../constants'
import { SettingsGroup } from '../../components/SettingsGroup'
import { SettingsField } from '../../components/SettingsField'
import { NumberInput } from '@/shared/components/NumberInput'
import { Checkbox } from 'antd'
import styles from './SettingsDisplayGroup.module.css'

export function SettingsDisplayGroup() {
  const displayTransactionsComments = useSettingsStore(displayTransactionsCommentsSelector)
  const displayTransactionsAmount = useSettingsStore(displayTransactionsAmountSelector)

  const updateDisplayTransactionsComments = useSettingsStore(updateDisplayTransactionsCommentsSelector)
  const updateDisplayTransactionsAmount = useSettingsStore(updateDisplayTransactionsAmountSelector)

  const displayTransactionsCommentsId = 'display-transactions-comments'
  const displayTransactionsAmountId = 'display-transactions-amount'

  return (
    <SettingsGroup className={styles.SettingsDisplayGroup}>
      <SettingsGroupLabel>
        Display
      </SettingsGroupLabel>

      <SettingsField>
        <SettingsFieldLabel htmlFor={displayTransactionsAmountId}>
          Display transactions per page
        </SettingsFieldLabel>

        <NumberInput 
          id={displayTransactionsAmountId}
          value={displayTransactionsAmount}
          defaultValue={defaultSettings.displayTransactionsAmount}
          onChange={updateDisplayTransactionsAmount}
          className={styles.Control}
        />
      </SettingsField>

      <SettingsField inline>
        <Checkbox 
          id={displayTransactionsCommentsId}
          checked={displayTransactionsComments}
          onChange={(e) => updateDisplayTransactionsComments(e.target.checked)} 
        />

        <SettingsFieldLabel htmlFor={displayTransactionsCommentsId}>
          Display transactions comments
        </SettingsFieldLabel>
      </SettingsField>
    </SettingsGroup>
  )
}
