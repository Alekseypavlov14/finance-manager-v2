import type { TransactionType } from '@/entities/transactions'
import type { IconName } from 'lucide-react/dynamic'
import styles from './TransactionTypeIcon.module.css'

export const mapTransactionTypeToIconName: Record<TransactionType, IconName> = {
  deposit: 'arrow-down',
  withdraw: 'arrow-up-right',
  exchange: 'arrow-right-left',
}

export const mapTransactionTypeToClassName: Record<TransactionType, string> = {
  deposit: styles.Deposit,
  withdraw: styles.Withdraw,
  exchange: styles.Exchange,
}
