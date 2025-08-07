<template>
  <div class="container-fluid the__header px-3 py-2">
    <nav class="navbar-wrap navbar navbar-expand-lg custom__header">
      <div class="d-flex align-items-center justify-content-between w-100 flex-wrap gap-2">
        <header-search class="flex-grow-1 me-2"></header-search>
        <header-body class="me-2"></header-body>
        <div class="navbar-right d-flex align-items-center">
          <header-profile v-if="userLogin" />
          <header-login v-else />
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup>
import HeaderSearch from './HeaderSearch.vue'
import HeaderBody from './HeaderBody.vue'
import HeaderLogin from './HeaderLogin.vue'
import HeaderProfile from './HeaderProfile.vue'
import { onMounted, ref } from 'vue'
import { useUserStore } from '../../stores/user.store'

const userStore = useUserStore()
const userLogin = ref(null)
onMounted(async () => {
  userLogin.value = await userStore.fetchUser(true)
})
</script>

<style scoped>
.the__header {
  background: linear-gradient(135deg, #334762, #80949f); 
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 0.5rem 0;
}

.custom__header {
  padding: 0.5rem 1rem;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.btn-header-bar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: #ebedf2;
  transition: all 0.5s;
}

.btn-search-header {
  border: 1px solid #ebedf2;
}

.input-search-header:hover,
.btn-header-bar:hover {
  border: 1px solid #000;
}

/* Responsive */
@media (max-width: 992px) {
  .the__header {
    border-radius: 0;
    box-shadow: none;
  }
}
</style>
