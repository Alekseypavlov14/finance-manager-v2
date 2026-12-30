import { iconSizeM, mapIconSizeToClassName, type IconSize } from './constants'
import { DynamicIcon, type IconName } from 'lucide-react/dynamic'
import styles from './Icon.module.css'
import clsx from 'clsx'

export interface IconProps {
  name: IconName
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
