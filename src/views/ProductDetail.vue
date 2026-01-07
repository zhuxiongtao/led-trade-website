<template>
  <div class="product-detail" v-if="product">
    <!-- Breadcrumb -->
    <div class="breadcrumb-section">
      <div class="container">
        <nav class="breadcrumb">
          <router-link to="/" class="breadcrumb-link">{{ t('home') }}</router-link>
          <svg class="breadcrumb-separator" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
          </svg>
          <router-link to="/products" class="breadcrumb-link">{{ t('products') }}</router-link>
          <svg class="breadcrumb-separator" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
          </svg>
          <span class="breadcrumb-current">{{ localizedValue(product, 'name') }}</span>
        </nav>
      </div>
    </div>

    <!-- Product Content -->
    <div class="product-content">
      <div class="container">
        <div class="product-layout">
          <!-- Images -->
          <div class="product-images">
            <div class="main-image-container">
              <div class="main-image">
                <img :src="currentImage" :alt="localizedValue(product, 'name')" />
                <div class="image-zoom-hint">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9 9a2 2 0 114 0 2 2 0 01-4 0z" />
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a4 4 0 00-3.446 6.032l-2.261 2.26a1 1 0 101.414 1.415l2.261-2.261A4 4 0 1011 5z" clip-rule="evenodd" />
                  </svg>
                  <span>Click to zoom</span>
                </div>
              </div>
              <div class="product-badges">
                <span v-if="product.is_featured" class="badge badge-featured">Featured</span>
                <span class="badge badge-category">{{ localizedValue(product, 'category_name') }}</span>
              </div>
            </div>
            <div class="thumbnails" v-if="images.length > 1">
              <button 
                v-for="(img, index) in images" 
                :key="index"
                :class="['thumbnail-btn', { active: currentImage === img }]"
                @click="currentImage = img"
              >
                <img :src="img" :alt="`Product image ${index + 1}`" />
              </button>
            </div>
          </div>

          <!-- Info -->
          <div class="product-info">
            <div class="product-header">
              <h1 class="product-title">{{ localizedValue(product, 'name') }}</h1>
              <div class="product-meta">
                <span class="product-id">ID: {{ product.id }}</span>
              </div>
            </div>
            
            <div class="product-sections">
              <div class="section description-section" v-if="localizedValue(product, 'description')">
                <div class="section-header">
                  <svg class="section-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd" />
                  </svg>
                  <h3>{{ t('description') }}</h3>
                </div>
                <div class="section-content">
                  <p class="description-text">{{ localizedValue(product, 'description') }}</p>
                </div>
              </div>

              <div class="section specs-section" v-if="specs.length">
                <div class="section-header">
                  <svg class="section-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
                  </svg>
                  <h3>{{ t('specifications') }}</h3>
                </div>
                <div class="section-content">
                  <div class="specs-table">
                    <div v-for="(spec, index) in specs" :key="index" class="spec-row">
                      <div class="spec-label">{{ spec.name }}</div>
                      <div class="spec-value">{{ spec.value }}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="section action-section">
                <div class="action-buttons">
                  <button class="btn btn-primary btn-lg inquiry-btn" @click="showInquiry = true">
                    <svg class="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    {{ t('sendInquiry') }}
                  </button>
                  <button class="btn btn-outline share-btn">
                    <svg class="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                    </svg>
                    Share
                  </button>
                </div>
                <div class="contact-info">
                  <p class="contact-text">Need more information? Contact our sales team</p>
                  <div class="contact-methods">
                    <a href="mailto:sales@company.com" class="contact-link">
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                      Email
                    </a>
                    <a href="tel:+1234567890" class="contact-link">
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      Call
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
  min-height: 100vh;
  background: var(--gray-50);
}

.breadcrumb-section {
  background: var(--white);
  border-bottom: 1px solid var(--border);
  padding: var(--spacing) 0;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-sm);
}

.breadcrumb-link {
  color: var(--text-secondary);
  transition: var(--transition);
}

.breadcrumb-link:hover {
  color: var(--primary);
}

.breadcrumb-separator {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
}

.breadcrumb-current {
  color: var(--text-primary);
  font-weight: 600;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-content {
  padding: var(--spacing-xl) 0;
}

.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  align-items: start;
}

.product-images {
  position: sticky;
  top: var(--spacing-xl);
}

.main-image-container {
  position: relative;
  margin-bottom: var(--spacing-md);
}

.main-image {
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--white);
  box-shadow: var(--shadow-lg);
  cursor: zoom-in;
  transition: var(--transition);
}

.main-image:hover {
  box-shadow: var(--shadow-xl);
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: var(--transition-slow);
}

.main-image:hover img {
  transform: scale(1.05);
}

.image-zoom-hint {
  position: absolute;
  bottom: var(--spacing);
  right: var(--spacing);
  background: rgba(0, 0, 0, 0.7);
  color: var(--white);
  padding: var(--spacing-sm) var(--spacing);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-xs);
  opacity: 0;
  transition: var(--transition);
}

.main-image:hover .image-zoom-hint {
  opacity: 1;
}

.image-zoom-hint svg {
  width: 16px;
  height: 16px;
}

.product-badges {
  position: absolute;
  top: var(--spacing);
  left: var(--spacing);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.badge-featured {
  background: var(--accent);
  color: var(--white);
}

.badge-category {
  background: var(--primary);
  color: var(--white);
}

.thumbnails {
  display: flex;
  gap: var(--spacing);
  overflow-x: auto;
  padding: var(--spacing-sm) 0;
}

.thumbnail-btn {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border: 2px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--white);
  cursor: pointer;
  transition: var(--transition);
  padding: 0;
}

.thumbnail-btn:hover {
  border-color: var(--primary-light);
  box-shadow: var(--shadow);
}

.thumbnail-btn.active {
  border-color: var(--primary);
  box-shadow: var(--shadow-md);
}

.thumbnail-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-info {
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.product-header {
  padding: var(--spacing-xl) var(--spacing-xl) var(--spacing-md);
  border-bottom: 1px solid var(--border);
}

.product-title {
  font-size: var(--text-4xl);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
  line-height: var(--leading-tight);
}

.product-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing);
}

.product-id {
  color: var(--text-muted);
  font-size: var(--text-sm);
  font-weight: 600;
  background: var(--gray-100);
  padding: 4px 12px;
  border-radius: var(--radius);
}

.product-sections {
  padding: var(--spacing-md);
}

.section {
  margin-bottom: var(--spacing-xl);
}

.section:last-child {
  margin-bottom: 0;
}

.section-header {
  display: flex;
  align-items: center;
  gap: var(--spacing);
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing);
  border-bottom: 1px solid var(--border);
}

.section-icon {
  width: 24px;
  height: 24px;
  color: var(--primary);
}

.section-header h3 {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.section-content {
  padding-left: 40px;
}

.description-text {
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  font-size: var(--text-lg);
}

.specs-table {
  background: var(--gray-50);
  border-radius: var(--radius);
  overflow: hidden;
}

.spec-row {
  display: grid;
  grid-template-columns: 1fr 2fr;
  border-bottom: 1px solid var(--border);
}

.spec-row:last-child {
  border-bottom: none;
}

.spec-label {
  padding: var(--spacing) var(--spacing-md);
  background: var(--white);
  font-weight: 600;
  color: var(--text-primary);
  border-right: 1px solid var(--border);
}

.spec-value {
  padding: var(--spacing) var(--spacing-md);
  color: var(--text-secondary);
}

.action-section .section-content {
  padding-left: 0;
}

.action-buttons {
  display: flex;
  gap: var(--spacing);
  margin-bottom: var(--spacing-xl);
}

.inquiry-btn {
  flex: 1;
  max-width: 300px;
}

.share-btn {
  flex-shrink: 0;
}

.btn-icon {
  width: 20px;
  height: 20px;
}

.contact-info {
  background: var(--gray-50);
  padding: var(--spacing-md);
  border-radius: var(--radius);
  border-left: 4px solid var(--primary);
}

.contact-text {
  color: var(--text-secondary);
  margin-bottom: var(--spacing);
  font-size: var(--text-sm);
}

.contact-methods {
  display: flex;
  gap: var(--spacing-md);
}

.contact-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--primary);
  font-size: var(--text-sm);
  font-weight: 600;
  transition: var(--transition);
}

.contact-link:hover {
  color: var(--primary-dark);
}

.contact-link svg {
  width: 16px;
  height: 16px;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .product-layout {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }
  
  .product-images {
    position: static;
  }
  
  .main-image-container {
    max-width: 600px;
    margin: 0 auto var(--spacing-md);
  }
}

@media (max-width: 768px) {
  .product-content {
    padding: var(--spacing-md) 0;
  }
  
  .product-title {
    font-size: var(--text-3xl);
  }
  
  .product-header {
    padding: var(--spacing-md);
  }
  
  .section-content {
    padding-left: 0;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-sm);
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .contact-methods {
    flex-direction: column;
    gap: var(--spacing);
  }
  
  .spec-row {
    grid-template-columns: 1fr;
  }
  
  .spec-label {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

@media (max-width: 640px) {
  .breadcrumb-current {
    max-width: 150px;
  }
  
  .thumbnails {
    justify-content: center;
  }
  
  .thumbnail-btn {
    width: 60px;
    height: 60px;
  }
}
</style>
