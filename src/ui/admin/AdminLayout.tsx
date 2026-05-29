import type { PropsWithChildren } from 'react'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { useGlassOverLight } from '@/ui/hooks/useGlassOverLight'
import { AdminSectionNav } from '@/ui/admin/AdminSectionNav'
import {
  LABEL_CAPS,
  SECTION_CONTAINER,
  TEXT_HEADING,
  TEXT_MUTED,
} from '@/ui/theme/tokens'

interface AdminLayoutProps extends PropsWithChildren {
  heading: string
  description: string
}

export function AdminLayout({ heading, description, children }: AdminLayoutProps) {
  const overLight = useGlassOverLight()

  return (
    <div className={`${SECTION_CONTAINER} relative z-10 py-8 md:py-10`}>
      <header className="mb-6">
        <GlassSurface
          variant="elevated"
          overLight={overLight}
          cornerRadius={20}
          className="w-full p-6"
        >
          <p className={LABEL_CAPS}>Owner CMS</p>
          <h1 className={`mt-2 text-3xl font-semibold tracking-tight ${TEXT_HEADING}`}>
            {heading}
          </h1>
          <p className={`mt-2 max-w-3xl text-sm ${TEXT_MUTED}`}>{description}</p>
        </GlassSurface>
      </header>

      <AdminSectionNav />

      <div className="space-y-6">{children}</div>
    </div>
  )
}
