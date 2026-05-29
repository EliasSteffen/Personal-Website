import { useTheme } from '@/ui/theme/ThemeProvider'

/** liquid-glass-react overLight — improves refraction on pale backgrounds (admin, light theme). */
export function useGlassOverLight(): boolean {
  const { theme } = useTheme()
  return theme === 'light'
}
