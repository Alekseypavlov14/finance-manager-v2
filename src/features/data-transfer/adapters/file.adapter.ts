import type { DataTransferAdapter } from '../types/data-transfer-adapter'

export class FileDataTransferAdapter<T> implements DataTransferAdapter<T> {
  constructor(private readonly filename: string) {}

  async read(): Promise<T | null> {
    return new Promise((resolve) => {
      const input = document.createElement('input')
      input.accept = '.json,application/json'
      input.type = 'file'

      input.onchange = async () => {
        try {
          const file = input.files?.[0]
          if (!file) return resolve(null)

          const data = JSON.parse(await file.text()) as T
          return resolve(data)
        } catch (error) {
          resolve(null)
        }
      }

      input.click()
    })
  }

  write(data: T): void {
    try {
      const json = JSON.stringify(data, null, 2)
      const blob = new Blob([json], { type: 'application/json' })
  
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
  
      link.href = url
      link.download = this.filename
      link.click()
  
      URL.revokeObjectURL(url)
      link.remove()
    } catch {}
  }
}