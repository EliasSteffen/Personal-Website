import { Moon, Sun } from 'lucide-react'
import { GlassChip } from '@/ui/components/GlassChip'
import { useTheme } from '@/ui/theme/ThemeProvider'
import { FOCUS_RING } from '@/ui/theme/tokens'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <GlassChip cornerRadius={999}>
      <button
        type="button"
        onClick={toggleTheme}
        className={`rounded-full p-2 text-[var(--fg-muted)] transition hover:text-[var(--fg-heading)] ${FOCUS_RING}`}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
      </button>
    </GlassChip>
  )
}
