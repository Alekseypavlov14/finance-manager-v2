import type { ComponentProps } from 'react'
import styles from './SettingsGroupLabel.module.css'
import clsx from 'clsx'

interface SettingsGroupLabelProps extends ComponentProps<'div'> {}

export function SettingsGroupLabel({ className, children, ...props }: SettingsGroupLabelProps) {
  return (
    <div 
      className={clsx(styles.SettingsGroupLabel, className)}
      {...props}
    >
      {children}
    </div>
  )
}
