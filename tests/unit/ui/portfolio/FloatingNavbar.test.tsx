import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { ServiceContext } from '@/context/ServiceContext'
import { ThemeProvider } from '@/ui/theme/ThemeProvider'
import { FloatingNavbar } from '@/ui/portfolio/FloatingNavbar'
import { GlassContainerProvider } from '@/ui/theme/GlassContainerContext'
import { createMockServices } from '../../../support/createMockServices'

function renderNavbar(route = '/') {
  const services = createMockServices({
    auth: {
      isAuthenticated: () => true,
      getCurrentSession: async () => ({ userId: 'owner', email: 'owner@example.com' }),
      signInWithEmailPassword: async () => undefined,
      signOut: vi.fn(async () => undefined),
    },
  })

  return render(
    <ThemeProvider>
      <ServiceContext.Provider value={services}>
        <GlassContainerProvider>
          <MemoryRouter initialEntries={[route]}>
            <div className="min-h-dvh">
              <FloatingNavbar />
            </div>
          </MemoryRouter>
        </GlassContainerProvider>
      </ServiceContext.Provider>
    </ThemeProvider>,
  )
}

describe('FloatingNavbar', () => {
  it('uses bottom positioning and rectangular wrapper on mobile viewport', () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('min-width: 768px') ? false : true,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    const { container } = renderNavbar()
    const header = container.querySelector('header')
    expect(header?.className).toContain('bottom-0')
    expect(header?.className).toContain('md:top-0')

    const wrapper = container.querySelector('.liquid-glass-root--nav-3d')
    expect(wrapper?.className).toContain('rounded-xl')
    expect(wrapper?.className).toContain('md:rounded-full')
  })

  it('shows Admin link when authenticated on desktop nav', async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('min-width: 768px'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    renderNavbar('/admin')
    expect(await screen.findByRole('link', { name: 'Admin' })).toBeInTheDocument()
  })

  it('shows Admin link in mobile menu when authenticated', async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('min-width: 768px') ? false : true,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    const { user } = await import('@testing-library/user-event').then((mod) => ({
      user: mod.default.setup(),
    }))
    renderNavbar('/admin')
    await user.click(screen.getByRole('button', { name: /toggle navigation/i }))
    const mobileNav = await screen.findByRole('navigation', {
      name: 'Portfolio pages mobile',
    })
    expect(within(mobileNav).getByRole('link', { name: 'Admin' })).toBeInTheDocument()
  })

  it('removes mobile menu from DOM when closed so toolbar glass does not keep expanded height', async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('min-width: 768px') ? false : true,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    const { user } = await import('@testing-library/user-event').then((mod) => ({
      user: mod.default.setup(),
    }))
    const { container } = renderNavbar()
    const toggle = screen.getByRole('button', { name: /toggle navigation/i })

    await user.click(toggle)
    expect(screen.getByRole('navigation', { name: 'Portfolio pages mobile' })).toBeInTheDocument()

    await user.click(toggle)
    expect(screen.queryByRole('navigation', { name: 'Portfolio pages mobile' })).not.toBeInTheDocument()

    const navGlassRoots = container.querySelectorAll('.liquid-glass-root--nav-3d')
    expect(navGlassRoots).toHaveLength(1)
  })

  it('uses pill-shaped classes on mobile nav links', async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('min-width: 768px') ? false : true,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    const { user } = await import('@testing-library/user-event').then((mod) => ({
      user: mod.default.setup(),
    }))
    renderNavbar()
    await user.click(screen.getByRole('button', { name: /toggle navigation/i }))

    const mobileNav = await screen.findByRole('navigation', {
      name: 'Portfolio pages mobile',
    })
    const homeLink = within(mobileNav).getByRole('link', { name: 'Home' })
    expect(homeLink.className).toContain('rounded-full')
  })
})
