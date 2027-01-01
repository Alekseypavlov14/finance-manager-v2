import type { ComponentProps } from 'react'
import styles from './CategoriesFormItem.module.css'
import clsx from 'clsx'

interface CategoriesFormItemProps extends ComponentProps<'div'> {}

export function CategoriesFormItem({ className, children, ...props }: CategoriesFormItemProps) {
  return (
    <div 
      className={clsx(styles.CategoriesFormItem, className)}
      {...props}
    >
      {children}
    </div>
  )
}
