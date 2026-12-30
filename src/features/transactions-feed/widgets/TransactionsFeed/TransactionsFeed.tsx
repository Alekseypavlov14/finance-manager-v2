import { formatTransactionDate, Transaction, TransactionAmount, TransactionColumn, transactionColumnAlignRight, TransactionComment, TransactionContent, TransactionDate, TransactionReferenceAmount, TransactionRow, TransactionTypeIcon, useDisplayTransactions } from '@/features/display-transaction'
import { losingTransactionTypes, receivingTransactionTypes, transactionsSelector, useTransactionsStore, type TransactionEntity } from '@/entities/transactions'
import { displayTransactionsAmountSelector, displayTransactionsCommentsSelector, useReferenceCurrency, useSettingsStore } from '@/features/settings'
import { currentPageSelector, updateCurrentPageSelector } from '@/shared/utils/pagination'
import { groupingModeSelector, useTransactionsFeedStore } from '../../transactions-feed.store'
import type { TransactionsGroup as ITransactionGroup } from '../../types/transactions-group'
import { mapTransactionGroupingModeToLabelStrategy } from '../../constants'
import { useTransactionsFeedPaginationStore } from '../../transactions-feed-pagination.store'
import { useTransactionsGroupBalance } from '../../hooks/use-transactions-group-balance'
import { useSubscribeOnTransactions } from '../../hooks/use-subscribe-on-transactions'
import { TransactionsGroupLabel } from '../../components/TransactionsGroupLabel'
import { TransactionsGroupList } from '../../components/TransactionsGroupList'
import { useTransactionsGroups } from '../../hooks/use-transactions-groups'
import { TransactionsGroups } from '../../components/TransactionsGroups'
import { TransactionsGroup } from '../../components/TransactionsGroup'
import { useCurrencyRates } from '@/features/currencies-rates'
import { formatAsMoney } from '@/shared/utils/formatters'
import { useNavigation } from '@/app/navigation'
import { Placeholder } from '@/shared/components/Placeholder'
import { Pagination } from 'antd'
import { Palette } from '@/shared/components/Palette'
import styles from './TransactionsFeed.module.css'

export function TransactionsFeed() {
  useSubscribeOnTransactions()

  const transactions = useTransactionsStore(transactionsSelector)
  const { navigateUpdateTransactionPage } = useNavigation()

  const { getCurrencyRate, getMoneyAmountInUSD } = useCurrencyRates()
  const referenceCurrency = useReferenceCurrency()
  const referenceCurrencyRate = getCurrencyRate(referenceCurrency.code)

  const transactionGroups = useTransactionsGroups()
  const { getTransactionsGroupBalance } = useTransactionsGroupBalance()
  const { formatAmountWithCurrency } = useDisplayTransactions()

  const currentPage = useTransactionsFeedPaginationStore(currentPageSelector)
  const updateCurrentPage = useTransactionsFeedPaginationStore(updateCurrentPageSelector)

  const transactionsGroupingMode = useTransactionsFeedStore(groupingModeSelector)
  const labelFormatter = mapTransactionGroupingModeToLabelStrategy[transactionsGroupingMode]

  const displayTransactionsComments = useSettingsStore(displayTransactionsCommentsSelector)
  const displayTransactionsAmount = useSettingsStore(displayTransactionsAmountSelector)

  function getGroupReceived(group: ITransactionGroup): string {
    const received = getTransactionsGroupBalance(group).received * referenceCurrencyRate
    return `${formatAsMoney(received)} ${referenceCurrency.code}` 
  }

  function getGroupLost(group: ITransactionGroup): string {
    const lost = getTransactionsGroupBalance(group).lost * referenceCurrencyRate
    return `${formatAsMoney(lost)} ${referenceCurrency.code}` 
  }

  function formatTransactionAmountInReferenceCurrency(transaction: TransactionEntity): string {
    if (receivingTransactionTypes.includes(transaction.type) && losingTransactionTypes.includes(transaction.type)) {
      const receivingAmount = getMoneyAmountInUSD(transaction.received) * referenceCurrencyRate
      const receivingFragment = formatAmountWithCurrency(receivingAmount, referenceCurrency.id)

      const losingAmount = getMoneyAmountInUSD(transaction.lost) * referenceCurrencyRate
      const losingFragment = formatAmountWithCurrency(-losingAmount, referenceCurrency.id)

      return `${receivingFragment} ${losingFragment}`
    } 
    
    else if (receivingTransactionTypes.includes(transaction.type)) {
      const amount = getMoneyAmountInUSD(transaction.received) * referenceCurrencyRate
      return formatAmountWithCurrency(amount, referenceCurrency.id)
    } 
    
    else if (losingTransactionTypes.includes(transaction.type)) {
      const amount = getMoneyAmountInUSD(transaction.lost) * referenceCurrencyRate
      return formatAmountWithCurrency(-amount, referenceCurrency.id)
    } 

    else return ''
  }

  return (
    <div className={styles.TransactionsFeed}>
      <TransactionsGroups>
        {transactionGroups.map((group, index) => (
          <TransactionsGroup key={index}>
            <TransactionsGroupLabel>
              <div>{labelFormatter(group.groupingMoment)}</div>

              <div className={styles.GroupBalance}>
                <div className={styles.GroupReceived}>{getGroupReceived(group)}</div>
                <div className={styles.GroupLost}>{getGroupLost(group)}</div>
              </div>
            </TransactionsGroupLabel>

            <Palette className={styles.TransactionsBlock}>
              <TransactionsGroupList>
                {group.transactions.map(transaction => (
                  <Transaction 
                    onClick={() => navigateUpdateTransactionPage(transaction.id)}
                    key={transaction.id}
                  >
                    <TransactionTypeIcon transactionType={transaction.type} />
  
                    <TransactionContent>
                      <TransactionRow>
                        <TransactionColumn>
                          {displayTransactionsComments ? (
                            <TransactionComment>
                              {transaction.description}
                            </TransactionComment>  
                          ) : null}
  
                          <TransactionDate>
                            {formatTransactionDate(transaction.date)}
                          </TransactionDate>
                        </TransactionColumn>
  
                        <TransactionColumn align={transactionColumnAlignRight} noShrink>
                          <TransactionAmount>
                            {receivingTransactionTypes.includes(transaction.type) ? (
                              <span className={styles.Receiving}>{formatAmountWithCurrency(transaction.received.amount, transaction.received.currencyId)}</span>
                            ) : null}

                            &nbsp;

                            {losingTransactionTypes.includes(transaction.type) ? (
                              <span className={styles.Losing}>{formatAmountWithCurrency(-transaction.lost.amount, transaction.lost.currencyId)}</span>
                            ) : null}
                          </TransactionAmount>
                      
                          <TransactionReferenceAmount>
                            {formatTransactionAmountInReferenceCurrency(transaction)}
                          </TransactionReferenceAmount>
                        </TransactionColumn>
                      </TransactionRow>
                    </TransactionContent>
                  </Transaction>
                ))}
              </TransactionsGroupList>
            </Palette>
          </TransactionsGroup>
        ))}

        {!transactionGroups.length ? (
          <Placeholder>No transactions created</Placeholder>
        ) : null}
      </TransactionsGroups>

      <Pagination 
        current={currentPage + 1}
        pageSize={displayTransactionsAmount}
        total={transactions.length}
        onChange={(page) => updateCurrentPage(page - 1)}
        hideOnSinglePage
        align='center'
      />
    </div>
  )
}
