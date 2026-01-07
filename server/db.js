import initSqlJs from 'sql.js'
import bcrypt from 'bcryptjs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import fs from 'fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dataDir = join(__dirname, '..', 'data')
const dbPath = join(dataDir, 'database.db')

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

let db = null

async function initDb() {
  const SQL = await initSqlJs()
  
  // 尝试加载现有数据库
  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath)
    db = new SQL.Database(buffer)
  } else {
    db = new SQL.Database()
  }

  // 创建表
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      name_en TEXT,
      parent_id INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      image TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER,
      name TEXT NOT NULL,
      name_en TEXT,
      description TEXT,
      description_en TEXT,
      specs TEXT,
      images TEXT,
      is_featured INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      status INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS banners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      image TEXT NOT NULL,
      link TEXT,
      sort_order INTEGER DEFAULT 0,
      status INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS company (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      name_en TEXT,
      description TEXT,
      description_en TEXT,
      phone TEXT,
      email TEXT,
      address TEXT,
      address_en TEXT,
      whatsapp TEXT,
      wechat TEXT,
      logo TEXT,
      favicon TEXT,
      about_image TEXT,
      advantages TEXT,
      advantages_en TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      company TEXT,
      country TEXT,
      message TEXT,
      product_id INTEGER,
      is_read INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS hero_content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tag TEXT,
      tag_en TEXT,
      title TEXT,
      title_en TEXT,
      subtitle TEXT,
      subtitle_en TEXT,
      stat1_num TEXT,
      stat1_label TEXT,
      stat1_label_en TEXT,
      stat2_num TEXT,
      stat2_label TEXT,
      stat2_label_en TEXT,
      stat3_num TEXT,
      stat3_label TEXT,
      stat3_label_en TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // 初始化默认数据
  const userCount = db.exec('SELECT COUNT(*) as count FROM users')[0]?.values[0][0] || 0
  if (userCount === 0) {
    const hashedPassword = bcrypt.hashSync('admin123', 10)
    db.run('INSERT INTO users (username, password) VALUES (?, ?)', ['admin', hashedPassword])
  }

  const companyCount = db.exec('SELECT COUNT(*) as count FROM company')[0]?.values[0][0] || 0
  if (companyCount === 0) {
    db.run(`INSERT INTO company (name, name_en, description, description_en, phone, email, address, address_en, whatsapp, advantages, advantages_en) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      'LED照明科技有限公司',
      'LED Lighting Technology Co., Ltd.',
      '我们是一家专业从事LED照明产品研发、生产和销售的高新技术企业，拥有10年以上的行业经验。',
      'We are a high-tech enterprise specializing in R&D, production and sales of LED lighting products with over 10 years of industry experience.',
      '+86 123 4567 8900',
      'info@ledtrade.com',
      '中国广东省深圳市宝安区工业园区',
      'Industrial Park, Baoan District, Shenzhen, Guangdong, China',
      '+86 123 4567 8900',
      '工厂直供\n品质保证\n快速交货\n定制服务',
      'Factory Direct\nQuality Assurance\nFast Delivery\nCustom Service'
    ])
  }

  const heroCount = db.exec('SELECT COUNT(*) as count FROM hero_content')[0]?.values[0][0] || 0
  if (heroCount === 0) {
    db.run(`INSERT INTO hero_content (tag, tag_en, title, title_en, subtitle, subtitle_en, stat1_num, stat1_label, stat1_label_en, stat2_num, stat2_label, stat2_label_en, stat3_num, stat3_label, stat3_label_en)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      '专业LED照明解决方案',
      'Professional LED Lighting Solutions',
      '点亮世界，照亮未来',
      'Illuminate the World, Light Up the Future',
      '提供高品质LED照明产品，服务全球客户',
      'Providing high-quality LED lighting products to customers worldwide',
      '10+',
      '年行业经验',
      'Years Experience',
      '500+',
      '产品型号',
      'Product Models',
      '50+',
      '出口国家',
      'Export Countries'
    ])
  }

  saveDb()
  return db
}

function saveDb() {
  if (db) {
    const data = db.export()
    const buffer = Buffer.from(data)
    fs.writeFileSync(dbPath, buffer)
  }
}

// 辅助函数
function getAll(sql, params = []) {
  const stmt = db.prepare(sql)
  if (params.length) stmt.bind(params)
  const results = []
  while (stmt.step()) {
    results.push(stmt.getAsObject())
  }
  stmt.free()
  return results
}

function getOne(sql, params = []) {
  const stmt = db.prepare(sql)
  if (params.length) stmt.bind(params)
  let result = null
  if (stmt.step()) {
    result = stmt.getAsObject()
  }
  stmt.free()
  return result
}

function run(sql, params = []) {
  db.run(sql, params)
  saveDb()
  return { lastInsertRowid: db.exec('SELECT last_insert_rowid()')[0]?.values[0][0] }
}

export { initDb, getAll, getOne, run, saveDb }
export default { initDb, getAll, getOne, run, saveDb }
