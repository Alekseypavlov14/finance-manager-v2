import { destinationAmountSelector, destinationCurrencyIdSelector, sourceAmountSelector, sourceCurrencyIdSelector, updateDestinationAmountSelector, updateDestinationCurrencyIdSelector, updateSourceAmountSelector, updateSourceCurrencyIdSelector, useRatesCalculatorStore } from '../rates-calculator.store'
import { useCurrencyRates } from '@/features/currencies-rates'
import { useReferenceCurrency } from '@/features/settings'
import { useEffect } from 'react'

export function useRatesCalculator() {
  const { getCurrencyRateById } = useCurrencyRates()

  const sourceAmount = useRatesCalculatorStore(sourceAmountSelector)
  const destinationAmount = useRatesCalculatorStore(destinationAmountSelector)
  const sourceCurrencyId = useRatesCalculatorStore(sourceCurrencyIdSelector)
  const destinationCurrencyId = useRatesCalculatorStore(destinationCurrencyIdSelector)

  const updateSourceAmount = useRatesCalculatorStore(updateSourceAmountSelector)
  const updateDestinationAmount = useRatesCalculatorStore(updateDestinationAmountSelector)
  const updateSourceCurrencyId = useRatesCalculatorStore(updateSourceCurrencyIdSelector)
  const updateDestinationCurrencyId = useRatesCalculatorStore(updateDestinationCurrencyIdSelector)

  const referenceCurrency = useReferenceCurrency()

  useEffect(() => {
    updateSourceCurrencyId(referenceCurrency.id)
    updateDestinationCurrencyId(referenceCurrency.id)
  }, []) 

  useEffect(() => {
    const sourceCurrencyRate = getCurrencyRateById(sourceCurrencyId)
    const destinationCurrencyRate = getCurrencyRateById(destinationCurrencyId)
    if (!sourceCurrencyRate || !destinationCurrencyRate) return updateDestinationAmount(0)

    const newDestinationAmount = sourceAmount / sourceCurrencyRate * destinationCurrencyRate
    updateDestinationAmount(newDestinationAmount)
  }, [sourceAmount, sourceCurrencyId, destinationCurrencyId])

  useEffect(() => {
    const sourceCurrencyRate = getCurrencyRateById(sourceCurrencyId)
    const destinationCurrencyRate = getCurrencyRateById(destinationCurrencyId)
    if (!sourceCurrencyRate || !destinationCurrencyRate) return updateSourceAmount(0)

    const newSourceAmount = destinationAmount / destinationCurrencyRate * sourceCurrencyRate
    updateSourceAmount(newSourceAmount)
  }, [destinationAmount])
}
