import { Router } from 'express'
import { getOne, run } from '../db.js'
import { authMiddleware } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'

const router = Router()

router.get('/', (req, res) => {
  const company = getOne('SELECT * FROM company WHERE id = 1')
  res.json(company || {})
})

router.put('/', authMiddleware, upload.fields([
  { name: 'logo', maxCount: 1 },
  { name: 'favicon', maxCount: 1 },
  { name: 'about_image', maxCount: 1 }
]), (req, res) => {
  const company = getOne('SELECT * FROM company WHERE id = 1')
  const { name, name_en, description, description_en, phone, email, address, address_en, whatsapp, wechat, advantages, advantages_en } = req.body

  const logo = req.files?.logo?.[0] ? `/uploads/${req.files.logo[0].filename}` : company?.logo
  const favicon = req.files?.favicon?.[0] ? `/uploads/${req.files.favicon[0].filename}` : company?.favicon
  const about_image = req.files?.about_image?.[0] ? `/uploads/${req.files.about_image[0].filename}` : company?.about_image

  if (company) {
    run(`
      UPDATE company SET name = ?, name_en = ?, description = ?, description_en = ?, phone = ?, email = ?, address = ?, address_en = ?, whatsapp = ?, wechat = ?, logo = ?, favicon = ?, about_image = ?, advantages = ?, advantages_en = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = 1
    `, [name, name_en, description, description_en, phone, email, address, address_en, whatsapp, wechat, logo, favicon, about_image, advantages, advantages_en])
  } else {
    run(`
      INSERT INTO company (id, name, name_en, description, description_en, phone, email, address, address_en, whatsapp, wechat, logo, favicon, about_image, advantages, advantages_en)
      VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [name, name_en, description, description_en, phone, email, address, address_en, whatsapp, wechat, logo, favicon, about_image, advantages, advantages_en])
  }

  res.json({ message: '更新成功' })
})

export default router
