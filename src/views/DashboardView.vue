<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useClientsStore } from '@/stores/clients'
import { formatCurrency } from '@/utils/currency'
import PageHeader from '@/components/layout/PageHeader.vue'

const auth = useAuthStore()
const clientsStore = useClientsStore()
const router = useRouter()

onMounted(() => {
  clientsStore.fetchAll()
})
</script>

<template>
  <div class="rp-page">
    <PageHeader title="Início">
      <template #actions>
        <el-avatar :size="32" :src="auth.user?.fotoUrl">
          {{ auth.user?.nome?.charAt(0) }}
        </el-avatar>
      </template>
    </PageHeader>

    <div class="rp-dashboard">
      <p class="rp-dashboard__greeting">Olá, {{ auth.user?.nome?.split(' ')[0] }} 👋</p>

      <div class="rp-dashboard__grid">
        <div class="rp-card rp-stat" @click="router.push({ name: 'clientes' })">
          <span class="rp-stat__label">Clientes cadastrados</span>
          <strong class="rp-stat__value">{{ clientsStore.totalClientes }}</strong>
        </div>

        <div class="rp-card rp-stat">
          <span class="rp-stat__label">Vendas do mês</span>
          <strong class="rp-stat__value">{{ formatCurrency(0) }}</strong>
          <span class="rp-stat__hint">Módulo de vendas em breve</span>
        </div>

        <div class="rp-card rp-stat">
          <span class="rp-stat__label">Valor em aberto</span>
          <strong class="rp-stat__value">{{ formatCurrency(clientsStore.valorTotalEmAberto) }}</strong>
        </div>

        <div class="rp-card rp-stat rp-stat--danger">
          <span class="rp-stat__label">Clientes inadimplentes</span>
          <strong class="rp-stat__value">{{ clientsStore.clientesInadimplentes }}</strong>
        </div>
      </div>

      <el-button
        type="primary"
        size="large"
        class="rp-dashboard__cta"
        @click="router.push({ name: 'cliente-novo' })"
      >
        + Cadastrar cliente
      </el-button>
    </div>
  </div>
</template>

<style scoped>
.rp-dashboard {
  padding: 0 16px;
}
.rp-dashboard__greeting {
  color: #6b7280;
  margin: 0 0 16px;
}
.rp-dashboard__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.rp-stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
}
.rp-stat__label {
  font-size: 13px;
  color: #8a8f98;
}
.rp-stat__value {
  font-size: 22px;
}
.rp-stat__hint {
  font-size: 11px;
  color: #b4b8c0;
}
.rp-stat--danger .rp-stat__value {
  color: var(--rp-danger);
}
.rp-dashboard__cta {
  width: 100%;
  margin-top: 20px;
}
</style>
