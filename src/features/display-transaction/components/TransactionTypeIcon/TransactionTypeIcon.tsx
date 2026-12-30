import type { TransactionType } from '@/entities/transactions'
import { mapTransactionTypeToClassName, mapTransactionTypeToIconName } from './constants'
import { Icon } from '@/shared/components/Icon'
import styles from './TransactionTypeIcon.module.css'
import clsx from 'clsx'

interface TransactionTypeIconProps {
  transactionType: TransactionType
}

export function TransactionTypeIcon({ transactionType }: TransactionTypeIconProps) {
  return (
    <div className={clsx(styles.TransactionTypeIcon, mapTransactionTypeToClassName[transactionType])}>
      <Icon name={mapTransactionTypeToIconName[transactionType]} />
    </div>
  )
}
