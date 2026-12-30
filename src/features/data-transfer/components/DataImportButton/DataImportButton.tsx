import { Button, type ButtonProps } from 'antd'
import styles from './DataImportButton.module.css'

interface DataImportButtonProps extends ButtonProps {}

export function DataImportButton({ className, children, ...props }: DataImportButtonProps) {
  return (
    <Button 
      className={styles.DataImportButton}
      type='default'
      {...props}
    >
      {children}
    </Button>
  )
}
