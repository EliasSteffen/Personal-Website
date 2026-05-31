import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppRouter } from '@/ui/AppRouter'
import { ServiceContext } from '@/context/ServiceContext'
import type { RuntimeDependencies } from '@/composition/runtime-dependencies'
import { ThemeProvider } from '@/ui/theme/ThemeProvider'

/** Vite `base` without trailing slash; undefined at site root. */
const routerBasename =
  import.meta.env.BASE_URL === '/'
    ? undefined
    : import.meta.env.BASE_URL.replace(/\/$/, '')

interface AppProps {
  dependencies: RuntimeDependencies
}

export function App({ dependencies }: AppProps) {
  return (
    <ThemeProvider>
      <ServiceContext.Provider value={dependencies}>
        <BrowserRouter {...(routerBasename ? { basename: routerBasename } : {})}>
          <AppRouter />
        </BrowserRouter>
        <Toaster richColors position="top-right" />
      </ServiceContext.Provider>
    </ThemeProvider>
  )
}
