<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { Edit, Delete } from '@element-plus/icons-vue'
import { useClientsStore } from '@/stores/clients'
import type { Client } from '@/types/client'
import { formatCurrency } from '@/utils/currency'
import PageHeader from '@/components/layout/PageHeader.vue'
import LeafletMap from '@/components/map/LeafletMap.vue'
import StatusBadge from '@/components/clients/StatusBadge.vue'

const props = defineProps<{ id: string }>()
const router = useRouter()
const clientsStore = useClientsStore()
const client = ref<Client | null>(null)

onMounted(async () => {
  client.value = (await clientsStore.getById(props.id)) ?? null
})

function callWhatsapp() {
  if (!client.value?.whatsapp) return
  const digits = client.value.whatsapp.replace(/\D/g, '')
  window.open(`https://wa.me/55${digits}`, '_blank')
}

async function handleDelete() {
  if (!client.value) return
  await ElMessageBox.confirm('Excluir este cliente? Essa ação não pode ser desfeita.', 'Confirmar', {
    confirmButtonText: 'Excluir',
    cancelButtonText: 'Cancelar',
    type: 'warning',
  })
  await clientsStore.remove(client.value.id)
  ElMessage.success('Cliente excluído')
  router.push({ name: 'clientes' })
}
</script>

<template>
  <div class="rp-page" v-if="client">
    <PageHeader :title="client.nome" back>
      <template #actions>
        <el-button circle @click="router.push({ name: 'cliente-editar', params: { id: client.id } })">
          <el-icon><Edit /></el-icon>
        </el-button>
        <el-button circle @click="handleDelete">
          <el-icon><Delete /></el-icon>
        </el-button>
      </template>
    </PageHeader>

    <div class="rp-client-detail">
      <div class="rp-card rp-client-detail__summary">
        <StatusBadge :status="client.statusPagamento" />
        <span class="rp-client-detail__balance">{{ formatCurrency(client.valorEmAberto) }} em aberto</span>
      </div>

      <div class="rp-card">
        <h3>Dados</h3>
        <p v-if="client.telefone"><strong>Telefone:</strong> {{ client.telefone }}</p>
        <p v-if="client.whatsapp"><strong>WhatsApp:</strong> {{ client.whatsapp }}</p>
        <p><strong>Endereço:</strong> {{ client.endereco }}</p>
        <p v-if="client.bairro || client.cidade">
          <strong>Bairro/Cidade:</strong> {{ [client.bairro, client.cidade].filter(Boolean).join(' - ') }}
        </p>
        <p v-if="client.observacoes"><strong>Observações:</strong> {{ client.observacoes }}</p>
        <el-button v-if="client.whatsapp" type="success" class="rp-client-detail__whatsapp" @click="callWhatsapp">
          Chamar no WhatsApp
        </el-button>
      </div>

      <div v-if="client.fotoResidenciaUrl" class="rp-card">
        <h3>Foto da residência</h3>
        <img :src="client.fotoResidenciaUrl" class="rp-client-detail__photo" />
      </div>

      <div v-if="client.location" class="rp-card">
        <h3>Localização</h3>
        <LeafletMap :lat="client.location.lat" :lng="client.location.lng" />
      </div>

      <div class="rp-card">
        <h3>Histórico de vendas</h3>
        <el-empty description="Nenhuma venda registrada ainda" :image-size="60" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.rp-client-detail {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.rp-client-detail__summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.rp-client-detail__balance {
  font-weight: 700;
}
.rp-client-detail h3 {
  margin: 0 0 10px;
  font-size: 15px;
}
.rp-client-detail p {
  margin: 6px 0;
  font-size: 14px;
}
.rp-client-detail__whatsapp {
  margin-top: 10px;
  width: 100%;
}
.rp-client-detail__photo {
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
  max-height: 220px;
}
</style>
