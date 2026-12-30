import type { DataTransferAdapter } from '../types/data-transfer-adapter'

export interface IDataTransferPipeline<T> {
  importData(): Promise<T | null>
  exportData(): Promise<T | null>

  updateInternalAdapter(internal: DataTransferAdapter<T>): void
  updateExternalAdapter(external: DataTransferAdapter<T>): void
}

export class DataTransferPipeline<T> implements IDataTransferPipeline<T> {
  constructor(
    private internal: DataTransferAdapter<T>,
    private external: DataTransferAdapter<T>
  ) {}
  
  async importData(): Promise<T | null> {
    const data = await this.external.read()
    if (data === null) return null

    this.internal.write(data)
    return data
  }
  
  async exportData(): Promise<T | null> {
    const data = await this.internal.read()
    if (data === null) return null

    this.external.write(data)
    return data
  }

  updateInternalAdapter(internal: DataTransferAdapter<T>): void {
    this.internal = internal
  }
  updateExternalAdapter(external: DataTransferAdapter<T>): void {
    this.external = external
  }
}
