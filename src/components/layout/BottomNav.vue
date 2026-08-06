<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { House, User, Plus } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

const items = [
  { name: 'dashboard', label: 'Início', icon: House },
  { name: 'clientes', label: 'Clientes', icon: User },
  { name: 'cliente-novo', label: 'Novo', icon: Plus },
]

function go(name: string) {
  router.push({ name })
}

function isActive(name: string) {
  return route.name === name
}
</script>

<template>
  <nav class="rp-bottom-nav">
    <button
      v-for="item in items"
      :key="item.name"
      class="rp-bottom-nav__item"
      :class="{ 'is-active': isActive(item.name) }"
      @click="go(item.name)"
    >
      <el-icon :size="22"><component :is="item.icon" /></el-icon>
      <span>{{ item.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.rp-bottom-nav {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  background: #fff;
  border-top: 1px solid #eaecef;
  padding: 6px 8px calc(env(safe-area-inset-bottom, 0px) + 6px);
  z-index: 50;
}
.rp-bottom-nav__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: none;
  border: none;
  padding: 8px 0;
  font-size: 12px;
  color: #8a8f98;
  border-radius: 10px;
}
.rp-bottom-nav__item.is-active {
  color: var(--rp-primary);
  background: rgba(26, 115, 232, 0.08);
}
</style>
