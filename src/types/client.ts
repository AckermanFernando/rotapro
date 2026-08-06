/**
 * Domain model for a client (cliente porta a porta).
 * Kept intentionally flat and simple for the MVP.
 * Fields like `saldoEmAberto` are derived/cached values that will be
 * recalculated once the Sales/Billing modules are implemented.
 */
export interface ClientLocation {
  lat: number
  lng: number
  /** Free-text address as typed/selected by the user (from search or reverse geocoding) */
  enderecoFormatado?: string
}

export type ClientPaymentStatus = 'em_dia' | 'proximo_vencimento' | 'inadimplente'

export interface Client {
  id: string
  nome: string
  telefone?: string
  whatsapp?: string
  endereco: string
  cidade?: string
  bairro?: string
  location?: ClientLocation
  fotoResidenciaUrl?: string
  observacoes?: string
  /** Cached status used to color the map marker. Defaults to 'em_dia' until Billing module exists. */
  statusPagamento: ClientPaymentStatus
  /** Cached value used by the dashboard/map until the Billing module is implemented. */
  valorEmAberto: number
  criadoEm: string
  atualizadoEm: string
  /** uid of the vendedor (Firebase Auth) that owns this record */
  ownerId: string
}

export type ClientDraft = Omit<
  Client,
  'id' | 'criadoEm' | 'atualizadoEm' | 'statusPagamento' | 'valorEmAberto' | 'ownerId'
>
