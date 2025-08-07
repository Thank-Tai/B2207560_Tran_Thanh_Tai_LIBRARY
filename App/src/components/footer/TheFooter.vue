<template>
  <div class="footer-container">
    <hr />
    <footer class="footer py-4 mt-4 text-white">
      <div class="footer-section social-links text-center mb-3">
        <ul class="nav justify-content-center flex-wrap gap-2">
          <li
            class="nav-item"
            v-for="(nav, index) in navFooter"
            :key="index"
          >
            <a
              :href="nav.link"
              target="_blank"
              class="nav-link px-3 py-1 d-inline-block"
              :title="nav.name"
            >
              {{ nav.icon }} {{ nav.name }}
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-section address text-center mb-3">
        <a
          :href="contentAddress.link"
          target="_blank"
          class="address-link d-block"
        >
          📍 {{ contentAddress.name }}
        </a>
        <p class="author mt-2">✉️ {{ contentAuthor.name }}</p>
      </div>

      <div class="footer-section copyright text-center">
        <p class="mb-0">{{ contentFooter }}</p>
      </div>
    </footer>
  </div>
</template>

<script>
import { reactive, ref } from 'vue'
export default {
  setup() {
    const navFooter = reactive([
      { name: 'Facebook', link: 'https://www.facebook.com/?locale=vi_VN', icon: '📘' },
      { name: 'TikTok', link: 'https://www.tiktok.com/vi-VN/', icon: '🎵' },
      { name: 'YouTube', link: 'https://www.youtube.com/', icon: '▶️' },
      { name: 'Twitter', link: 'https://x.com/', icon: '🐦' },
      { name: 'Email', link: 'mailto:taib2207560@student.ctu.edu.vn', icon: '✉️' },
      { name: 'Tel', link: 'tel:0776558070', icon: '📞' }
    ])

    const contentAddress = reactive({
      name: 'Đại Học Cần Thơ, Khu II, Đ. 3 Tháng 2, Xuân Khánh, Ninh Kiều, Cần Thơ, Việt Nam',
      link: 'https://www.google.com/maps/place/...'
    })

    const contentAuthor = reactive({
      name: 'taib2207560@student.ctu.edu.vn'
    })

    const contentFooter = ref('© 2025 Infinity Reads, Inc.')

    return {
      navFooter,
      contentAddress,
      contentAuthor,
      contentFooter
    }
  }
}
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #334762, #80949f);
  border-radius: 16px;
  padding: 2rem;
  color: #f1faee;
  font-family: 'Segoe UI', sans-serif;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.25);
}

.nav-link {
  color: #f1faee;
  font-weight: 600;
  border-radius: 20px;
  padding: 6px 12px;
  background-color: rgba(255, 255, 255, 0.1);
  margin: 4px;
  display: inline-block;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background-color: #f1faee;
  color: #1d3557;
  transform: translateY(-2px);
}

.address-link {
  color: #f1faee;
  font-size: 15px;
  font-weight: 500;
  display: inline-block;
  margin-top: 10px;
  transition: color 0.3s;
}

.address-link:hover {
  color: #ffd700;
  text-decoration: underline;
}

.author {
  font-size: 14px;
  color: #a8dadc;
  margin-top: 4px;
}

.footer-section {
  margin-bottom: 1rem;
}

@media (max-width: 576px) {
  .footer {
    font-size: 13px;
    padding: 1.5rem;
  }

  .nav-link {
    font-size: 13px;
    padding: 4px 10px;
  }

  .address-link {
    font-size: 13px;
  }
}
</style>