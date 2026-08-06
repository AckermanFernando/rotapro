<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'

interface NominatimResult {
  display_name: string
  lat: string
  lon: string
}

const emit = defineEmits<{
  (e: 'select', payload: { lat: number; lng: number; enderecoFormatado: string }): void
}>()

const query = ref('')
const results = ref<NominatimResult[]>([])
const loading = ref(false)
let debounceTimer: ReturnType<typeof setTimeout> | undefined

async function search() {
  if (query.value.trim().length < 3) {
    results.value = []
    return
  }
  loading.value = true
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=br&q=${encodeURIComponent(
      query.value,
    )}`
    const res = await fetch(url, { headers: { Accept: 'application/json' } })
    results.value = res.ok ? await res.json() : []
  } catch {
    results.value = []
  } finally {
    loading.value = false
  }
}

function onInput() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(search, 450)
}

function pick(result: NominatimResult) {
  emit('select', {
    lat: parseFloat(result.lat),
    lng: parseFloat(result.lon),
    enderecoFormatado: result.display_name,
  })
  query.value = result.display_name
  results.value = []
}
</script>

<template>
  <div class="rp-address-search">
    <el-input
      v-model="query"
      size="large"
      placeholder="Pesquisar endereço..."
      :prefix-icon="Search"
      :loading="loading"
      @input="onInput"
    />
    <ul v-if="results.length" class="rp-address-search__results">
      <li v-for="r in results" :key="r.display_name" @click="pick(r)">
        {{ r.display_name }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.rp-address-search {
  position: relative;
}
.rp-address-search__results {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin: 4px 0 0;
  padding: 4px;
  list-style: none;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  max-height: 220px;
  overflow-y: auto;
  z-index: 20;
}
.rp-address-search__results li {
  padding: 10px 8px;
  font-size: 14px;
  border-radius: 8px;
  cursor: pointer;
}
.rp-address-search__results li:active {
  background: var(--rp-bg);
}
</style>
