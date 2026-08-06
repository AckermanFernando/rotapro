import type { Repository } from './types'

/**
 * Simple browser LocalStorage repository. Data lives on the device only.
 * Good enough for the MVP (single vendedor, single device). Every record
 * carries an `ownerId` (Firebase uid) so future multi-device sync / a real
 * backend can be introduced without changing the data shape.
 */
export class LocalStorageRepository<T extends { id: string; ownerId?: string }>
  implements Repository<T>
{
  constructor(private readonly namespace: string) {}

  private readAll(): T[] {
    try {
      const raw = localStorage.getItem(this.namespace)
      return raw ? (JSON.parse(raw) as T[]) : []
    } catch {
      return []
    }
  }

  private writeAll(items: T[]): void {
    localStorage.setItem(this.namespace, JSON.stringify(items))
  }

  async list(ownerId: string): Promise<T[]> {
    return this.readAll().filter((item) => item.ownerId === ownerId)
  }

  async get(id: string): Promise<T | undefined> {
    return this.readAll().find((item) => item.id === id)
  }

  async create(item: T): Promise<T> {
    const all = this.readAll()
    all.push(item)
    this.writeAll(all)
    return item
  }

  async update(id: string, patch: Partial<T>): Promise<T | undefined> {
    const all = this.readAll()
    const index = all.findIndex((item) => item.id === id)
    if (index === -1) return undefined
    all[index] = { ...all[index], ...patch }
    this.writeAll(all)
    return all[index]
  }

  async remove(id: string): Promise<void> {
    const all = this.readAll().filter((item) => item.id !== id)
    this.writeAll(all)
  }
}
