import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { DEFAULT_CHART_HEIGHT, DEFAULT_TREND_LINE_DASH_ARRAY, DEFAULT_TREND_LINE_POLYNOMIAL_ORDER } from '../../constants'
import { borderColor, mutedColor, primaryColor, textColor } from '@/app/theme'
import { getAdjustedTicks, getBalancedTicksIndexes } from '../../utils/get-adjusted-ticks'
import { getOptimalDataDomainFromSample } from '../../utils/get-optimal-data-domain'
import { polynomialTrendLine } from '@/shared/utils/math'
import type { DataDomain } from '../../types/data-domain'
import type { DataItem } from '../../types/data-item'
import styles from './LineChartSetup.module.css'

interface LineChartSetupProps {
  data: DataItem[]

  ticksIndexes?: number[]
  dataDomain?: DataDomain
  optimalDataDomain?: boolean

  displayXAxis?: boolean
  displayYAxis?: boolean

  displayHorizontalLines?: boolean
  displayVerticalLines?: boolean

  horizontalReference?: number
  displayHorizontalReferenceLine?: boolean

  displayTrendLine?: boolean

  tooltipColor?: string
  displayValueKey?: string
  valueFormatter?: (value: number) => string

  height?: number
  color?: string
}

export function LineChartSetup({
  data,

  dataDomain,
  ticksIndexes = getBalancedTicksIndexes(data.length),
  optimalDataDomain,

  displayXAxis = false,
  displayYAxis = false,

  displayHorizontalLines = false,
  displayVerticalLines = false,

  displayHorizontalReferenceLine = true,
  horizontalReference = 0,

  displayTrendLine,

  tooltipColor = textColor,
  displayValueKey,
  valueFormatter,

  height = DEFAULT_CHART_HEIGHT,
  color = primaryColor,
}: LineChartSetupProps) {
  const ticks = getAdjustedTicks(data.map(data => data.label), ticksIndexes)
  const domain = optimalDataDomain ? getOptimalDataDomainFromSample(data) : dataDomain

  const trendValues = polynomialTrendLine(data.map(item => item.value), DEFAULT_TREND_LINE_POLYNOMIAL_ORDER)
  const chartData = data.map((item, index) => ({ ...item, trend: trendValues[index] }))

  return (
    <ResponsiveContainer height={height}>
      <LineChart
        className={styles.LineChartSetup}
        data={chartData}

        margin={{ left: -15, top: 5 }}
        height={height}
        responsive
      >
        <XAxis
          dataKey={'label'}
          ticks={ticks}
          hide={!displayXAxis}
        />

        <YAxis
          domain={domain}
          hide={!displayYAxis}
        />

        {displayHorizontalReferenceLine ? (
          <ReferenceLine y={horizontalReference} />
        ) : null}

        {displayTrendLine ? (
          <Line
            type="monotone"
            dataKey={'trend'}
            stroke={mutedColor}
            strokeDasharray={DEFAULT_TREND_LINE_DASH_ARRAY}
            dot={false}
            activeDot={false}
            tooltipType="none"
          />
        ) : null}

        <Line
          dataKey={'value'}
          stroke={color}
          name={displayValueKey}
          dot={false}
        />

        <Tooltip
          contentStyle={{ color: tooltipColor, borderRadius: 10 }}
          labelStyle={{ fontWeight: 500 }}
          cursor={{ opacity: 0.3 }}
          itemStyle={{ color: tooltipColor }}
          formatter={valueFormatter}
        />

        <CartesianGrid
          horizontal={displayHorizontalLines}
          vertical={displayVerticalLines}
          stroke={borderColor}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
