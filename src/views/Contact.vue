<template>
  <div class="contact-page">
    <div class="container">
      <div class="contact-header">
        <h1>{{ t('contactUs') }}</h1>
        <p>{{ t('getInTouch') }}</p>
      </div>

      <div class="contact-layout">
        <div class="contact-info">
          <h3>{{ localizedValue(company, 'name') }}</h3>
          
          <div class="info-item" v-if="company?.email">
            <span class="icon">📧</span>
            <div>
              <label>{{ t('email') }}</label>
              <p>{{ company.email }}</p>
            </div>
          </div>

          <div class="info-item" v-if="company?.phone">
            <span class="icon">📞</span>
            <div>
              <label>{{ t('phone') }}</label>
              <p>{{ company.phone }}</p>
            </div>
          </div>

          <div class="info-item" v-if="company?.whatsapp">
            <span class="icon">💬</span>
            <div>
              <label>WhatsApp</label>
              <p>{{ company.whatsapp }}</p>
            </div>
          </div>

          <div class="info-item" v-if="company?.wechat">
            <span class="icon">💬</span>
            <div>
              <label>WeChat</label>
              <p>{{ company.wechat }}</p>
            </div>
          </div>

          <div class="info-item" v-if="localizedValue(company, 'address')">
            <span class="icon">📍</span>
            <div>
              <label>{{ t('address') }}</label>
              <p>{{ localizedValue(company, 'address') }}</p>
            </div>
          </div>
        </div>

        <div class="contact-form">
          <h3>{{ t('sendInquiry') }}</h3>
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label>{{ t('name') }} *</label>
              <input v-model="form.name" type="text" class="form-control" required />
            </div>
            <div class="form-group">
              <label>{{ t('email') }} *</label>
              <input v-model="form.email" type="email" class="form-control" required />
            </div>
            <div class="grid grid-2">
              <div class="form-group">
                <label>{{ t('phone') }}</label>
                <input v-model="form.phone" type="text" class="form-control" />
              </div>
              <div class="form-group">
                <label>{{ t('company') }}</label>
                <input v-model="form.company" type="text" class="form-control" />
              </div>
            </div>
            <div class="form-group">
              <label>{{ t('country') }}</label>
              <input v-model="form.country" type="text" class="form-control" />
            </div>
            <div class="form-group">
              <label>{{ t('message') }}</label>
              <textarea v-model="form.message" class="form-control" rows="5"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ t('submit') }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useLang } from '../composables/useLang'
import api from '../api'

const { t, localizedValue } = useLang()
const company = ref(null)
const loading = ref(false)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  company: '',
  country: '',
  message: ''
})

const handleSubmit = async () => {
  loading.value = true
  try {
    await api.submitInquiry(form)
    alert(t('inquirySuccess'))
    Object.keys(form).forEach(key => form[key] = '')
  } catch (e) {
    alert(e.message)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  try {
    company.value = await api.getCompany()
  } catch (e) {
    console.error(e)
  }
})
</script>

<style scoped>
.contact-page {
  padding: 40px 0;
}

.contact-header {
  text-align: center;
  margin-bottom: 40px;
}

.contact-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
}

.contact-header p {
  color: var(--secondary);
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.contact-info {
  background: var(--light);
  padding: 30px;
  border-radius: 8px;
}

.contact-info h3 {
  margin-bottom: 24px;
  font-size: 20px;
}

.info-item {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.info-item .icon {
  font-size: 24px;
}

.info-item label {
  display: block;
  font-size: 13px;
  color: var(--secondary);
  margin-bottom: 4px;
}

.info-item p {
  font-weight: 500;
}

.contact-form {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: var(--shadow);
}

.contact-form h3 {
  margin-bottom: 24px;
  font-size: 20px;
}

@media (max-width: 768px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
}
</style>
