export const PAGE_TEXT =
  'text-[var(--fg)] selection:bg-violet-500/30 selection:text-[var(--fg-heading)]'

/** Solid page fill — use on body or admin; avoid on shells that render AmbientBackground. */
export const PAGE_BACKGROUND =
  `bg-[var(--page-bg)] ${PAGE_TEXT}`

/** Portfolio / auth shells: ambient is fixed at z-0; body supplies --page-bg underneath. */
export const PAGE_SHELL = `relative min-h-dvh ${PAGE_TEXT}`

export const AMBIENT_GRADIENT =
  'pointer-events-none fixed inset-0 z-0 overflow-hidden'

export const SECTION_CONTAINER = 'mx-auto w-full max-w-6xl px-6 sm:px-10'

export const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500'

export const DISPLAY_GRADIENT = 'display-gradient animate-shimmer bg-[length:200%_auto]'

export const TEXT_HEADING = 'text-[var(--fg-heading)]'

export const TEXT_MUTED = 'text-[var(--fg-muted)]'

export const TEXT_SUBTLE = 'text-[var(--fg-subtle)]'

export const TEXT_BODY = 'text-[var(--fg-body)]'

export const BORDER_SUBTLE = 'border-[var(--border-subtle)]'

export const SURFACE_HEADER = 'bg-[var(--header-bg)] backdrop-blur-xl'

export const NAV_LINK =
  'relative rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--fg-muted)] transition hover:text-[var(--fg-heading)]'

export const NAV_LINK_ACTIVE = 'text-[var(--fg-heading)]'

export const NAV_PILL_ACTIVE = 'nav-pill-glass'

export const BUTTON_PRIMARY =
  'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_40px_rgba(139,92,246,0.35)] transition hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(139,92,246,0.5)] active:scale-[0.98]'

export const BUTTON_GHOST =
  'inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--fg-body)] backdrop-blur-sm transition hover:border-[var(--border-strong)] hover:bg-[var(--glass-fill-hover)]'

export const INPUT_GLASS =
  'w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] backdrop-blur-xl focus:border-violet-400/50 focus:outline-none'

export const BUTTON_DANGER =
  'rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm font-semibold text-rose-500 transition hover:bg-rose-500/20'

export const LABEL_CAPS =
  'text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-label)]'

export const SKELETON = 'animate-pulse rounded-lg bg-[var(--skeleton-bg)]'

/** Border-only fallback when liquid glass is unavailable — prefer GlassSurface */
export const OUTLINE_CARD =
  'rounded-2xl border border-[var(--border-subtle)] bg-transparent transition duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--glass-fill)]'

/** Mobile: bottom nav clearance. Desktop: top floating nav clearance. */
export const NAVBAR_OFFSET =
  'pb-[5.75rem] max-md:pb-[max(5.75rem,env(safe-area-inset-bottom))] md:pb-0 md:pt-[4.5rem]'

export const FOOTER_NAVBAR_CLEARANCE = 'max-md:pb-2'
