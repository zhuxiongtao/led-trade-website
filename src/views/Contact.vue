<template>
  <div class="contact-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <div class="header-content">
          <nav class="breadcrumb">
            <router-link to="/" class="breadcrumb-link">{{ t('home') }}</router-link>
            <svg class="breadcrumb-separator" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
            <span class="breadcrumb-current">{{ t('contactUs') }}</span>
          </nav>
          <h1 class="page-title">{{ t('contactUs') }}</h1>
          <p class="page-subtitle">{{ t('getInTouch') }} - We're here to help with your LED requirements</p>
        </div>
      </div>
    </div>

    <!-- Contact Content -->
    <div class="page-content">
      <div class="container">
        <div class="contact-layout">
          <!-- Contact Information -->
          <div class="contact-info-section">
            <div class="info-card">
              <div class="info-header">
                <h3>{{ localizedValue(company, 'name') }}</h3>
                <p class="company-tagline">Professional LED Solutions Provider</p>
              </div>
              
              <div class="info-content">
                <div class="info-item" v-if="company?.email">
                  <div class="info-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div class="info-details">
                    <label>{{ t('email') }}</label>
                    <a :href="`mailto:${company.email}`" class="info-value">{{ company.email }}</a>
                  </div>
                </div>

                <div class="info-item" v-if="company?.phone">
                  <div class="info-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div class="info-details">
                    <label>{{ t('phone') }}</label>
                    <a :href="`tel:${company.phone}`" class="info-value">{{ company.phone }}</a>
                  </div>
                </div>

                <div class="info-item" v-if="company?.whatsapp">
                  <div class="info-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <div class="info-details">
                    <label>WhatsApp</label>
                    <a :href="`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, '')}`" target="_blank" class="info-value">{{ company.whatsapp }}</a>
                  </div>
                </div>

                <div class="info-item" v-if="company?.wechat">
                  <div class="info-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <div class="info-details">
                    <label>WeChat</label>
                    <span class="info-value">{{ company.wechat }}</span>
                  </div>
                </div>

                <div class="info-item" v-if="localizedValue(company, 'address')">
                  <div class="info-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <div class="info-details">
                    <label>{{ t('address') }}</label>
                    <span class="info-value">{{ localizedValue(company, 'address') }}</span>
                  </div>
                </div>
              </div>

              <div class="business-hours">
                <h4>Business Hours</h4>
                <div class="hours-list">
                  <div class="hours-item">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div class="hours-item">
                    <span>Saturday</span>
                    <span>9:00 AM - 12:00 PM</span>
                  </div>
                  <div class="hours-item">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="contact-form-section">
            <div class="form-card">
              <div class="form-header">
                <h3>{{ t('sendInquiry') }}</h3>
                <p>Fill out the form below and we'll get back to you within 24 hours</p>
              </div>
              
              <form @submit.prevent="handleSubmit" class="contact-form">
                <div class="form-row">
                  <div class="form-group">
                    <label>{{ t('name') }} <span class="required">*</span></label>
                    <input v-model="form.name" type="text" class="form-control" required placeholder="Your full name" />
                  </div>
                  <div class="form-group">
                    <label>{{ t('email') }} <span class="required">*</span></label>
                    <input v-model="form.email" type="email" class="form-control" required placeholder="your@email.com" />
                  </div>
                </div>
                
                <div class="form-row">
                  <div class="form-group">
                    <label>{{ t('phone') }}</label>
                    <input v-model="form.phone" type="text" class="form-control" placeholder="+1 (555) 123-4567" />
                  </div>
                  <div class="form-group">
                    <label>{{ t('company') }}</label>
                    <input v-model="form.company" type="text" class="form-control" placeholder="Your company name" />
                  </div>
                </div>
                
                <div class="form-group">
                  <label>{{ t('country') }}</label>
                  <input v-model="form.country" type="text" class="form-control" placeholder="Your country" />
                </div>
                
                <div class="form-group">
                  <label>{{ t('message') }}</label>
                  <textarea v-model="form.message" class="form-control" rows="6" placeholder="Tell us about your LED requirements, project details, quantity needed, etc."></textarea>
                </div>
                
                <div class="form-actions">
                  <button type="submit" class="btn btn-primary btn-lg" :disabled="loading">
                    <svg v-if="loading" class="btn-icon animate-spin" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd" />
                    </svg>
                    <svg v-else class="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                    {{ loading ? 'Sending...' : t('submit') }}
                  </button>
                  <p class="form-note">
                    <svg class="note-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                    </svg>
                    We respect your privacy and will never share your information with third parties.
                  </p>
                </div>
              </form>
            </div>
          </div>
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
  min-height: 100vh;
  background: var(--gray-50);
}

.page-header {
  background: var(--white);
  border-bottom: 1px solid var(--border);
  padding: var(--spacing-xl) 0;
}

.header-content {
  text-align: center;
}

.breadcrumb {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing);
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
}

.page-title {
  font-size: var(--text-5xl);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
  line-height: var(--leading-tight);
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: var(--text-lg);
}

.page-content {
  padding: var(--spacing-2xl) 0;
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  align-items: start;
}

.contact-info-section {
  position: sticky;
  top: var(--spacing-xl);
}

.info-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.info-header {
  background: var(--primary-gradient);
  color: var(--white);
  padding: var(--spacing-xl);
  text-align: center;
}

.info-header h3 {
  font-size: var(--text-2xl);
  font-weight: 800;
  margin-bottom: var(--spacing-sm);
}

.company-tagline {
  font-size: var(--text-sm);
  opacity: 0.9;
  font-weight: 500;
}

.info-content {
  padding: var(--spacing-xl) var(--spacing-md);
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing);
  border-radius: var(--radius);
  transition: var(--transition);
}

.info-item:hover {
  background: var(--gray-50);
}

.info-icon {
  width: 48px;
  height: 48px;
  background: var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-icon svg {
  width: 24px;
  height: 24px;
  color: var(--white);
}

.info-details {
  flex: 1;
}

.info-details label {
  display: block;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--spacing-sm);
}

.info-value {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: none;
  transition: var(--transition);
}

a.info-value:hover {
  color: var(--primary);
}

.business-hours {
  padding: var(--spacing-md);
  background: var(--gray-50);
  border-top: 1px solid var(--border);
}

.business-hours h4 {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing);
  text-align: center;
}

.hours-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.hours-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing);
  background: var(--white);
  border-radius: var(--radius);
  font-size: var(--text-sm);
}

.hours-item span:first-child {
  font-weight: 600;
  color: var(--text-primary);
}

.hours-item span:last-child {
  color: var(--text-secondary);
}

.contact-form-section {
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.form-header {
  background: var(--gray-50);
  padding: var(--spacing-xl);
  border-bottom: 1px solid var(--border);
  text-align: center;
}

.form-header h3 {
  font-size: var(--text-2xl);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.form-header p {
  color: var(--text-secondary);
  font-size: var(--text-base);
}

.contact-form {
  padding: var(--spacing-xl);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing);
}

.form-group {
  margin-bottom: var(--spacing);
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: 600;
  font-size: var(--text-sm);
  color: var(--text-primary);
}

.required {
  color: var(--danger);
}

.form-control {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid var(--border);
  border-radius: var(--radius);
  font-size: var(--text-base);
  line-height: var(--leading-normal);
  color: var(--text-primary);
  background: var(--white);
  transition: var(--transition);
}

.form-control:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-control::placeholder {
  color: var(--text-muted);
}

textarea.form-control {
  min-height: 140px;
  resize: vertical;
}

.form-actions {
  text-align: center;
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border);
}

.submit-btn {
  min-width: 200px;
  margin-bottom: var(--spacing);
}

.btn-icon {
  width: 20px;
  height: 20px;
}

.form-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  color: var(--text-muted);
  font-size: var(--text-sm);
  margin: 0;
}

.note-icon {
  width: 16px;
  height: 16px;
  color: var(--primary);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .contact-layout {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }
  
  .contact-info-section {
    position: static;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: var(--spacing-md) 0;
  }
  
  .page-title {
    font-size: var(--text-4xl);
  }
  
  .page-content {
    padding: var(--spacing-xl) 0;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  
  .info-header {
    padding: var(--spacing-md);
  }
  
  .info-content {
    padding: var(--spacing-md);
  }
  
  .contact-form {
    padding: var(--spacing-md);
  }
  
  .form-header {
    padding: var(--spacing-md);
  }
  
  .breadcrumb {
    justify-content: flex-start;
  }
}

@media (max-width: 640px) {
  .info-item {
    flex-direction: column;
    text-align: center;
  }
  
  .hours-item {
    flex-direction: column;
    gap: var(--spacing-sm);
    text-align: center;
  }
  
  .form-actions {
    padding-top: var(--spacing);
  }
  
  .submit-btn {
    width: 100%;
  }
}
</style>
