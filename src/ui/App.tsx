import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppRouter } from '@/ui/AppRouter'
import { ServiceContext } from '@/context/ServiceContext'
import type { RuntimeDependencies } from '@/composition/runtime-dependencies'
import { ThemeProvider } from '@/ui/theme/ThemeProvider'

interface AppProps {
  dependencies: RuntimeDependencies
}

export function App({ dependencies }: AppProps) {
  return (
    <ThemeProvider>
      <ServiceContext.Provider value={dependencies}>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
        <Toaster richColors position="top-right" />
      </ServiceContext.Provider>
    </ThemeProvider>
  )
}
