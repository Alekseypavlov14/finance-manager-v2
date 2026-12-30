import { DataExportButton, DataImportButton } from '@/features/data-transfer'
import { transactionsPipeline } from '../../pipelines/transactions.pipeline'
import { currenciesPipeline } from '../../pipelines/currencies.pipeline'
import { SettingsGroupLabel } from '../../components/SettingsGroupLabel'
import { SettingsFieldLabel } from '../../components/SettingsFieldLabel'
import { SettingsField } from '../../components/SettingsField'
import { SettingsGroup } from '../../components/SettingsGroup'
import styles from './SettingsDataGroup.module.css'
import { Icon } from '@/shared/components/Icon'

export function SettingsDataGroup() {
  function importTransactionsHandler() {
    transactionsPipeline.importData()
  }
  function exportTransactionsHandler() {
    transactionsPipeline.exportData()
  }

  function importCurrenciesHandler() {
    currenciesPipeline.importData()
  }
  function exportCurrenciesHandler() {
    currenciesPipeline.exportData()
  }

  return (
    <SettingsGroup className={styles.SettingsDataGroup}>
      <SettingsGroupLabel>Data</SettingsGroupLabel>

      <SettingsField>
        <SettingsFieldLabel>Transactions</SettingsFieldLabel>

        <div className={styles.DataTransferButtons}>
          <DataImportButton onClick={importTransactionsHandler}>
            <Icon name='arrow-down-to-line' />
            <span>Import</span>
          </DataImportButton>
          
          <DataExportButton onClick={exportTransactionsHandler}>
            <Icon name='arrow-up-from-line' />
            <span>Export</span>
          </DataExportButton>
        </div>
      </SettingsField>

      <SettingsField>
        <SettingsFieldLabel>Currencies</SettingsFieldLabel>

        <div className={styles.DataTransferButtons}>
          <DataImportButton onClick={importCurrenciesHandler}>
            <Icon name='arrow-down-to-line' />
            <span>Import</span>
          </DataImportButton>
          
          <DataExportButton onClick={exportCurrenciesHandler}>
            <Icon name='arrow-up-from-line' />
            <span>Export</span>
          </DataExportButton>
        </div>
      </SettingsField>
    </SettingsGroup>
  )
}
