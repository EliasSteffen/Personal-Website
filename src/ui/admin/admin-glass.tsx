import type { ReactNode } from 'react'
import { GlassChip } from '@/ui/components/GlassChip'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { useGlassOverLight } from '@/ui/hooks/useGlassOverLight'
import {
  BUTTON_DANGER,
  FOCUS_RING,
  INPUT_GLASS,
  TEXT_BODY,
  TEXT_HEADING,
  TEXT_MUTED,
} from '@/ui/theme/tokens'

export function AdminSectionCard({
  id,
  title,
  description,
  children,
}: {
  id?: string
  title: string
  description: string
  children: ReactNode
}) {
  const overLight = useGlassOverLight()

  return (
    <GlassSurface
      variant="elevated"
      overLight={overLight}
      wrapperClassName="w-full"
      className="rounded-2xl p-5 sm:p-6"
    >
      <section id={id}>
        <header className="mb-4">
          <h2 className={`text-xl font-semibold tracking-tight ${TEXT_HEADING}`}>{title}</h2>
          <p className={`mt-1 text-sm ${TEXT_MUTED}`}>{description}</p>
        </header>
        {children}
      </section>
    </GlassSurface>
  )
}

export function AdminField({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className={`block text-sm font-medium ${TEXT_BODY}`}>
      {label}
      <div className="mt-1">{children}</div>
    </label>
  )
}

export function AdminActionButton({
  children,
  type = 'button',
  onClick,
  disabled = false,
  tone = 'default',
}: {
  children: ReactNode
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
  tone?: 'default' | 'danger'
}) {
  const toneClass =
    tone === 'danger'
      ? BUTTON_DANGER
      : `${TEXT_HEADING} hover:bg-[var(--glass-fill-hover)]`

  return (
    <GlassChip className="inline-block">
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`rounded-xl bg-transparent px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${toneClass} ${FOCUS_RING}`}
      >
        {children}
      </button>
    </GlassChip>
  )
}

export const adminInputClass = INPUT_GLASS

export function AdminEntitySelect({ children }: { children: ReactNode }) {
  return <div className="inline-block max-w-xs">{children}</div>
}
