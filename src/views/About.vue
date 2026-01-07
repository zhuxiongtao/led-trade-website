<template>
  <div class="about-page">
    <div class="container">
      <div class="about-header">
        <h1>{{ t('about') }}</h1>
      </div>

      <div class="about-content">
        <div class="about-image" v-if="company?.about_image">
          <img :src="company.about_image" alt="About Us" />
        </div>
        <div class="about-text">
          <h2>{{ localizedValue(company, 'name') }}</h2>
          <p>{{ localizedValue(company, 'description') }}</p>
        </div>
      </div>

      <div class="stats-section">
        <div class="stat-card">
          <span class="stat-num">{{ hero?.stat1_num }}</span>
          <span class="stat-label">{{ localizedValue(hero, 'stat1_label') }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">{{ hero?.stat2_num }}</span>
          <span class="stat-label">{{ localizedValue(hero, 'stat2_label') }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">{{ hero?.stat3_num }}</span>
          <span class="stat-label">{{ localizedValue(hero, 'stat3_label') }}</span>
        </div>
      </div>

      <div class="advantages-section" v-if="advantages.length">
        <h2>{{ t('ourAdvantages') }}</h2>
        <div class="advantages-grid">
          <div class="advantage-item" v-for="(adv, index) in advantages" :key="index">
            <span class="advantage-icon">✓</span>
            <span>{{ adv }}</span>
          </div>
        </div>
      </div>

      <div class="cta-section">
        <h2>{{ t('getInTouch') }}</h2>
        <router-link to="/contact" class="btn btn-primary">{{ t('contactUs') }}</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLang } from '../composables/useLang'
import api from '../api'

const { t, localizedValue, lang } = useLang()
const company = ref(null)
const hero = ref(null)

const advantages = computed(() => {
  if (!company.value) return []
  const text = lang.value === 'en' ? company.value.advantages_en : company.value.advantages
  return text?.split('\n').filter(Boolean) || []
})

onMounted(async () => {
  try {
    company.value = await api.getCompany()
    hero.value = await api.getHero()
  } catch (e) {
    console.error(e)
  }
})
</script>

<style scoped>
.about-page {
  padding: 40px 0;
}

.about-header {
  text-align: center;
  margin-bottom: 40px;
}

.about-header h1 {
  font-size: 36px;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 60px;
}

.about-image img {
  width: 100%;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
  max-height: 500px;
}

.about-text h2 {
  font-size: 28px;
  margin-bottom: 20px;
}

.about-text p {
  color: var(--secondary);
  line-height: 1.8;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 60px;
}

.stat-card {
  background: var(--primary);
  color: #fff;
  padding: 30px;
  border-radius: 8px;
  text-align: center;
}

.stat-num {
  display: block;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
}

.advantages-section {
  margin-bottom: 60px;
}

.advantages-section h2 {
  text-align: center;
  margin-bottom: 30px;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.advantage-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--light);
  border-radius: 8px;
}

.advantage-icon {
  width: 24px;
  height: 24px;
  background: var(--success);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.cta-section {
  text-align: center;
  padding: 60px;
  background: var(--light);
  border-radius: 8px;
}

.cta-section h2 {
  margin-bottom: 20px;
}

@media (max-width: 768px) {
  .about-content,
  .stats-section,
  .advantages-grid {
    grid-template-columns: 1fr;
  }
}
</style>
