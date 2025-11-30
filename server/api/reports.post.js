import Database from 'better-sqlite3'
import path from 'path'

export default defineEventHandler(async (event) => {
  const dbPath = path.resolve('./database/flood.sqlite')
  const db = new Database(dbPath)

  try {
    const body = await readBody(event)

    // Basic validation
    if (!body.location || !body.province || !body.district || !body.severity) {
      throw createError({ statusCode: 400, statusMessage: 'Missing required fields' })
    }

    const stmt = db.prepare('INSERT INTO flood_reports (location, province, district, severity, report_date) VALUES (?, ?, ?, ?, ?)')
    const info = stmt.run(body.location, body.province, body.district, body.severity, new Date().toISOString())

    return { success: true, id: info.lastInsertRowid }
  } catch (error) {
    console.error('Database error:', error)
    throw createError({ statusCode: 500, statusMessage: 'Database error' })
  } finally {
    db.close()
  }
})
