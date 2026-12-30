import { Button, type ButtonProps } from 'antd'
import styles from './DataExportButton.module.css'

interface DataExportButtonProps extends ButtonProps {}

export function DataExportButton({ className, children, ...props }: DataExportButtonProps) {
  return (
    <Button 
      className={styles.DataImportButton}
      type='primary'
      {...props}
    >
      {children}
    </Button>
  )
}
