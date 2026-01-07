<template>
  <div class="products-page">
    <div class="container">
      <div class="products-layout">
        <!-- Sidebar -->
        <aside class="sidebar">
          <h3>{{ t('productCategories') }}</h3>
          <ul class="category-tree">
            <li>
              <a 
                href="#" 
                @click.prevent="selectCategory(null)"
                :class="{ active: !selectedCategory }"
              >
                {{ t('allProducts') }}
              </a>
            </li>
            <li v-for="cat in categoryTree" :key="cat.id">
              <a 
                href="#" 
                @click.prevent="selectCategory(cat.id)"
                :class="{ active: selectedCategory === cat.id }"
              >
                {{ localizedValue(cat, 'name') }}
                <span class="count">({{ getTotalCount(cat) }})</span>
              </a>
              <ul v-if="cat.children?.length">
                <li v-for="child in cat.children" :key="child.id">
                  <a 
                    href="#" 
                    @click.prevent="selectCategory(child.id)"
                    :class="{ active: selectedCategory === child.id }"
                  >
                    {{ localizedValue(child, 'name') }}
                    <span class="count">({{ getTotalCount(child) }})</span>
                  </a>
                  <ul v-if="child.children?.length">
                    <li v-for="grandChild in child.children" :key="grandChild.id">
                      <a 
                        href="#" 
                        @click.prevent="selectCategory(grandChild.id)"
                        :class="{ active: selectedCategory === grandChild.id }"
                      >
                        {{ localizedValue(grandChild, 'name') }}
                        <span class="count">({{ grandChild.product_count }})</span>
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </aside>

        <!-- Products Grid -->
        <main class="products-main">
          <div class="products-header">
            <h1>{{ currentCategoryName || t('allProducts') }}</h1>
            <span>{{ products.length }} {{ t('products') }}</span>
          </div>
          <div class="products-grid">
            <router-link 
              v-for="product in products" 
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
          <div v-if="!products.length" class="no-products">
            暂无产品
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLang } from '../composables/useLang'
import api from '../api'

const route = useRoute()
const router = useRouter()
const { t, localizedValue } = useLang()

const categoryTree = ref([])
const products = ref([])
const selectedCategory = ref(null)

const currentCategoryName = computed(() => {
  if (!selectedCategory.value) return null
  const findCategory = (cats) => {
    for (const cat of cats) {
      if (cat.id === selectedCategory.value) return localizedValue(cat, 'name')
      if (cat.children?.length) {
        const found = findCategory(cat.children)
        if (found) return found
      }
    }
    return null
  }
  return findCategory(categoryTree.value)
})

const getTotalCount = (cat) => {
  let count = cat.product_count || 0
  if (cat.children) {
    cat.children.forEach(child => {
      count += getTotalCount(child)
    })
  }
  return count
}

const selectCategory = (id) => {
  selectedCategory.value = id
  router.push({ query: id ? { category: id } : {} })
}

const loadProducts = async () => {
  try {
    const params = {}
    if (selectedCategory.value) {
      params.category_id = selectedCategory.value
    }
    params.status = 1
    const res = await api.getProducts(params)
    products.value = res.data
  } catch (e) {
    console.error(e)
  }
}

watch(selectedCategory, loadProducts)

onMounted(async () => {
  try {
    categoryTree.value = await api.getCategoryTree()
    if (route.query.category) {
      selectedCategory.value = parseInt(route.query.category)
    }
    await loadProducts()
  } catch (e) {
    console.error(e)
  }
})
</script>

<style scoped>
.products-page {
  padding: 40px 0;
}

.products-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 30px;
}

.sidebar {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: var(--shadow);
  height: fit-content;
}

.sidebar h3 {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}

.category-tree {
  list-style: none;
}

.category-tree li {
  margin-bottom: 8px;
}

.category-tree a {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  color: var(--dark);
  border-radius: 4px;
  transition: all 0.2s;
}

.category-tree a:hover,
.category-tree a.active {
  background: var(--light);
  color: var(--primary);
}

.category-tree .count {
  color: var(--secondary);
  font-size: 13px;
}

.category-tree ul {
  list-style: none;
  margin-left: 16px;
  margin-top: 4px;
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.products-header h1 {
  font-size: 24px;
}

.products-header span {
  color: var(--secondary);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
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

.no-products {
  text-align: center;
  padding: 60px;
  color: var(--secondary);
}

@media (max-width: 768px) {
  .products-layout {
    grid-template-columns: 1fr;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
