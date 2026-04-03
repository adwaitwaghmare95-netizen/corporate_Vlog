import { execSync } from 'child_process'
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync, readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(__dirname, '..')
const outputDir = join(projectRoot, 'public', 'downloads')

// Create output directory
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true })
}

console.log('Creating submission ZIP files...\n')

// Helper to run zip command
function createZip(name, paths, excludes = []) {
  const zipPath = join(outputDir, `${name}.zip`)
  const excludeArgs = excludes.map(e => `-x "${e}"`).join(' ')
  
  try {
    // Remove existing zip
    execSync(`rm -f "${zipPath}"`, { cwd: projectRoot })
    
    // Create zip
    const cmd = `zip -r "${zipPath}" ${paths.join(' ')} ${excludeArgs}`
    execSync(cmd, { cwd: projectRoot, stdio: 'pipe' })
    console.log(`✓ Created ${name}.zip`)
    return true
  } catch (error) {
    console.error(`✗ Failed to create ${name}.zip:`, error.message)
    return false
  }
}

// 1. Frontend ZIP - app (excluding api), components, public
createZip('frontend', [
  'app',
  'components', 
  'public'
], ['app/api/*'])

// 2. Backend ZIP - lib folder
createZip('backend', ['lib'])

// 3. RestAPI ZIP - app/api folder
createZip('restapi', ['app/api'])

// 4. Database SQL ZIP - scripts folder (only SQL files)
createZip('database-sql', ['scripts/*.sql'])

console.log('\n✅ All ZIP files created in /public/downloads/')
console.log('\nDownload links (after deployment):')
console.log('- Frontend: /downloads/frontend.zip')
console.log('- Backend: /downloads/backend.zip')  
console.log('- RestAPI: /downloads/restapi.zip')
console.log('- Database SQL: /downloads/database-sql.zip')
