import { clsx } from 'clsx'
import { ADMIN_SECTION_ITEMS } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { FOCUS_RING, TEXT_BODY, TEXT_MUTED } from '@/ui/theme/tokens'

export function AdminSectionNav() {
  return (
    <nav
      aria-label="Admin CMS sections"
      className="sticky top-0 z-20 -mx-1 mb-6 md:top-[4.5rem]"
    >
      <GlassSurface variant="soft" wrapperClassName="w-full" className="rounded-xl p-2">
        <ul className="flex gap-1 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {ADMIN_SECTION_ITEMS.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                className={clsx(
                  'block rounded-lg px-3 py-2 text-sm font-medium transition',
                  TEXT_MUTED,
                  'hover:bg-[var(--glass-fill-hover)] hover:text-[var(--fg-heading)]',
                  FOCUS_RING,
                )}
              >
                <span className={TEXT_BODY}>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </GlassSurface>
    </nav>
  )
}
