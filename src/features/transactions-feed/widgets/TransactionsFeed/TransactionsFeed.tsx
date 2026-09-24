import { formatTransactionDate, Transaction, TransactionAmount, TransactionComment, TransactionDate, TransactionRow, useDisplayTransactions } from '@/features/display-transaction'
import { losingTransactionTypes, receivingTransactionTypes, transactionsSelector, transactionTypeDeposit, transactionTypeWithdraw, useTransactionsStore } from '@/entities/transactions'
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
import styles from './TransactionsFeed.module.css'

export function TransactionsFeed() {
  useSubscribeOnTransactions()

  const transactions = useTransactionsStore(transactionsSelector)
  const { navigateUpdateTransactionPage } = useNavigation()

  const referenceCurrency = useReferenceCurrency()
  const { getCurrencyRate } = useCurrencyRates()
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

            <TransactionsGroupList>
              {group.transactions.map(transaction => (
                <Transaction 
                  positive={transaction.type === transactionTypeDeposit}
                  negative={transaction.type === transactionTypeWithdraw}
                  onClick={() => navigateUpdateTransactionPage(transaction.id)}
                  key={transaction.id}
                >
                  <TransactionRow>
                    <TransactionAmount>
                      {receivingTransactionTypes.includes(transaction.type) ? (
                        <span className={styles.Receiving}>{formatAmountWithCurrency(transaction.received.amount, transaction.received.currencyId)}</span>
                      ) : null}
                      {losingTransactionTypes.includes(transaction.type) ? (
                        <span className={styles.Losing}>{formatAmountWithCurrency(-transaction.lost.amount, transaction.lost.currencyId)}</span>
                      ) : null}
                    </TransactionAmount>

                    <TransactionDate>
                      {formatTransactionDate(transaction.date)}
                    </TransactionDate>
                  </TransactionRow>

                  {displayTransactionsComments ? (
                    <TransactionRow>
                      <TransactionComment>
                        {transaction.description}
                      </TransactionComment>  
                    </TransactionRow>
                  ) : null}
                </Transaction>
              ))}
            </TransactionsGroupList>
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
