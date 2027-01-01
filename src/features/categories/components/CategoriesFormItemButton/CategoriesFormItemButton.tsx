import type { ComponentProps } from 'react'
import styles from './CategoriesFormItemButton.module.css'
import clsx from 'clsx'

interface CategoriesFormItemButtonProps extends ComponentProps<'button'> {}

export function CategoriesFormItemButton({ className, children, ...props }: CategoriesFormItemButtonProps) {
  return (
    <button 
      className={clsx(styles.CategoriesFormItemButton, className)}
      {...props}
    >
      {children}
    </button>
  )
}
