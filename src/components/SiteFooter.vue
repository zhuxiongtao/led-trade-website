<template>
  <footer class="site-footer">
    <div class="footer-main">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <div class="brand-logo">
              <div class="logo-image" v-if="company?.logo">
                <img :src="company.logo" :alt="localizedValue(company, 'name')" />
              </div>
              <div class="brand-text">
                <h3 class="brand-name">{{ localizedValue(company, 'name') || 'LED Trade' }}</h3>
                <p class="brand-tagline">Professional LED Solutions</p>
              </div>
            </div>
            <p class="brand-desc">
              {{ localizedValue(company, 'description')?.substring(0, 120) }}...
            </p>
            <div class="social-links">
              <a v-if="company?.whatsapp" :href="`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, '')}`" class="social-link" target="_blank">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div class="footer-links">
            <div class="link-group">
              <h4 class="link-title">{{ t('products') }}</h4>
              <ul class="link-list">
                <li v-for="cat in categories" :key="cat.id">
                  <router-link :to="`/products?category=${cat.id}`" class="footer-link">
                    {{ localizedValue(cat, 'name') }}
                  </router-link>
                </li>
              </ul>
            </div>
            
            <div class="link-group">
              <h4 class="link-title">Company</h4>
              <ul class="link-list">
                <li><router-link to="/about" class="footer-link">{{ t('about') }}</router-link></li>
                <li><router-link to="/products" class="footer-link">{{ t('products') }}</router-link></li>
                <li><router-link to="/contact" class="footer-link">{{ t('contact') }}</router-link></li>
              </ul>
            </div>
            
            <div class="link-group">
              <h4 class="link-title">{{ t('contactUs') }}</h4>
              <ul class="contact-list">
                <li v-if="company?.email" class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <a :href="`mailto:${company.email}`" class="contact-link">{{ company.email }}</a>
                </li>
                <li v-if="company?.phone" class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <a :href="`tel:${company.phone}`" class="contact-link">{{ company.phone }}</a>
                </li>
                <li v-if="localizedValue(company, 'address')" class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
                  </svg>
                  <span class="contact-text">{{ localizedValue(company, 'address') }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <div class="container">
        <div class="footer-bottom-content">
          <p class="copyright">
            &copy; {{ new Date().getFullYear() }} {{ localizedValue(company, 'name') || 'LED Trade' }}. All rights reserved.
          </p>
          <div class="footer-nav">
            <a href="#" class="footer-nav-link">Privacy Policy</a>
            <a href="#" class="footer-nav-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useLang } from '../composables/useLang'
import api from '../api'

const { t, localizedValue } = useLang()
const company = ref(null)
const categories = ref([])

onMounted(async () => {
  try {
    company.value = await api.getCompany()
    const tree = await api.getCategoryTree()
    categories.value = tree.slice(0, 5)
  } catch (e) {}
})
</script>

<style scoped>
.site-footer {
  background: var(--gray-900);
  color: var(--white);
  margin-top: var(--spacing-2xl);
}

.footer-main {
  padding: var(--spacing-2xl) 0;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--spacing-2xl);
}

.footer-brand {
  max-width: 400px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: var(--spacing);
  margin-bottom: var(--spacing-md);
}

.logo-image {
  width: 48px;
  height: 48px;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--gray-800);
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.brand-name {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--white);
  margin: 0 0 4px 0;
}

.brand-tagline {
  font-size: var(--text-sm);
  color: var(--gray-400);
  margin: 0;
  font-weight: 500;
}

.brand-desc {
  color: var(--gray-300);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--spacing-md);
}

.social-links {
  display: flex;
  gap: var(--spacing);
}

.social-link {
  width: 40px;
  height: 40px;
  background: var(--gray-800);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gray-400);
  transition: var(--transition);
}

.social-link:hover {
  background: var(--primary);
  color: var(--white);
  transform: translateY(-2px);
}

.social-link svg {
  width: 20px;
  height: 20px;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-xl);
}

.link-group {
  min-width: 0;
}

.link-title {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--white);
  margin-bottom: var(--spacing);
}

.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.link-list li {
  margin-bottom: var(--spacing-sm);
}

.footer-link {
  color: var(--gray-300);
  font-size: var(--text-sm);
  transition: var(--transition);
  display: block;
  padding: 4px 0;
}

.footer-link:hover {
  color: var(--primary-light);
  padding-left: 8px;
}

.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing);
  color: var(--gray-300);
  font-size: var(--text-sm);
}

.contact-icon {
  width: 16px;
  height: 16px;
  color: var(--primary-light);
  flex-shrink: 0;
  margin-top: 2px;
}

.contact-link {
  color: var(--gray-300);
  transition: var(--transition);
}

.contact-link:hover {
  color: var(--primary-light);
}

.contact-text {
  line-height: var(--leading-relaxed);
}

.footer-bottom {
  background: var(--gray-800);
  padding: var(--spacing-md) 0;
  border-top: 1px solid var(--gray-700);
}

.footer-bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing);
}

.copyright {
  color: var(--gray-400);
  font-size: var(--text-sm);
  margin: 0;
}

.footer-nav {
  display: flex;
  gap: var(--spacing-md);
}

.footer-nav-link {
  color: var(--gray-400);
  font-size: var(--text-sm);
  transition: var(--transition);
}

.footer-nav-link:hover {
  color: var(--gray-200);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }
  
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .footer-main {
    padding: var(--spacing-xl) 0;
  }
  
  .footer-links {
    grid-template-columns: 1fr;
    gap: var(--spacing-md);
  }
  
  .footer-bottom-content {
    flex-direction: column;
    text-align: center;
    gap: var(--spacing-sm);
  }
  
  .footer-nav {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .brand-logo {
    flex-direction: column;
    text-align: center;
    gap: var(--spacing-sm);
  }
  
  .social-links {
    justify-content: center;
  }
}
</style>
