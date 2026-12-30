import { mapTransactionColumnAlignToClassName, transactionColumnAlignLeft, type TransactionColumnAlign } from './constants'
import type { ComponentProps } from 'react'
import styles from './TransactionColumn.module.css'
import clsx from 'clsx'

interface TransactionColumnProps extends ComponentProps<'div'> {
  align?: TransactionColumnAlign
  noShrink?: boolean
}

export function TransactionColumn({ 
  align = transactionColumnAlignLeft, 
  noShrink,
  className, 
  children,
  ...props 
}: TransactionColumnProps) {
  const classNames = clsx(styles.TransactionColumn, className, mapTransactionColumnAlignToClassName[align], noShrink && styles.NoShrink)

  return (
    <div 
      className={classNames}
      {...props}
    >
      {children}
    </div>
  )
}
