import { FloatingAreaButton } from '@/shared/components/FloatingAreaButton'
import { Icon, iconSizeL } from '@/shared/components/Icon'
import { useNavigation } from '@/app/navigation'

export function CreateTransactionButton() {
  const { navigateCreateTransactionPage } = useNavigation()

  return (
    <FloatingAreaButton 
      onClick={navigateCreateTransactionPage}
      filled 
    >
      <Icon name="plus" size={iconSizeL} />
    </FloatingAreaButton>
  )
}
