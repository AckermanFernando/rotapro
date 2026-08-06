<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Client } from '@/types/client'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{ client: Client }>()
const router = useRouter()

function open() {
  router.push({ name: 'cliente-detalhe', params: { id: props.client.id } })
}
</script>

<template>
  <div class="rp-card rp-client-card" @click="open">
    <div class="rp-client-card__main">
      <strong>{{ client.nome }}</strong>
      <span class="rp-client-card__address">{{ client.endereco }}</span>
    </div>
    <StatusBadge :status="client.statusPagamento" />
  </div>
</template>

<style scoped>
.rp-client-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}
.rp-client-card__main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.rp-client-card__main strong {
  font-size: 15px;
}
.rp-client-card__address {
  font-size: 13px;
  color: #8a8f98;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
