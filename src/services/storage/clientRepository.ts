import type { Client } from '@/types/client'
import { LocalStorageRepository } from './localStorageRepository'
import type { Repository } from './types'

/**
 * Single source of truth for how Client data is persisted.
 * Swap the implementation here (e.g. FirestoreRepository) when a real
 * backend is introduced — nothing else in the app needs to change.
 */
export const clientRepository: Repository<Client> = new LocalStorageRepository<Client>(
  'rotapro:clients',
)
