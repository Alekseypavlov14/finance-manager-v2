import { formatDateShort } from '@/shared/utils/datetime'
import { DateTime } from '@oleksii-pavlov/date-time'

export interface GetTransactionsGroupLabelParams {
  start: number
  end: number
}

export function getTransactionsGroupLabel({ start, end }: GetTransactionsGroupLabelParams) {
  const startDateFormatted = formatDateShort(start)
  const endDateFormatted = formatDateShort(end)

  const todayDate = new DateTime()
  const endDate = new DateTime(end)

  const todayYears = todayDate.getTimeData().years
  const endDateYear = endDate.getTimeData().years

  if (todayYears === endDateYear) return `${startDateFormatted} - ${endDateFormatted}`
  return `${startDateFormatted} - ${endDateFormatted} ${endDateYear}`
}
