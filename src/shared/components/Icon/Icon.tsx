import type { ComponentProps } from 'react'
import { iconSizeM, mapIconSizeToClassName, type IconSize } from './constants'
import { DynamicIcon } from 'lucide-react/dynamic'
import styles from './Icon.module.css'
import clsx from 'clsx'

interface IconProps {
  name: ComponentProps<typeof DynamicIcon>['name']
  size?: IconSize
}

export function Icon({ name, size = iconSizeM }: IconProps) {
  return (
    <DynamicIcon 
      className={clsx(styles.Icon, mapIconSizeToClassName[size])}
      name={name}
    />
  )
}
