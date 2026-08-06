import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Client, ClientDraft } from '@/types/client'
import { clientRepository } from '@/services/storage/clientRepository'
import { useAuthStore } from '@/stores/auth'

export const useClientsStore = defineStore('clients', () => {
  const clients = ref<Client[]>([])
  const isLoading = ref(false)
  const searchTerm = ref('')

  const filteredClients = computed(() => {
    const term = searchTerm.value.trim().toLowerCase()
    if (!term) return clients.value
    return clients.value.filter((client) =>
      [client.nome, client.cidade, client.bairro]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(term)),
    )
  })

  const totalClientes = computed(() => clients.value.length)
  const clientesInadimplentes = computed(
    () => clients.value.filter((c) => c.statusPagamento === 'inadimplente').length,
  )
  const valorTotalEmAberto = computed(() =>
    clients.value.reduce((sum, c) => sum + (c.valorEmAberto || 0), 0),
  )

  async function fetchAll() {
    const auth = useAuthStore()
    if (!auth.user) return
    isLoading.value = true
    try {
      clients.value = await clientRepository.list(auth.user.uid)
    } finally {
      isLoading.value = false
    }
  }

  async function getById(id: string) {
    return clientRepository.get(id)
  }

  async function create(draft: ClientDraft) {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Usuário não autenticado')
    const now = new Date().toISOString()
    const client: Client = {
      ...draft,
      id: crypto.randomUUID(),
      statusPagamento: 'em_dia',
      valorEmAberto: 0,
      criadoEm: now,
      atualizadoEm: now,
      ownerId: auth.user.uid,
    }
    await clientRepository.create(client)
    clients.value.push(client)
    return client
  }

  async function update(id: string, patch: Partial<ClientDraft>) {
    const updated = await clientRepository.update(id, {
      ...patch,
      atualizadoEm: new Date().toISOString(),
    })
    if (updated) {
      const index = clients.value.findIndex((c) => c.id === id)
      if (index !== -1) clients.value[index] = updated
    }
    return updated
  }

  async function remove(id: string) {
    await clientRepository.remove(id)
    clients.value = clients.value.filter((c) => c.id !== id)
  }

  return {
    clients,
    isLoading,
    searchTerm,
    filteredClients,
    totalClientes,
    clientesInadimplentes,
    valorTotalEmAberto,
    fetchAll,
    getById,
    create,
    update,
    remove,
  }
})
