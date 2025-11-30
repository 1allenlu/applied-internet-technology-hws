import { config } from 'dotenv'
import path from 'path'
import url from 'url'

const __dirname = path.dirname(url.fileURLToPath(import.meta.url))
config({ path: path.join(__dirname, '.env') })