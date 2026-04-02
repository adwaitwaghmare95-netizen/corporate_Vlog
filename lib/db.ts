import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL!)

export { sql }

// Helper to handle database errors
export function handleDbError(error: unknown): never {
  console.error('Database error:', error)
  throw new Error('Database operation failed')
}
