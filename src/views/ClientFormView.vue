<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useClientsStore } from '@/stores/clients'
import type { ClientDraft } from '@/types/client'
import PageHeader from '@/components/layout/PageHeader.vue'
import AddressSearch from '@/components/map/AddressSearch.vue'
import LeafletMap from '@/components/map/LeafletMap.vue'

const props = defineProps<{ id?: string }>()
const router = useRouter()
const clientsStore = useClientsStore()

const isEditing = !!props.id
const saving = ref(false)

const form = reactive<ClientDraft>({
  nome: '',
  telefone: '',
  whatsapp: '',
  endereco: '',
  cidade: '',
  bairro: '',
  location: undefined,
  fotoResidenciaUrl: '',
  observacoes: '',
})

onMounted(async () => {
  if (isEditing && props.id) {
    const existing = await clientsStore.getById(props.id)
    if (existing) {
      Object.assign(form, existing)
    }
  }
})

function onAddressSelect(payload: { lat: number; lng: number; enderecoFormatado: string }) {
  form.location = { lat: payload.lat, lng: payload.lng, enderecoFormatado: payload.enderecoFormatado }
  if (!form.endereco) form.endereco = payload.enderecoFormatado
}

function onMarkerDrag(payload: { lat: number; lng: number }) {
  form.location = { ...form.location, ...payload }
}

function onPhotoChange(file: { raw: File }) {
  const reader = new FileReader()
  reader.onload = () => {
    form.fotoResidenciaUrl = reader.result as string
  }
  reader.readAsDataURL(file.raw)
}

async function handleSubmit() {
  if (!form.nome.trim()) {
    ElMessage.warning('Informe o nome do cliente')
    return
  }
  if (!form.endereco.trim()) {
    ElMessage.warning('Informe o endereço do cliente')
    return
  }
  saving.value = true
  try {
    if (isEditing && props.id) {
      await clientsStore.update(props.id, form)
      ElMessage.success('Cliente atualizado')
      router.push({ name: 'cliente-detalhe', params: { id: props.id } })
    } else {
      const created = await clientsStore.create(form)
      ElMessage.success('Cliente cadastrado')
      router.push({ name: 'cliente-detalhe', params: { id: created.id } })
    }
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="rp-page">
    <PageHeader :title="isEditing ? 'Editar cliente' : 'Novo cliente'" back />

    <el-form class="rp-client-form" label-position="top" @submit.prevent="handleSubmit">
      <el-form-item label="Nome">
        <el-input v-model="form.nome" size="large" placeholder="Nome completo" />
      </el-form-item>

      <el-form-item label="Telefone">
        <el-input v-model="form.telefone" size="large" placeholder="(00) 00000-0000" />
      </el-form-item>

      <el-form-item label="WhatsApp">
        <el-input v-model="form.whatsapp" size="large" placeholder="(00) 00000-0000" />
      </el-form-item>

      <el-form-item label="Endereço">
        <AddressSearch @select="onAddressSelect" />
      </el-form-item>

      <el-form-item label="Endereço completo">
        <el-input
          v-model="form.endereco"
          size="large"
          type="textarea"
          :rows="2"
          placeholder="Rua, número, complemento"
        />
      </el-form-item>

      <div class="rp-client-form__row">
        <el-form-item label="Bairro" class="rp-client-form__col">
          <el-input v-model="form.bairro" size="large" />
        </el-form-item>
        <el-form-item label="Cidade" class="rp-client-form__col">
          <el-input v-model="form.cidade" size="large" />
        </el-form-item>
      </div>

      <el-form-item label="Localização no mapa (arraste ou toque para ajustar)">
        <LeafletMap
          :lat="form.location?.lat"
          :lng="form.location?.lng"
          editable
          @update:position="onMarkerDrag"
        />
      </el-form-item>

      <el-form-item label="Foto da residência (opcional)">
        <el-upload
          :auto-upload="false"
          :show-file-list="false"
          accept="image/*"
          @change="onPhotoChange"
        >
          <img v-if="form.fotoResidenciaUrl" :src="form.fotoResidenciaUrl" class="rp-client-form__photo" />
          <el-button v-else>Adicionar foto</el-button>
        </el-upload>
      </el-form-item>

      <el-form-item label="Observações">
        <el-input
          v-model="form.observacoes"
          type="textarea"
          :rows="3"
          placeholder='Ex: "Prefere pagar sexta", "Cachorro bravo"...'
        />
      </el-form-item>

      <el-button
        type="primary"
        size="large"
        native-type="submit"
        class="rp-client-form__submit"
        :loading="saving"
      >
        {{ isEditing ? 'Salvar alterações' : 'Cadastrar cliente' }}
      </el-button>
    </el-form>
  </div>
</template>

<style scoped>
.rp-client-form {
  padding: 0 16px;
}
.rp-client-form__row {
  display: flex;
  gap: 12px;
}
.rp-client-form__col {
  flex: 1;
}
.rp-client-form__photo {
  width: 96px;
  height: 96px;
  object-fit: cover;
  border-radius: 12px;
}
.rp-client-form__submit {
  width: 100%;
  margin-top: 8px;
}
</style>
