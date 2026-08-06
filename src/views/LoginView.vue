<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    await auth.login()
    const redirect = (route.query.redirect as string) || '/'
    router.replace(redirect)
  } catch {
    // error already stored in auth.error
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="rp-login">
    <div class="rp-login__content">
      <div class="rp-login__logo">RP</div>
      <h1>RotaPro</h1>
      <p>Controle seus clientes, vendas e cobranças no lugar do caderno.</p>

      <el-button
        type="primary"
        size="large"
        class="rp-login__btn"
        :loading="loading"
        @click="handleLogin"
      >
        Entrar com Google
      </el-button>

      <p v-if="auth.error" class="rp-login__error">{{ auth.error }}</p>
    </div>
  </div>
</template>

<style scoped>
.rp-login {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(180deg, #eaf1fd 0%, var(--rp-bg) 60%);
}
.rp-login__content {
  width: 100%;
  max-width: 360px;
  text-align: center;
}
.rp-login__logo {
  width: 72px;
  height: 72px;
  margin: 0 auto 16px;
  border-radius: 20px;
  background: var(--rp-primary);
  color: #fff;
  font-weight: 700;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.rp-login__content h1 {
  margin: 0 0 8px;
  font-size: 26px;
}
.rp-login__content p {
  color: #6b7280;
  margin-bottom: 32px;
}
.rp-login__btn {
  width: 100%;
}
.rp-login__error {
  color: var(--rp-danger);
  margin-top: 16px;
  font-size: 14px;
}
</style>
