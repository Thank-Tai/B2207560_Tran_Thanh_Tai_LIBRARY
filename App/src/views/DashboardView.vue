<script setup>
import Toast from 'primevue/toast'
import TheSidebar from '../components/sidebar/TheSidebar.vue'
import DashboardHeader from '../components/header/DashboardHeader.vue'

import { useAdminStore } from '../stores/admin.store'
import { onMounted } from 'vue'

const adminStore = useAdminStore()

onMounted(async () => {
  await adminStore.fetchAdmin()
})
</script>

<template>
  <div class="app" id="app">
    <div class="app d-flex h-100">
      <the-sidebar class="the__sidebar"></the-sidebar>
      <div class="main w-100">
        <dashboard-header class="the__header"></dashboard-header>
        <div class="the__main">
          <router-view></router-view>
        </div>
      </div>
    </div>
  </div>

  <!-- <Toast /> -->
  <Toast position="top-right" group="tr" />
  <Toast position="bottom-right" group="br" />
</template>

<style scoped>
/* Layout chung */
.app {
  height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #f8f9fa, #e3f2fd); /* Sáng + nhẹ */
  color: #333;
}

/* Sidebar - gradient nổi bật hơn */
.the__sidebar {
  position: fixed;
  z-index: 10;
  top: 0;
  bottom: 0;
  left: 0;
  width: 260px;
  background: linear-gradient(180deg, #6a11cb, #2575fc); /* tím → xanh dương */
  color: white;
  transition: all 0.3s;
  box-shadow: 3px 0 10px rgba(0, 0, 0, 0.2);
}

.the__sidebar:hover {
  background: linear-gradient(180deg, #7b1fa2, #1e88e5); /* đậm hơn khi hover */
}

/* Header - sáng nổi bật + bóng đổ */
.the__header {
  position: fixed;
  z-index: 9;
  left: 260px;
  right: 0;
  height: 60px;
  background: linear-gradient(to right, #42a5f5, #478ed1); /* xanh gradient */
  color: white;
  display: flex;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
  font-size: 1.2rem;
  font-weight: bold;
}

/* Main content - nền dịu mắt + glow nhẹ */
.the__main {
  margin-left: 260px;
  margin-top: 60px;
  padding: 24px;
  min-height: calc(100vh - 60px);
  background: #ffffff;
  border-top-left-radius: 24px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
  overflow-y: auto;
}

/* Toast styles - đậm đà hơn */
.p-toast {
  font-size: 0.95rem;
  border-radius: 8px;
}

.p-toast-message {
  background: #673ab7 !important;
  color: white !important;
  border-left: 5px solid #311b92 !important;
}

/* Responsive layout */
@media (max-width: 992px) {
  .the__sidebar {
    left: -260px;
  }

  .the__main {
    margin-left: 0;
  }

  .the__header {
    left: 0;
  }
}
</style>
