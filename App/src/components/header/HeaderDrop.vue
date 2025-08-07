<template>
  <div>
    <div class="navbar__body nav-menu-mobile">
      <ul class="navbar-nav me-auto">
        <li class="nav-item" v-for="item in navItems" :key="item.name">
          <router-link
            class="nav-link text-center"
            :to="{ name: item.route }"
            :class="{ active: $route.name === item.route }"
            @click="handleClose()"
          >
            <i :class="item.icon"></i>
            <span>{{ item.label }}</span>
          </router-link>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
defineProps({
  handleClose: {
    type: Function
  }
})

const navItems = [
  { name: 'home', label: 'Trang chủ', icon: 'fas fa-home', route: 'home' },
  { name: 'about-us', label: 'Giới thiệu', icon: 'fas fa-info-circle', route: 'about-us' },
  { name: 'my-book', label: 'Sách của tôi', icon: 'fas fa-book-reader', route: 'my-book' },
  { name: 'books', label: 'Sách', icon: 'fas fa-book', route: 'books' }
]
</script>

<style scoped>
.nav-menu-mobile {
  background: linear-gradient(to bottom, #6dd5fa, #2980b9);
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
}

.navbar-nav {
  padding: 0;
  margin: 0;
}

.nav-item {
  margin-bottom: 0.5rem;
  border-radius: 10px;
  transition: transform 0.2s ease;
}

.nav-item:hover {
  transform: scale(1.02);
}

.nav-link {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  color: white;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.3s;
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

.nav-link i {
  font-size: 16px;
}

.active {
  background-color: rgba(255, 255, 255, 0.35);
  font-weight: bold;
}
</style>