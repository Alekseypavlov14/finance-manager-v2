import { updateTransactionsSelector, useTransactionsStore } from '@/entities/transactions'
import { updateCurrenciesSelector, useCurrenciesStore } from '@/entities/currency'
import { updateCategoriesSelector, useCategoriesStore } from '@/entities/categories'
import { DataExportButton, DataImportButton } from '@/features/data-transfer'
import { transactionsPipeline } from '../../pipelines/transactions.pipeline'
import { currenciesPipeline } from '../../pipelines/currencies.pipeline'
import { categoriesPipeline } from '../../pipelines/categories.pipeline'
import { SettingsGroupLabel } from '../../components/SettingsGroupLabel'
import { SettingsFieldLabel } from '../../components/SettingsFieldLabel'
import { useNotifications } from '@/app/notifications'
import { SettingsField } from '../../components/SettingsField'
import { SettingsGroup } from '../../components/SettingsGroup'
import { Icon } from '@/shared/components/Icon'
import styles from './SettingsDataGroup.module.css'

export function SettingsDataGroup() {
  const { createSuccessNotification, createErrorNotification } = useNotifications()

  const updateTransactions = useTransactionsStore(updateTransactionsSelector)
  const updateCurrencies = useCurrenciesStore(updateCurrenciesSelector)
  const updateCategories = useCategoriesStore(updateCategoriesSelector)

  async function importTransactionsHandler() {
    try {
      const transactions = await transactionsPipeline.importData()
      if (!transactions) return createErrorNotification('The transactions are not imported')

      updateTransactions(transactions)
      createSuccessNotification('The transactions are imported')
    } catch {
      createErrorNotification('Failed to import transactions')
    }
  }

  async function exportTransactionsHandler() {
    try {
      const transactions = await transactionsPipeline.exportData()
      if (!transactions) return createErrorNotification('The transactions are not exported')

      createSuccessNotification('The transactions are exported')
    } catch {
      createErrorNotification('Failed to export transactions')
    }
  }

  async function importCurrenciesHandler() {
    try {
      const currencies = await currenciesPipeline.importData()
      if (!currencies) return createErrorNotification('The currencies are not imported')

      updateCurrencies(currencies)
      createSuccessNotification('The currencies are imported')
    } catch {
      createErrorNotification('Failed to import currencies')
    }
  }

  async function exportCurrenciesHandler() {
    try {
      const currencies = await currenciesPipeline.exportData()
      if (!currencies) return createErrorNotification('The currencies are not exported')

      createSuccessNotification('The currencies are exported')
    } catch {
      createErrorNotification('Failed to export currencies')
    }
  }

  async function importCategoriesHandler() {
    try {
      const categories = await categoriesPipeline.importData()
      if (!categories) return createErrorNotification('The categories are not imported')

      updateCategories(categories)
      createSuccessNotification('The categories are imported')
    } catch {
      createErrorNotification('Failed to import categories')
    }
  }

  async function exportCategoriesHandler() {
    try {
      const categories = await categoriesPipeline.exportData()
      if (!categories) return createErrorNotification('The categories are not exported')

      createSuccessNotification('The categories are exported')
    } catch {
      createErrorNotification('Failed to export categories')
    }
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

      <SettingsField>
        <SettingsFieldLabel>Categories</SettingsFieldLabel>

        <div className={styles.DataTransferButtons}>
          <DataImportButton onClick={importCategoriesHandler}>
            <Icon name='arrow-down-to-line' />
            <span>Import</span>
          </DataImportButton>

          <DataExportButton onClick={exportCategoriesHandler}>
            <Icon name='arrow-up-from-line' />
            <span>Export</span>
          </DataExportButton>
        </div>
      </SettingsField>
    </SettingsGroup>
  )
}
