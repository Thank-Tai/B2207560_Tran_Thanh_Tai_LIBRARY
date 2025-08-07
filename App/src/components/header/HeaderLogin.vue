<template>
  <ul class="navbar-nav auth-links">
    <li class="nav-item">
      <router-link
        class="nav-link"
        :to="{ name: 'login' }"
      >
        <i class="fas fa-sign-in-alt"></i>
        <span>Đăng nhập</span>
      </router-link>
    </li>
    <li class="nav-item">
      <router-link
        class="nav-link"
        :to="{ name: 'signup' }"
      >
        <i class="fas fa-user-plus"></i>
        <span>Đăng ký</span>
      </router-link>
    </li>
  </ul>

  <Teleport to="#app">
    <right-modal :isOpen="isOpenModel" :handleCloseModal="handleCloseModal" />
  </Teleport>
</template>

<script setup>
import { useAuthStore } from '../../stores/auth.store'
import { computed, getCurrentInstance, ref } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const { proxy } = getCurrentInstance()
const router = useRouter()

const isOpenModel = ref(false)

function handleSignOut() {
  authStore.logOutAction()
  proxy.$toast.add({
    severity: 'contrast',
    group: 'br',
    summary: 'Success',
    detail: 'Đăng xuất thành công',
    life: 3000
  })
  router.push('/login')
}

function handleOpenModal() {
  isOpenModel.value = true
}

function handleCloseModal() {
  isOpenModel.value = false
}
</script>

<style scoped>
.auth-links {
  display: flex;
  gap: 0.75rem;
  padding: 0.5rem 1rem;
  background: linear-gradient(to right, #1d27d8d7, #7674cb);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.nav-item {
  list-style: none;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  color: #fff;
  border-radius: 10px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: scale(1.05);
}

.nav-link i {
  font-size: 16px;
}
</style>
