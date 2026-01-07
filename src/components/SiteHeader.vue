<template>
  <header class="site-header">
    <div class="header-top">
      <div class="container">
        <div class="header-top-content">
          <div class="contact-info">
            <span v-if="company?.email" class="contact-item">
              <svg class="icon" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              {{ company.email }}
            </span>
            <span v-if="company?.phone" class="contact-item">
              <svg class="icon" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              {{ company.phone }}
            </span>
          </div>
          <div class="header-actions">
            <button class="lang-toggle" @click="toggleLang">
              <svg class="icon" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a18.87 18.87 0 01-1.724 4.78c.29.354.596.696.914 1.026a1 1 0 11-1.44 1.389c-.188-.196-.373-.396-.554-.6a19.098 19.098 0 01-3.107 3.567 1 1 0 01-1.334-1.49 17.087 17.087 0 003.13-3.733 18.992 18.992 0 01-1.487-2.494 1 1 0 111.79-.89c.234.47.489.928.764 1.372.417-.934.752-1.913.997-2.927H3a1 1 0 110-2h3V3a1 1 0 011-1zm6 6a1 1 0 01.894.553l2.991 5.982a.869.869 0 01.02.037l.99 1.98a1 1 0 11-1.79.895L15.383 16h-4.764l-.724 1.447a1 1 0 11-1.788-.894l.99-1.98.019-.038 2.99-5.982A1 1 0 0113 8zm-1.382 6h2.764L13 11.236 11.618 14z" clip-rule="evenodd" />
              </svg>
              {{ lang === 'zh' ? 'EN' : '中文' }}
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="header-main">
      <div class="container">
        <div class="header-main-content">
          <router-link to="/" class="logo">
            <div class="logo-image" v-if="company?.logo">
              <img :src="company.logo" :alt="localizedValue(company, 'name')" />
            </div>
            <div class="logo-text">
              <h1 class="logo-title">{{ localizedValue(company, 'name') || 'LED Trade' }}</h1>
              <p class="logo-subtitle">Professional LED Solutions</p>
            </div>
          </router-link>
          
          <nav class="main-nav" :class="{ active: menuOpen }">
            <router-link to="/" @click="menuOpen = false" class="nav-link">
              {{ t('home') }}
            </router-link>
            <router-link to="/products" @click="menuOpen = false" class="nav-link">
              {{ t('products') }}
            </router-link>
            <router-link to="/about" @click="menuOpen = false" class="nav-link">
              {{ t('about') }}
            </router-link>
            <router-link to="/contact" @click="menuOpen = false" class="nav-link">
              {{ t('contact') }}
            </router-link>
          </nav>

          <div class="header-cta">
            <router-link to="/contact" class="btn btn-primary">
              <svg class="icon" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              {{ t('getInTouch') }}
            </router-link>
            <button class="mobile-menu-toggle" @click="menuOpen = !menuOpen">
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
            </button>
          </div>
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
  background: var(--white);
  box-shadow: var(--shadow-lg);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-top {
  background: var(--gray-900);
  color: var(--white);
  padding: 8px 0;
  font-size: var(--text-sm);
}

.header-top-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.contact-info {
  display: flex;
  gap: var(--spacing-md);
}

.contact-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--gray-300);
}

.contact-item .icon {
  width: 16px;
  height: 16px;
}

.lang-toggle {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius);
  color: var(--white);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.lang-toggle:hover {
  background: rgba(255, 255, 255, 0.2);
}

.lang-toggle .icon {
  width: 16px;
  height: 16px;
}

.header-main {
  background: var(--white);
  padding: 16px 0;
}

.header-main-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing);
  text-decoration: none;
}

.logo-image {
  width: 60px;
  height: 60px;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--gray-100);
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-title {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--primary);
  line-height: var(--leading-tight);
  margin: 0;
}

.logo-subtitle {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin: 0;
  font-weight: 500;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.nav-link {
  position: relative;
  padding: 12px 0;
  color: var(--text-primary);
  font-weight: 600;
  font-size: var(--text-base);
  text-decoration: none;
  transition: var(--transition);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: var(--primary-gradient);
  border-radius: 2px;
  transition: var(--transition);
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--primary);
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 100%;
}

.header-cta {
  display: flex;
  align-items: center;
  gap: var(--spacing);
}

.header-cta .btn {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.header-cta .btn .icon {
  width: 18px;
  height: 18px;
}

.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: var(--radius);
  transition: var(--transition);
}

.mobile-menu-toggle:hover {
  background: var(--gray-100);
}

.hamburger-line {
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 1px;
  transition: var(--transition);
}

.icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

/* 移动端样式 */
@media (max-width: 1024px) {
  .header-top {
    display: none;
  }
  
  .logo-title {
    font-size: var(--text-xl);
  }
  
  .main-nav {
    gap: var(--spacing);
  }
  
  .nav-link {
    font-size: var(--text-sm);
  }
}

@media (max-width: 768px) {
  .contact-info {
    gap: var(--spacing);
  }
  
  .contact-item {
    font-size: var(--text-xs);
  }
  
  .logo-text {
    display: none;
  }
  
  .main-nav {
    position: fixed;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--white);
    flex-direction: column;
    padding: var(--spacing-md);
    gap: 0;
    box-shadow: var(--shadow-lg);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: var(--transition-slow);
  }

  .main-nav.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .nav-link {
    width: 100%;
    padding: var(--spacing);
    border-bottom: 1px solid var(--border);
  }

  .nav-link:last-child {
    border-bottom: none;
  }

  .mobile-menu-toggle {
    display: flex;
  }

  .header-cta .btn {
    display: none;
  }
}

@media (max-width: 640px) {
  .header-main {
    padding: 12px 0;
  }
  
  .logo-image {
    width: 48px;
    height: 48px;
  }
  
  .contact-info {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
