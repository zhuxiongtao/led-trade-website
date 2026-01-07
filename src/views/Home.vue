<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <span class="hero-tag">{{ localizedValue(hero, 'tag') }}</span>
        <h1>{{ localizedValue(hero, 'title') }}</h1>
        <p>{{ localizedValue(hero, 'subtitle') }}</p>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-num">{{ hero?.stat1_num }}</span>
            <span class="stat-label">{{ localizedValue(hero, 'stat1_label') }}</span>
          </div>
          <div class="stat">
            <span class="stat-num">{{ hero?.stat2_num }}</span>
            <span class="stat-label">{{ localizedValue(hero, 'stat2_label') }}</span>
          </div>
          <div class="stat">
            <span class="stat-num">{{ hero?.stat3_num }}</span>
            <span class="stat-label">{{ localizedValue(hero, 'stat3_label') }}</span>
          </div>
        </div>
        <router-link to="/products" class="btn btn-primary">{{ t('viewMore') }}</router-link>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section" v-if="featuredProducts.length">
      <div class="container">
        <h2 class="section-title">{{ t('featuredProducts') }}</h2>
        <div class="product-grid">
          <router-link 
            v-for="product in featuredProducts" 
            :key="product.id" 
            :to="`/products/${product.id}`"
            class="product-card"
          >
            <div class="product-image">
              <img :src="product.images?.split(',')[0] || '/placeholder.svg'" :alt="localizedValue(product, 'name')" />
            </div>
            <div class="product-info">
              <h3>{{ localizedValue(product, 'name') }}</h3>
              <span class="product-category">{{ localizedValue(product, 'category_name') }}</span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="section section-gray" v-if="categories.length">
      <div class="container">
        <h2 class="section-title">{{ t('productCategories') }}</h2>
        <div class="category-grid">
          <router-link 
            v-for="cat in categories" 
            :key="cat.id" 
            :to="`/products?category=${cat.id}`"
            class="category-card"
          >
            <div class="category-image">
              <img :src="cat.image || '/placeholder.svg'" :alt="localizedValue(cat, 'name')" />
            </div>
            <h3>{{ localizedValue(cat, 'name') }}</h3>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Advantages -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">{{ t('ourAdvantages') }}</h2>
        <div class="advantage-grid">
          <div class="advantage-card">
            <div class="advantage-icon">🏭</div>
            <h3>{{ t('factoryDirect') }}</h3>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">✅</div>
            <h3>{{ t('qualityAssurance') }}</h3>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">🚚</div>
            <h3>{{ t('fastDelivery') }}</h3>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">⚙️</div>
            <h3>{{ t('customService') }}</h3>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useLang } from '../composables/useLang'
import api from '../api'

const { t, localizedValue } = useLang()
const hero = ref({})
const featuredProducts = ref([])
const categories = ref([])

onMounted(async () => {
  try {
    hero.value = await api.getHero()
    const productsRes = await api.getProducts({ featured: '1', limit: 4 })
    featuredProducts.value = productsRes.data
    const tree = await api.getCategoryTree()
    categories.value = tree.slice(0, 6)
  } catch (e) {
    console.error(e)
  }
})
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: #fff;
  padding: 80px 0;
  text-align: center;
}

.hero-tag {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 14px;
  margin-bottom: 20px;
}

.hero h1 {
  font-size: 48px;
  margin-bottom: 16px;
}

.hero p {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 30px;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 60px;
  margin-bottom: 30px;
}

.stat {
  text-align: center;
}

.stat-num {
  display: block;
  font-size: 36px;
  font-weight: 700;
}

.stat-label {
  font-size: 14px;
  opacity: 0.8;
}

.section {
  padding: 60px 0;
}

.section-gray {
  background: var(--light);
}

.section-title {
  text-align: center;
  font-size: 32px;
  margin-bottom: 40px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.product-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-image {
  aspect-ratio: 1;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-info {
  padding: 16px;
}

.product-info h3 {
  font-size: 16px;
  margin-bottom: 8px;
  color: var(--dark);
}

.product-category {
  font-size: 13px;
  color: var(--secondary);
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.category-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  text-align: center;
  transition: transform 0.2s;
}

.category-card:hover {
  transform: translateY(-5px);
}

.category-image {
  aspect-ratio: 16/9;
  overflow: hidden;
}

.category-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.category-card:hover .category-image img {
  transform: scale(1.05);
}

.category-card h3 {
  padding: 16px;
  font-size: 18px;
  color: var(--dark);
}

.advantage-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.advantage-card {
  text-align: center;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: var(--shadow);
}

.advantage-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.advantage-card h3 {
  font-size: 18px;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 32px;
  }

  .hero-stats {
    flex-direction: column;
    gap: 20px;
  }

  .product-grid,
  .category-grid,
  .advantage-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
