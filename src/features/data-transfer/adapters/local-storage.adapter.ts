import type { DataTransferAdapter } from '../types/data-transfer-adapter'
import type { LocalStorage } from '@oleksii-pavlov/storages'

export class LocalStorageDataTransferAdapter<T> implements DataTransferAdapter<T> {
  constructor(private storage: LocalStorage<T>) {}

  async read(): Promise<T | null> {
    const data = this.storage.getValue()
    return data
  }

  write(data: T): void {
    this.storage.setValue(data)
  }
}