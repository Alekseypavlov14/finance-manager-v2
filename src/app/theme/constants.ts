import type { ThemeConfig } from 'antd'

export const primaryColor = 'var(--primary)'
export const greenColor = 'var(--green)'
export const yellowColor = 'var(--yellow)'
export const redColor = 'var(--red)'
export const textColor = 'var(--grey-200)'
export const borderColor = 'var(--grey-700)'

export const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#2F6BEB',
    colorBorder: '#F0F0F0',

    colorBgContainer: '#FFFFFF',
    colorText: '#2A2D32',
    colorTextPlaceholder: '#444444',
    colorBorderBg: '#F0F0F0',

    colorSplit: '#F0F0F0',

    colorBgElevated: '#FFFFFF',

    controlOutline: 'transparent',

    controlHeight: 36,
  },
  components: {
    Select: {
      optionActiveBg: '#2F6BEB',
      optionSelectedBg: '#2F6BEB',
      optionSelectedColor: '#FFFFFF'
    }
  }
}
