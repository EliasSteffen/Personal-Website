import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/dm-sans/latin-400-italic.css'
import '@fontsource/syne/latin-500.css'
import '@fontsource/syne/latin-600.css'
import '@fontsource/syne/latin-700.css'
import '@fontsource/syne/latin-800.css'
import './index.css'
import { bootstrapApp } from '@/composition/bootstrap'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Missing root element')
}

bootstrapApp(rootElement)
