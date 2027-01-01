import { useSettingsStore, statisticsShowBalanceTrendLineSelector, updateStatisticsShowBalanceTrendLineSelector } from '../../settings.store'
import { SettingsFieldLabel } from '../../components/SettingsFieldLabel'
import { SettingsGroupLabel } from '../../components/SettingsGroupLabel'
import { SettingsGroup } from '../../components/SettingsGroup'
import { SettingsField } from '../../components/SettingsField'
import { Checkbox } from 'antd'
import styles from './SettingsStatisticsGroup.module.css'

export function SettingsStatisticsGroup() {
  const showBalanceTrendLine = useSettingsStore(statisticsShowBalanceTrendLineSelector)
  const updateShowBalanceTrendLine = useSettingsStore(updateStatisticsShowBalanceTrendLineSelector)

  const showBalanceTrendLineId = 'statistics-show-balance-trend-line'

  return (
    <SettingsGroup className={styles.SettingsStatisticsGroup}>
      <SettingsGroupLabel>
        Statistics
      </SettingsGroupLabel>

      <SettingsField inline>
        <Checkbox 
          id={showBalanceTrendLineId}
          checked={showBalanceTrendLine}
          onChange={(e) => updateShowBalanceTrendLine(e.target.checked)}
        />

        <SettingsFieldLabel htmlFor={showBalanceTrendLineId}>
          Show balance trend line
        </SettingsFieldLabel>
      </SettingsField>
    </SettingsGroup>
  )
}
