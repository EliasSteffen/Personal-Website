import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/ui/theme/ThemeProvider'
import { FOCUS_RING } from '@/ui/theme/tokens'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`rounded-full border border-[var(--border-subtle)] bg-transparent p-2 text-[var(--fg-muted)] backdrop-blur-md transition hover:border-[var(--border-strong)] hover:bg-[var(--glass-fill-hover)] hover:text-[var(--fg-heading)] ${FOCUS_RING}`}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark' ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </button>
  )
}
