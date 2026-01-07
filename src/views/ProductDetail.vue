<template>
  <div class="product-detail" v-if="product">
    <div class="container">
      <div class="product-layout">
        <!-- Images -->
        <div class="product-images">
          <div class="main-image">
            <img :src="currentImage" :alt="localizedValue(product, 'name')" />
          </div>
          <div class="thumbnails" v-if="images.length > 1">
            <img 
              v-for="(img, index) in images" 
              :key="index"
              :src="img"
              :class="{ active: currentImage === img }"
              @click="currentImage = img"
            />
          </div>
        </div>

        <!-- Info -->
        <div class="product-info">
          <h1>{{ localizedValue(product, 'name') }}</h1>
          <p class="category">{{ localizedValue(product, 'category_name') }}</p>
          
          <div class="description" v-if="localizedValue(product, 'description')">
            <h3>{{ t('description') }}</h3>
            <p>{{ localizedValue(product, 'description') }}</p>
          </div>

          <div class="specs" v-if="specs.length">
            <h3>{{ t('specifications') }}</h3>
            <table>
              <tr v-for="(spec, index) in specs" :key="index">
                <td>{{ spec.name }}</td>
                <td>{{ spec.value }}</td>
              </tr>
            </table>
          </div>

          <button class="btn btn-primary btn-lg" @click="showInquiry = true">
            {{ t('sendInquiry') }}
          </button>
        </div>
      </div>
    </div>

    <InquiryModal 
      v-if="showInquiry" 
      :product-id="product.id"
      @close="showInquiry = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useLang } from '../composables/useLang'
import api from '../api'
import InquiryModal from '../components/InquiryModal.vue'

const route = useRoute()
const { t, localizedValue } = useLang()

const product = ref(null)
const currentImage = ref('')
const showInquiry = ref(false)

const images = computed(() => {
  if (!product.value?.images) return []
  return product.value.images.split(',').filter(Boolean)
})

const specs = computed(() => {
  if (!product.value?.specs) return []
  try {
    return JSON.parse(product.value.specs)
  } catch {
    return []
  }
})

onMounted(async () => {
  try {
    product.value = await api.getProduct(route.params.id)
    if (images.value.length) {
      currentImage.value = images.value[0]
    }
  } catch (e) {
    console.error(e)
  }
})
</script>

<style scoped>
.product-detail {
  padding: 40px 0;
}

.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.main-image {
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  background: var(--light);
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  cursor: zoom-in;
}

.thumbnails {
  display: flex;
  gap: 10px;
  margin-top: 16px;
}

.thumbnails img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.2s;
}

.thumbnails img:hover,
.thumbnails img.active {
  border-color: var(--primary);
}

.product-info h1 {
  font-size: 28px;
  margin-bottom: 8px;
}

.category {
  color: var(--secondary);
  margin-bottom: 24px;
}

.description,
.specs {
  margin-bottom: 24px;
}

.description h3,
.specs h3 {
  font-size: 18px;
  margin-bottom: 12px;
}

.description p {
  color: var(--secondary);
  line-height: 1.8;
}

.specs table {
  width: 100%;
  border-collapse: collapse;
}

.specs td {
  padding: 10px 12px;
  border: 1px solid var(--border);
}

.specs td:first-child {
  background: var(--light);
  font-weight: 500;
  width: 40%;
}

.btn-lg {
  padding: 14px 32px;
  font-size: 16px;
}

@media (max-width: 768px) {
  .product-layout {
    grid-template-columns: 1fr;
  }
}
</style>
