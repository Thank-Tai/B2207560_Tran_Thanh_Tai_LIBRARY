<template>
  <div class="navbar__body header__body">
    <ul class="navbar-nav me-auto nav-menu">
      <li class="nav-item" v-for="item in navItems" :key="item.name">
        <router-link
          class="nav-link"
          :to="{ name: item.route }"
          :class="{ active: $route.name === item.route }"
        >
          <i :class="item.icon"></i>
          <span>{{ item.label }}</span>
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
const navItems = [
  { name: 'home', label: 'Trang chủ', icon: 'fas fa-home', route: 'home' },
  { name: 'about-us', label: 'Giới thiệu', icon: 'fas fa-info-circle', route: 'about-us' },
  { name: 'my-book', label: 'Sách của tôi', icon: 'fas fa-book-reader', route: 'my-book' },
  { name: 'books', label: 'Sách', icon: 'fas fa-book', route: 'books' }
]
</script>

<style scoped>
.header__body {
  background: linear-gradient(to right, #1d27d8d7, #7674cb);
  padding: 0.5rem 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 0.5rem 0;
}

.nav-menu {
  display: flex;
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item {
  border-radius: 10px;
  transition: all 0.3s ease;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border-radius: 10px;
  color: white;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.3s;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.nav-link i {
  font-size: 16px;
}

.active {
  background-color: rgba(255, 255, 255, 0.3);
  font-weight: bold;
}

@media (max-width: 992px) {
  .header__body {
    display: none;
  }
}
</style>
