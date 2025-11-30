import path from 'path'
import fs from 'fs/promises'

export default defineEventHandler(async (event) => {
  try {
    const { province } = getQuery(event)
    if (!province) {
      throw createError({ statusCode: 400, statusMessage: 'Province is required' })
    }

    const dbPath = path.resolve('./database/thai_province.json')
    const data = await fs.readFile(dbPath, 'utf-8')
    const provincesData = JSON.parse(data)

    const selectedProvince = provincesData.find(p => p.name_en === province)

    if (!selectedProvince) {
      return []
    }

    return selectedProvince.districts.map(d => d.name_en)
  } catch (error) {
    console.error('API error:', error)
    throw createError({ statusCode: 500, statusMessage: 'Internal Server Error' })
  }
})
