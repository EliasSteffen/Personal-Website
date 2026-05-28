import './index.css'
import { bootstrapApp } from '@/composition/bootstrap'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Missing root element')
}

bootstrapApp(rootElement)
