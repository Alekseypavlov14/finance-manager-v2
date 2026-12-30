import styles from './Icon.module.css'

export type IconSize = 's' | 'm' | 'l'

export const iconSizeS: IconSize = 's'
export const iconSizeM: IconSize = 'm'
export const iconSizeL: IconSize = 'l'

export const mapIconSizeToClassName: Record<IconSize, string> = {
  s: styles.S,
  m: styles.M,
  l: styles.L,
}
