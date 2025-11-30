import path from 'path'
import fs from 'fs/promises'

export default defineEventHandler(async (event) => {
  try {
    const dbPath = path.resolve('./database/thai_province.json')
    const data = await fs.readFile(dbPath, 'utf-8')
    const provincesData = JSON.parse(data)
    const provinceNames = provincesData.map(p => p.name_en)
    return provinceNames
  } catch (error) {
    console.error('API error:', error)
    throw createError({ statusCode: 500, statusMessage: 'Internal Server Error' })
  }
})
