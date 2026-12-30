import { creatingCurrenciesSelector, useCurrenciesFormStore } from '../../currencies-form.store'
import { currenciesSelector, useCurrenciesStore } from '@/entities/currency'
import { useCurrenciesFormActions } from '../../hooks/use-currencies-form-actions'
import { CurrenciesFormItemButton } from '../../components/CurrenciesFormItemButton'
import { CurrenciesFormButton } from '../../components/CurrenciesFormButton'
import { CurrenciesFormInput } from '../../components/CurrenciesFormInput'
import { CurrenciesFormItem } from '../../components/CurrenciesFormItem'
import { useNotifications } from '@/app/notifications'
import { Icon, iconSizeS } from '@/shared/components/Icon'
import type { ChangeEvent } from 'react'
import type { Id } from '@/shared/types/entity'
import styles from './CurrenciesForm.module.css'

export function CurrenciesForm() {
  const currencies = useCurrenciesStore(currenciesSelector)
  const creatingCurrencies = useCurrenciesFormStore(creatingCurrenciesSelector)

  const { 
    isModifyingById,
    isDeletableById,

    createNewCurrency,
    createUpdateCreatingCurrencyCodeByIndex,
    createSaveNewCurrencyByIndexHandler,
    createClearCreatingCurrencyByIndex,

    createToggleModifyingIdHandlerById,
    createUpdateCurrencyCodeHandlerById,
    createDeleteCurrencyHandlerById, 
  } = useCurrenciesFormActions()

  const { 
    createSuccessNotification, 
    createWarningNotification,
    createInfoNotifications, 
  } = useNotifications()

  function createComposedDeleteHandlerById(id: Id) {
    const deleteHandler = createDeleteCurrencyHandlerById(id)

    return () => {
      if (!isDeletableById(id)) return createWarningNotification('This currency is in use')
      
      deleteHandler()
      createInfoNotifications('The currency is deleted')
    }
  }

  function createSaveCreatingCurrencyHandlerByIndex(index: number) {
    const saveHandler = createSaveNewCurrencyByIndexHandler(index)

    return () => {
      saveHandler()
      createSuccessNotification('The currency is created')
    }
  }

  function createClearCreatingCurrencyHandlerByIndex(index: number) {
    const clearHandler = createClearCreatingCurrencyByIndex(index)

    return () => {
      clearHandler()
      createInfoNotifications('The currency is cleared')
    }
  }

  function createInputHandler(callback: (value: string) => void) {
    return (e: ChangeEvent<HTMLInputElement>) => callback(e.target.value.trim())
  }

  return (
    <div className={styles.CurrenciesForm}>
      <div className={styles.Title}>
        Currencies
      </div>
      
      {currencies.map(currency => (
        <CurrenciesFormItem key={currency.id}>
          <CurrenciesFormInput 
            value={currency.code}
            onChange={createInputHandler(createUpdateCurrencyCodeHandlerById(currency.id))}
            disabled={!isModifyingById(currency.id)}
          />
  
          {isModifyingById(currency.id) ? (
            <CurrenciesFormItemButton 
              onClick={createComposedDeleteHandlerById(currency.id)}
              className={styles.DeleteButton}
            >
              <Icon name='trash' size={iconSizeS} />
            </CurrenciesFormItemButton>
          ) : null}

          <CurrenciesFormItemButton onClick={createToggleModifyingIdHandlerById(currency.id)}>
            {isModifyingById(currency.id) ? (
              <Icon name='check' size={iconSizeS} />
            ) : (
              <Icon name='pencil' size={iconSizeS} />
            )}
          </CurrenciesFormItemButton>
        </CurrenciesFormItem>
      ))}

      {creatingCurrencies.map((currencyData, index) => (
        <CurrenciesFormItem key={index}>
          <CurrenciesFormInput 
            value={currencyData.code}
            onChange={createInputHandler(createUpdateCreatingCurrencyCodeByIndex(index))}
          />

          <CurrenciesFormItemButton onClick={createSaveCreatingCurrencyHandlerByIndex(index)}>
            <Icon name='check' size={iconSizeS} />
          </CurrenciesFormItemButton>

          <CurrenciesFormItemButton onClick={createClearCreatingCurrencyHandlerByIndex(index)}>
            <Icon name='x' size={iconSizeS} />
          </CurrenciesFormItemButton>
        </CurrenciesFormItem>
      ))}

      <CurrenciesFormButton onClick={createNewCurrency}>
        Add a new currency
      </CurrenciesFormButton>
    </div>
  )
}
