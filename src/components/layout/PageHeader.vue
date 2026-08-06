<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'

withDefaults(
  defineProps<{
    title: string
    back?: boolean
  }>(),
  { back: false },
)

const router = useRouter()
</script>

<template>
  <header class="rp-header">
    <el-button v-if="back" class="rp-header__back" text @click="router.back()">
      <el-icon :size="20"><ArrowLeft /></el-icon>
    </el-button>
    <h1>{{ title }}</h1>
    <div class="rp-header__actions">
      <slot name="actions" />
    </div>
  </header>
</template>

<style scoped>
.rp-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  position: sticky;
  top: 0;
  background: var(--rp-bg);
  z-index: 10;
}
.rp-header h1 {
  font-size: 20px;
  margin: 0;
  flex: 1;
}
.rp-header__back {
  padding: 4px;
}
</style>
