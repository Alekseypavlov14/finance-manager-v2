import styles from './TransactionColumn.module.css'

export type TransactionColumnAlign = 'left' | 'center' | 'right'

export const transactionColumnAlignLeft: TransactionColumnAlign = 'left'
export const transactionColumnAlignCenter: TransactionColumnAlign = 'center'
export const transactionColumnAlignRight: TransactionColumnAlign = 'right'

export const mapTransactionColumnAlignToClassName: Record<TransactionColumnAlign, string> = {
  left: styles.AlignLeft,
  center: styles.AlignCenter,
  right: styles.AlignRight,
}
