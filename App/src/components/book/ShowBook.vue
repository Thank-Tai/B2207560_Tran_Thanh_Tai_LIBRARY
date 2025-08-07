<template>
  <div class="wrap__books section-block">
    <hr class="section-divider" />
    <div class="title-carousel">
      <h2 class="section-title">{{ labelText }}</h2>
    </div>
    <div class="carousel-container">
      <Carousel
        :value="books"
        :numVisible="5"
        :numScroll="5"
        :responsiveOptions="responsiveOptions"
        class="custom-carousel"
      >
        <template #item="slotProps">
          <book-card :book="slotProps.data" class="book-item" />
        </template>
      </Carousel>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import Carousel from 'primevue/carousel'
import { useBookStore } from '../../stores/book.store'
import BookCard from './BookCard.vue'

const bookStore = useBookStore()

onMounted(async () => {
  await bookStore.fetchBookAction()
})

const props = defineProps({
  label: String
})

const labelText = computed(() => {
  if (props.label === 'SGK') return 'Sách giáo khoa'
  if (props.label === 'Trending') return 'Xu hướng'
  if (props.label === 'Classic') return 'Kinh điển'
  return props.label
})

const books = computed(() => bookStore.showBooks(props.label))
console.log(books.value)
const responsiveOptions = ref([
  {
    breakpoint: '1024px',
    numVisible: 3,
    numScroll: 3
  },
  {
    breakpoint: '768px',
    numVisible: 2,
    numScroll: 2
  },
  {
    breakpoint: '560px',
    numVisible: 1,
    numScroll: 1
  }
])
</script>

<style scoped>
/* Vùng bao toàn bộ section */
.section-block {
  padding: 40px 20px;
  background: linear-gradient(145deg, #f4f6f9, #e8ecf4);
  border-radius: 12px;
  margin: 30px auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

/* Đường phân cách */
.section-divider {
  border: none;
  height: 2px;
  background: #4b6cb7;
  margin-bottom: 20px;
  width: 60px;
}

/* Tiêu đề danh mục */
.section-title {
  font-size: 26px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 20px;
  padding-left: 15px;
  border-left: 5px solid #4b6cb7;
}

/* Container carousel */
.carousel-container {
  padding: 10px 0;
}

/* Mỗi item sách */
.book-item {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border-radius: 12px;
}

.book-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
}

/* Tuỳ chọn carousel */
.custom-carousel .p-carousel-indicators .p-carousel-indicator.p-highlight button {
  background-color: #4b6cb7 !important;
}

.custom-carousel .p-carousel-indicators .p-carousel-indicator button {
  background-color: #cfd8dc;
}
</style>
