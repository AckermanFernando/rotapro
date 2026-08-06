<script setup lang="ts">
import { computed } from 'vue'
import type { ClientPaymentStatus } from '@/types/client'

const props = defineProps<{ status: ClientPaymentStatus }>()

const labels: Record<ClientPaymentStatus, string> = {
  em_dia: 'Em dia',
  proximo_vencimento: 'Vencimento próximo',
  inadimplente: 'Inadimplente',
}

const label = computed(() => labels[props.status])
</script>

<template>
  <span class="rp-badge" :class="`rp-badge--${status}`">
    <span class="rp-status-dot" :class="`rp-status-dot--${status}`" />
    {{ label }}
  </span>
</template>

<style scoped>
.rp-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: #f1f2f4;
  color: #555;
}
</style>
