<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h3>{{ t('sendInquiry') }}</h3>
        <button class="modal-close" @click="$emit('close')">&times;</button>
      </div>
      <form @submit.prevent="handleSubmit">
        <div class="modal-body">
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
            <textarea v-model="form.message" class="form-control"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="$emit('close')">{{ t('cancel') }}</button>
          <button type="submit" class="btn btn-primary" :disabled="loading">{{ t('submit') }}</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useLang } from '../composables/useLang'
import api from '../api'

const props = defineProps({
  productId: Number
})

const emit = defineEmits(['close', 'success'])
const { t } = useLang()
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
    await api.submitInquiry({
      ...form,
      product_id: props.productId
    })
    alert(t('inquirySuccess'))
    emit('success')
    emit('close')
  } catch (e) {
    alert(e.message)
  } finally {
    loading.value = false
  }
}
</script>
