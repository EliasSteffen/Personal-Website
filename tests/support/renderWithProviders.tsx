import { type ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { render, type RenderOptions } from '@testing-library/react'
import { ServiceContext, type AppServices } from '@/context/ServiceContext'
import { ThemeProvider } from '@/ui/theme/ThemeProvider'
import { createMockServices } from './createMockServices'

interface RenderWithProvidersOptions extends Omit<RenderOptions, 'wrapper'> {
  route?: string
  services?: AppServices
}

export function renderWithProviders(
  ui: ReactElement,
  options: RenderWithProvidersOptions = {},
) {
  const {
    route = '/',
    services = createMockServices(),
    ...renderOptions
  } = options

  return render(ui, {
    wrapper: ({ children }) => (
      <ThemeProvider>
        <ServiceContext.Provider value={services}>
          <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
        </ServiceContext.Provider>
      </ThemeProvider>
    ),
    ...renderOptions,
  })
}
