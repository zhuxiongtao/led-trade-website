<template>
  <header class="site-header">
    <div class="container">
      <div class="header-inner">
        <router-link to="/" class="logo">
          <img v-if="company?.logo" :src="company.logo" alt="Logo" />
          <span>{{ localizedValue(company, 'name') || 'LED Trade' }}</span>
        </router-link>
        
        <nav class="nav-menu" :class="{ active: menuOpen }">
          <router-link to="/" @click="menuOpen = false">{{ t('home') }}</router-link>
          <router-link to="/products" @click="menuOpen = false">{{ t('products') }}</router-link>
          <router-link to="/about" @click="menuOpen = false">{{ t('about') }}</router-link>
          <router-link to="/contact" @click="menuOpen = false">{{ t('contact') }}</router-link>
        </nav>

        <div class="header-actions">
          <button class="lang-btn" @click="toggleLang">
            {{ lang === 'zh' ? 'EN' : '中文' }}
          </button>
          <button class="menu-toggle" @click="menuOpen = !menuOpen">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useLang } from '../composables/useLang'
import api from '../api'

const { lang, toggleLang, t, localizedValue } = useLang()
const menuOpen = ref(false)
const company = ref(null)

onMounted(async () => {
  try {
    company.value = await api.getCompany()
  } catch (e) {}
})
</script>

<style scoped>
.site-header {
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
}

.logo img {
  height: 40px;
}

.nav-menu {
  display: flex;
  gap: 30px;
}

.nav-menu a {
  color: var(--dark);
  font-weight: 500;
  transition: color 0.2s;
}

.nav-menu a:hover,
.nav-menu a.router-link-active {
  color: var(--primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.lang-btn {
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  font-weight: 500;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 5px;
  background: none;
  border: none;
  cursor: pointer;
}

.menu-toggle span {
  width: 25px;
  height: 2px;
  background: var(--dark);
}

@media (max-width: 768px) {
  .nav-menu {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: #fff;
    flex-direction: column;
    padding: 20px;
    gap: 15px;
    box-shadow: 0 5px 10px rgba(0,0,0,0.1);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s;
  }

  .nav-menu.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .menu-toggle {
    display: flex;
  }
}
</style>
