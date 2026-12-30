export interface DataTransferAdapter<T> {
  read(): Promise<T | null>
  write(data: T): void
}
