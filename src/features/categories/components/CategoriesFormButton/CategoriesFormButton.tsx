import { Button, type ButtonProps } from 'antd'
import styles from './CategoriesFormButton.module.css'
import clsx from 'clsx'

interface CategoriesFormButtonProps extends ButtonProps {}

export function CategoriesFormButton({ className, children, ...props }: CategoriesFormButtonProps) {
  return (
    <Button 
      className={clsx(styles.CategoriesFormButton, className)}
      variant='filled'
      type='primary'
      block
      {...props}
    >
      {children}
    </Button>
  )
}
