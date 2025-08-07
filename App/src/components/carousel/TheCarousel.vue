<template>
  <div>
    <!-- Tiêu đề -->
    <div class="title-carousel py-3 text-white text-center shadow-md">
      <h5 class="font-bold text-lg md:text-xl">
        <span class="highlight">INFINITY READS</span> - Thế giới sách tuyệt vời!
      </h5>
    </div>

    <!-- Carousel -->
    <Carousel
      :value="activities"
      :numVisible="3"
      :numScroll="3"
      :responsiveOptions="responsiveOptions"
      circular
      autoplayInterval="4000"
    >
      <template #item="slotProps">
        <div
          class="border border-surface-200 dark:border-surface-700 rounded m-2 p-4 d-flex item-hover"
        >
          <div class="mb-4 me-2">
            <div class="relative mx-auto">
              <img
                :src="slotProps.data.img"
                :alt="slotProps.data.name"
                class="w-full rounded"
                width="100px"
              />
            </div>
          </div>

          <div class="flex justify-between items-center">
            <div class="mb-2 font-me ium fw-bolder">{{ slotProps.data.name }}</div>
            <div class="mt-0 font-semibold text-xl">{{ slotProps.data.description }}</div>
          </div>
        </div>
      </template>
    </Carousel>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Carousel from 'primevue/carousel'

// Dữ liệu trong Composition API
const activities = ref([
  {
    name: 'Khám phá tìm kiếm nâng cao',
    description: 'Trải nghiệm công cụ tìm kiếm mạnh mẽ giúp bạn dễ dàng khám phá kho sách yêu thích.',
    img: '/src/assets/images/carousel/pic1.png'
  },
  {
    name: 'Theo dõi sách yêu thích',
    description: 'Tùy chỉnh danh sách sách yêu thích để lưu giữ hành trình đọc đầy cảm hứng của bạn.',
    img: '/src/assets/images/carousel/pic2.png'
  },
  {
    name: 'Trải nghiệm thư viện ảo',
    description: 'Bước vào thế giới thư viện số với hàng ngàn tựa sách dành riêng cho bạn khám phá.',
    img: '/src/assets/images/carousel/pic3.png'
  },
  {
    name: 'Đặt mục tiêu đọc sách',
    description: 'Thiết lập mục tiêu đọc sách rõ ràng và theo dõi tiến trình mỗi ngày cùng Infinity Reads.',
    img: '/src/assets/images/carousel/pic4.png'
  },
  {
    name: 'Mượn sách qua Internet',
    description: 'Tiếp cận sách mọi lúc mọi nơi thông qua tính năng mượn sách nhanh chóng và tiện lợi.',
    img: '/src/assets/images/carousel/pic5.png'
  },

  {
    name: 'Trở thành thủ thư mở',
    description: 'Tham gia chia sẻ tri thức và đóng góp vào thư viện mở cùng cộng đồng yêu sách.',
    img: '/src/assets/images/carousel/pic6.png'
  },
  {
    name: 'Tình nguyện thư viện mở',
    description: 'Góp sức tổ chức sự kiện, hỗ trợ người đọc và lan tỏa văn hóa đọc đến mọi người.',
    img: '/src/assets/images/carousel/pic7.png'
  },
  {
    name: 'Gửi góp ý cải thiện app',
    description: 'Chúng tôi luôn lắng nghe ý kiến của bạn để ngày càng nâng cao trải nghiệm sử dụng.',
    img: '/src/assets/images/carousel/pic8.png'
  }
])

const responsiveOptions = ref([
  {
    breakpoint: '2024px',
    numVisible: 3,
    numScroll: 3
  },
  {
    breakpoint: '1200px',
    numVisible: 2,
    numScroll: 2
  },
  {
    breakpoint: '768px',
    numVisible: 1,
    numScroll: 1
  }
])
</script>

<style scoped>
/* Header */
.title-carousel {
  background: linear-gradient(90deg, #4f46e5, #6366f1);
}

/* Text highlight */
.highlight {
  color: #facc15;
}

/* Carousel item styling */
.carousel-item {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.carousel-item:hover {
  transform: scale(1.03);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  cursor: pointer;
}

.img-thumbnail {
  border: 2px solid #4f46e5;
  padding: 4px;
  background-color: #f9fafb;
}

/* Responsive text size on mobile */
@media (max-width: 768px) {
  .title-carousel h5 {
    font-size: 1rem;
  }
}
</style>
