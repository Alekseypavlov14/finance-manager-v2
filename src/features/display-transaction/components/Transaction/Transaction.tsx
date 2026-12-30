import type { ComponentProps } from 'react'
import styles from './Transaction.module.css'
import clsx from 'clsx'

interface TransactionProps extends ComponentProps<'div'> {}

export function Transaction({ className, children, ...props }: TransactionProps) {
  return (
    <div 
      className={clsx(styles.Transaction, className)}
      {...props}
    >
      {children}
    </div>
  )
}
