import { mapTransactionColumnAlignToClassName, transactionColumnAlignLeft, type TransactionColumnAlign } from './constants'
import type { ComponentProps } from 'react'
import styles from './TransactionColumn.module.css'
import clsx from 'clsx'

interface TransactionColumnProps extends ComponentProps<'div'> {
  align?: TransactionColumnAlign
}

export function TransactionColumn({ 
  align = transactionColumnAlignLeft, 
  className, 
  children,
  ...props 
}: TransactionColumnProps) {
  return (
    <div 
      className={clsx(styles.TransactionColumn, className, mapTransactionColumnAlignToClassName[align])}
      {...props}
    >
      {children}
    </div>
  )
}
