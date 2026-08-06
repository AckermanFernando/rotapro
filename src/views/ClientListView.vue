<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Plus } from '@element-plus/icons-vue'
import { useClientsStore } from '@/stores/clients'
import PageHeader from '@/components/layout/PageHeader.vue'
import ClientCard from '@/components/clients/ClientCard.vue'

const clientsStore = useClientsStore()
const router = useRouter()

onMounted(() => {
  clientsStore.fetchAll()
})
</script>

<template>
  <div class="rp-page">
    <PageHeader title="Clientes">
      <template #actions>
        <el-button circle @click="router.push({ name: 'cliente-novo' })">
          <el-icon><Plus /></el-icon>
        </el-button>
      </template>
    </PageHeader>

    <div class="rp-client-list">
      <el-input
        v-model="clientsStore.searchTerm"
        size="large"
        placeholder="Buscar por nome, cidade ou bairro..."
        :prefix-icon="Search"
        class="rp-client-list__search"
      />

      <el-empty
        v-if="!clientsStore.isLoading && !clientsStore.filteredClients.length"
        description="Nenhum cliente encontrado"
      >
        <el-button type="primary" @click="router.push({ name: 'cliente-novo' })">
          Cadastrar primeiro cliente
        </el-button>
      </el-empty>

      <ClientCard
        v-for="client in clientsStore.filteredClients"
        :key="client.id"
        :client="client"
      />
    </div>
  </div>
</template>

<style scoped>
.rp-client-list {
  padding: 0 16px;
}
.rp-client-list__search {
  margin-bottom: 16px;
}
</style>
