<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-info">
          <span class="footer-logo">{{ localizedValue(company, 'name') || 'LED Trade' }}</span>
          <span class="footer-divider">|</span>
          <span v-if="company?.email">📧 {{ company.email }}</span>
          <span v-if="company?.phone">📞 {{ company.phone }}</span>
          <span v-if="company?.whatsapp">💬 {{ company.whatsapp }}</span>
        </div>
        <div class="footer-links">
          <router-link to="/">{{ t('home') }}</router-link>
          <router-link to="/products">{{ t('products') }}</router-link>
          <router-link to="/about">{{ t('about') }}</router-link>
          <router-link to="/contact">{{ t('contact') }}</router-link>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; {{ new Date().getFullYear() }} {{ localizedValue(company, 'name') }}. All rights reserved.</p>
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

onMounted(async () => {
  try {
    company.value = await api.getCompany()
  } catch (e) {}
})
</script>

<style scoped>
.site-footer {
  background: var(--dark);
  color: #fff;
  padding: 30px 0 20px;
  margin-top: 60px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #334155;
}

.footer-info {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.footer-logo {
  font-size: 18px;
  font-weight: 600;
}

.footer-divider {
  color: #475569;
}

.footer-info span {
  font-size: 14px;
  color: #94a3b8;
}

.footer-links {
  display: flex;
  gap: 24px;
}

.footer-links a {
  color: #94a3b8;
  font-size: 14px;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: #fff;
}

.footer-bottom {
  margin-top: 20px;
  text-align: center;
  color: #64748b;
  font-size: 13px;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
  }

  .footer-info {
    justify-content: center;
  }

  .footer-links {
    justify-content: center;
  }
}
</style>
