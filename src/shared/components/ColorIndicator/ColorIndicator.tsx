import type { ComponentProps, CSSProperties } from 'react'
import { textColor } from '@/app/theme'
import styles from './ColorIndicator.module.css'
import clsx from 'clsx'

interface ColorIndicatorProps extends ComponentProps<'div'> {
  color: string
}

export function ColorIndicator({ 
  className, 
  children, 
  color = textColor, 
  style = {},
  ...props 
}: ColorIndicatorProps) {
  const injection = { '--color': color } as CSSProperties
  const merged = { ...style, ...injection }

  return (
    <div 
      className={clsx(styles.ColorIndicator, className)}
      style={merged}
      {...props}
    >
      {children}
    </div>
  )
}
