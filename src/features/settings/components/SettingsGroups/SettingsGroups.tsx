import type { ComponentProps } from 'react'
import styles from './SettingsGroups.module.css'
import clsx from 'clsx'

interface SettingsGroupsProps extends ComponentProps<'div'> {}

export function SettingsGroups({ className, children, ...props }: SettingsGroupsProps) {
  return (
    <div 
      className={clsx(styles.SettingsGroups, className)}
      {...props}
    >
      {children}
    </div>
  )
}
