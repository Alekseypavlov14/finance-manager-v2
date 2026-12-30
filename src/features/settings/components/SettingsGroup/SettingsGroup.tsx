import type { ComponentProps } from 'react'
import styles from './SettingsGroup.module.css'
import clsx from 'clsx'

interface SettingsGroupProps extends ComponentProps<'div'> {}

export function SettingsGroup({ className, children, ...props }: SettingsGroupProps) {
  return (
    <div 
      className={clsx(styles.SettingsGroup, className)}
      {...props}
    >
      {children}
    </div>
  )
}
