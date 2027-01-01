import { useCategoriesStore, categoriesSelector } from '@/entities/categories'
import { useCategoriesFormActions } from '../../hooks/use-categories-form-actions'
import { CategoriesFormItemButton } from '../../components/CategoriesFormItemButton'
import { CategoriesFormButton } from '../../components/CategoriesFormButton'
import { CategoriesFormInput } from '../../components/CategoriesFormInput'
import { CategoriesFormItem } from '../../components/CategoriesFormItem'
import { useNotifications } from '@/app/notifications'
import { Icon, iconSizeS } from '@/shared/components/Icon'
import type { Id } from '@/shared/types/entity'
import styles from './CategoriesForm.module.css'

export function CategoriesForm() {
  const categories = useCategoriesStore(categoriesSelector)
  const actions = useCategoriesFormActions()
  const { createSuccessNotification, createWarningNotification, createInfoNotification } = useNotifications()

  function deleteHandler(id: Id) {
    if (!actions.isDeletableById(id)) return createWarningNotification('This category is in use')

    actions.deleteCategory(id)
    createInfoNotification('The category is deleted')
  }

  function toggleHandler(id: Id) {
    if (!actions.isModifyingById(id)) return actions.toggleModifyingId(id)
    if (!actions.finishModifying(id)) createWarningNotification('Enter a category name')
  }

  function saveHandler(index: number) {
    if (!actions.saveCreatingCategory(index)) return createWarningNotification('Enter a category name')

    createSuccessNotification('The category is created')
  }

  function clearHandler(index: number) {
    actions.removeCreatingCategory(index)
    createInfoNotification('The category is cleared')
  }

  return (
    <div className={styles.CategoriesForm}>
      <div className={styles.Title}>
        Categories
      </div>

      {categories.map(category => (
        <CategoriesFormItem key={category.id}>
          <CategoriesFormInput
            value={category.name}
            onChange={e => actions.updateCategoryName(category.id, e.target.value)}
            disabled={!actions.isModifyingById(category.id)}
          />

          {actions.isModifyingById(category.id) ? (
            <CategoriesFormItemButton onClick={() => deleteHandler(category.id)} className={styles.DeleteButton}>
              <Icon name='trash' size={iconSizeS} />
            </CategoriesFormItemButton>
          ) : null}

          <CategoriesFormItemButton onClick={() => toggleHandler(category.id)}>
            <Icon name={actions.isModifyingById(category.id) ? 'check' : 'pencil'} size={iconSizeS} />
          </CategoriesFormItemButton>
        </CategoriesFormItem>
      ))}

      {actions.creatingCategories.map((data, index) => (
        <CategoriesFormItem key={index}>
          <CategoriesFormInput
            value={data.name}
            onChange={e => actions.updateCreatingCategoryName(index, e.target.value)}
          />

          <CategoriesFormItemButton onClick={() => saveHandler(index)}>
            <Icon name='check' size={iconSizeS} />
          </CategoriesFormItemButton>

          <CategoriesFormItemButton onClick={() => clearHandler(index)}>
            <Icon name='x' size={iconSizeS} />
          </CategoriesFormItemButton>
        </CategoriesFormItem>
      ))}

      <CategoriesFormButton onClick={actions.addCreatingCategory}>
        Add a new category
      </CategoriesFormButton>
    </div>
  )
}
