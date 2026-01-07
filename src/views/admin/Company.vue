<template>
  <div class="company-page">
    <h1>公司信息管理</h1>
    
    <div class="card">
      <div class="card-body">
        <form @submit.prevent="handleSubmit">
          <div class="grid grid-2">
            <div class="form-group">
              <label>公司名称（中文）</label>
              <input v-model="form.name" type="text" class="form-control" />
            </div>
            <div class="form-group">
              <label>公司名称（英文）</label>
              <input v-model="form.name_en" type="text" class="form-control" />
            </div>
          </div>

          <div class="grid grid-2">
            <div class="form-group">
              <label>公司简介（中文）</label>
              <textarea v-model="form.description" class="form-control" rows="4"></textarea>
            </div>
            <div class="form-group">
              <label>公司简介（英文）</label>
              <textarea v-model="form.description_en" class="form-control" rows="4"></textarea>
            </div>
          </div>

          <div class="grid grid-2">
            <div class="form-group">
              <label>联系电话</label>
              <input v-model="form.phone" type="text" class="form-control" />
            </div>
            <div class="form-group">
              <label>邮箱地址</label>
              <input v-model="form.email" type="email" class="form-control" />
            </div>
          </div>

          <div class="grid grid-2">
            <div class="form-group">
              <label>WhatsApp</label>
              <input v-model="form.whatsapp" type="text" class="form-control" />
            </div>
            <div class="form-group">
              <label>微信号</label>
              <input v-model="form.wechat" type="text" class="form-control" />
            </div>
          </div>

          <div class="grid grid-2">
            <div class="form-group">
              <label>公司地址（中文）</label>
              <input v-model="form.address" type="text" class="form-control" />
            </div>
            <div class="form-group">
              <label>公司地址（英文）</label>
              <input v-model="form.address_en" type="text" class="form-control" />
            </div>
          </div>

          <div class="grid grid-2">
            <div class="form-group">
              <label>企业优势（中文，每行一条）</label>
              <textarea v-model="form.advantages" class="form-control" rows="4"></textarea>
            </div>
            <div class="form-group">
              <label>企业优势（英文，每行一条）</label>
              <textarea v-model="form.advantages_en" class="form-control" rows="4"></textarea>
            </div>
          </div>

          <h3 class="section-title">图片设置</h3>

          <div class="grid grid-3">
            <div class="form-group">
              <label>公司 Logo</label>
              <p class="form-hint">建议尺寸：200×60px，PNG/SVG格式，透明背景</p>
              <input type="file" @change="e => logoFile = e.target.files[0]" accept="image/*" />
              <div class="preview-box" v-if="form.logo || logoFile">
                <img :src="logoFile ? getPreviewUrl(logoFile) : form.logo" />
              </div>
            </div>
            <div class="form-group">
              <label>网站图标 (Favicon)</label>
              <p class="form-hint">建议尺寸：32×32px 或 64×64px，ICO/PNG格式</p>
              <input type="file" @change="e => faviconFile = e.target.files[0]" accept=".ico,.png,.svg,image/*" />
              <div class="preview-box preview-small" v-if="form.favicon || faviconFile">
                <img :src="faviconFile ? getPreviewUrl(faviconFile) : form.favicon" />
              </div>
            </div>
            <div class="form-group">
              <label>关于我们页面图片</label>
              <p class="form-hint">建议尺寸：800×600px，JPG/PNG格式</p>
              <input type="file" @change="e => aboutImageFile = e.target.files[0]" accept="image/*" />
              <div class="preview-box" v-if="form.about_image || aboutImageFile">
                <img :src="aboutImageFile ? getPreviewUrl(aboutImageFile) : form.about_image" />
              </div>
            </div>
          </div>

          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? '保存中...' : '保存' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import api from '../../api'

const loading = ref(false)
const logoFile = ref(null)
const faviconFile = ref(null)
const aboutImageFile = ref(null)

const form = reactive({
  name: '', name_en: '',
  description: '', description_en: '',
  phone: '', email: '',
  address: '', address_en: '',
  whatsapp: '', wechat: '',
  logo: '', favicon: '', about_image: '',
  advantages: '', advantages_en: ''
})

const getPreviewUrl = (file) => {
  return URL.createObjectURL(file)
}

const handleSubmit = async () => {
  loading.value = true
  try {
    const formData = new FormData()
    Object.keys(form).forEach(key => {
      if (!['logo', 'favicon', 'about_image'].includes(key)) {
        formData.append(key, form[key] || '')
      }
    })
    if (logoFile.value) formData.append('logo', logoFile.value)
    if (faviconFile.value) formData.append('favicon', faviconFile.value)
    if (aboutImageFile.value) formData.append('about_image', aboutImageFile.value)

    await api.updateCompany(formData)
    alert('保存成功')
    // 刷新数据
    const data = await api.getCompany()
    Object.keys(form).forEach(key => {
      form[key] = data[key] || ''
    })
    logoFile.value = null
    faviconFile.value = null
    aboutImageFile.value = null
  } catch (e) {
    alert(e.message)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  try {
    const data = await api.getCompany()
    Object.keys(form).forEach(key => {
      if (data[key]) form[key] = data[key]
    })
  } catch (e) {
    console.error(e)
  }
})
</script>

<style scoped>
.company-page h1 {
  margin-bottom: 24px;
}

.section-title {
  margin: 30px 0 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
  font-size: 18px;
}

.form-hint {
  font-size: 12px;
  color: var(--secondary);
  margin: 4px 0 8px;
}

.preview-box {
  margin-top: 10px;
  width: 120px;
  height: 90px;
  border: 1px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
}

.preview-box.preview-small {
  width: 64px;
  height: 64px;
}

.preview-box img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
