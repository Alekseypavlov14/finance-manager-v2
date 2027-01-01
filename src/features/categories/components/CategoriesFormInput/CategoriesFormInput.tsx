import { Input, type InputProps } from 'antd'
import styles from './CategoriesFormInput.module.css'
import clsx from 'clsx'

interface CategoriesFormInputProps extends InputProps {}

export function CategoriesFormInput({ className, ...props }: CategoriesFormInputProps) {
  return (
    <Input
      className={clsx(styles.CategoriesFormInput, className)}
      {...props}
    />
  )
}
