import type { ComponentProps } from 'react'
import styles from './TransactionReferenceAmount.module.css'
import clsx from 'clsx'

interface TransactionReferenceAmountProps extends ComponentProps<'div'> {}

export function TransactionReferenceAmount({ className, children, ...props }: TransactionReferenceAmountProps) {
  return (
    <div 
      className={clsx(styles.TransactionReferenceAmount, className)}
      {...props}
    >
      {children}
    </div>
  )
}
