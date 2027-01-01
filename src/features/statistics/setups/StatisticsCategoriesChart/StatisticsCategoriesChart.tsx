import { useStatisticsCategoriesData } from '../../diagrams/categories'
import { formatAsPercent } from '@/shared/utils/formatters'
import { ColorIndicator } from '@/shared/components/ColorIndicator'
import { colorSequence } from '../../constants'
import { Palette } from '@/shared/components/Palette'
import styles from './StatisticsCategoriesChart.module.css'

export function StatisticsCategoriesChart() {
  const { expenses, incomes } = useStatisticsCategoriesData()

  const sections = [
    { title: 'Incomes', items: incomes },
    { title: 'Expenses', items: expenses },
  ]

  return (
    <div className={styles.StatisticsCategoriesChart}>
      {sections.map(section => (
        <div key={section.title}>
          <div className={styles.CategoriesTitle}>{section.title}</div>

          <div className={styles.CategoriesBlocks}>
            {section.items.map((item, index) => (
              <Palette key={item.category.id} className={styles.CategoriesBlock}>
                <div className={styles.CategoriesBlockLabel}>
                  <ColorIndicator color={colorSequence[index % colorSequence.length]} />
                  <span>{item.category.name}</span>
                </div>

                <div className={styles.CategoriesBlockPercent}>
                  {formatAsPercent(item.percent)}%
                </div>
              </Palette>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
