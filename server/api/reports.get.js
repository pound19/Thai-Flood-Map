import Database from 'better-sqlite3'
import path from 'path'

export default defineEventHandler(async (event) => {
  const dbPath = path.resolve('./database/flood.sqlite')
  const db = new Database(dbPath, { readonly: true })

  try {
    const reports = db.prepare('SELECT location, province, district, severity, latitude, longitude FROM flood_reports WHERE latitude IS NOT NULL AND longitude IS NOT NULL').all()
    return reports
  } catch (error) {
    console.error('Database error:', error)
    throw createError({ statusCode: 500, statusMessage: 'Database error' })
  } finally {
    db.close()
  }
})