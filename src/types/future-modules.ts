/**
 * These types describe modules that are OUT OF SCOPE for the MVP
 * (Produtos, Vendas, Cobrancas, Relatorios) but are defined now so the
 * architecture (stores/services/repositories) can be extended without
 * breaking changes later. Do not build UI for these in the MVP.
 */

export interface Product {
  id: string
  nome: string
  categoria: string
  precoVenda: number
  ownerId: string
}

export type PaymentMethod = 'a_vista' | 'fiado'

export interface SaleItem {
  productId: string
  quantidade: number
  valorUnitario: number
}

export interface Sale {
  id: string
  clientId: string
  itens: SaleItem[]
  valorTotal: number
  formaPagamento: PaymentMethod
  parcelas?: number
  criadoEm: string
  ownerId: string
}

export type BillingStatus = 'pendente' | 'pago' | 'atrasado'

export interface Billing {
  id: string
  clientId: string
  saleId: string
  valor: number
  vencimento: string
  status: BillingStatus
  pagoEm?: string
  ownerId: string
}
