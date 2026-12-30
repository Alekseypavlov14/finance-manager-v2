import type { ComponentProps } from 'react'
import styles from './TransactionContent.module.css'
import clsx from 'clsx'

interface TransactionContentProps extends ComponentProps<'div'> {}

export function TransactionContent({ className, children, ...props }: TransactionContentProps) {
  return (
    <div 
      className={clsx(styles.TransactionContent)}
      {...props}
    >
      {children}
    </div>
  )
}
