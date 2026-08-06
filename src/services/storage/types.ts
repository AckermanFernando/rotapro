/**
 * Generic repository contract. The MVP ships a LocalStorage implementation
 * (see localStorageRepository.ts) since there is no backend yet.
 *
 * When a real backend/API or Firestore is introduced, create a new class
 * implementing this same interface (e.g. FirestoreRepository<T>) and swap it
 * in the relevant service factory (see clientRepository.ts). Stores/components
 * never talk to LocalStorage directly, so the swap is transparent to the UI.
 */
export interface Repository<T extends { id: string }> {
  list(ownerId: string): Promise<T[]>
  get(id: string): Promise<T | undefined>
  create(item: T): Promise<T>
  update(id: string, patch: Partial<T>): Promise<T | undefined>
  remove(id: string): Promise<void>
}
