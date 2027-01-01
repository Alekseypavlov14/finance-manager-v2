export function sum(values: number[]) {
  return values.reduce((total, current) => total + current, 0)
}

export function average(values: number[]) {
  if (!values.length) return 0
  return sum(values) / values.length
}

export function clamp(min: number, value: number, max: number) {
  if (value >= max) return max
  if (value <= min) return min
  return value
}

export function round(value: number, step: number = 1) {
  return Math.round(value / step) * step
}

export function ceil(value: number, step: number = 1) {
  return Math.ceil(value / step) * step
}

export function floor(value: number, step: number = 1) {
  return Math.floor(value / step) * step
}

export function polynomialTrendLine(data: number[], order: number) {
  const size = Math.min(order + 1, data.length)
  const xs = data.map((_, i) => (data.length > 1 ? (2 * i) / (data.length - 1) - 1 : 0))

  const matrix = Array.from({ length: size }, (_, row) => [
    ...Array.from({ length: size }, (_, col) =>
      xs.reduce((sum, x) => sum + x ** (row + col), 0)
    ),
    xs.reduce((sum, x, i) => sum + data[i] * x ** row, 0),
  ])

  for (let p = 0; p < size; p++) {
    for (let row = 0; row < size; row++) {
      if (row === p) continue
      const factor = matrix[row][p] / matrix[p][p]
      for (let col = p; col <= size; col++) {
        matrix[row][col] -= factor * matrix[p][col]
      }
    }
  }

  const coefficients = matrix.map((row, i) => row[size] / row[i])
  return data.map((_, i) => coefficients.reduce((sum, c, power) => sum + c * xs[i] ** power, 0))
}
