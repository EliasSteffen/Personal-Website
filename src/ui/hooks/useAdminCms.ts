import { useCallback, useEffect, useMemo, useState } from 'react'
import { REQUEST_TIMEOUTS_MS } from '@/config/constants'
import {
  createLoadAdminCmsUseCase,
  createRemoveEntityUseCases,
  createUpsertCertificateUseCase,
  createUpsertExperienceUseCase,
  createUpsertProfileUseCase,
  createUpsertProjectUseCaseForAdmin,
  createUpsertSkillCategoryUseCase,
  type AdminCmsPayload,
} from '@/application/use-cases'
import { useServices } from '@/hooks/useServices'
import { withTimeout } from '@/ui/hooks/withTimeout'

interface AdminCmsState {
  loading: boolean
  error: string | null
  data: AdminCmsPayload
}

const EMPTY_ADMIN_DATA: AdminCmsPayload = {
  profile: null,
  projects: [],
  experiences: [],
  certificates: [],
  skills: [],
}

export function useAdminCms() {
  const { portfolioRepository } = useServices()
  const loadCms = useMemo(
    () => createLoadAdminCmsUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const upsertProfile = useMemo(
    () => createUpsertProfileUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const upsertProject = useMemo(
    () => createUpsertProjectUseCaseForAdmin(portfolioRepository),
    [portfolioRepository],
  )
  const upsertExperience = useMemo(
    () => createUpsertExperienceUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const upsertCertificate = useMemo(
    () => createUpsertCertificateUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const upsertSkillCategory = useMemo(
    () => createUpsertSkillCategoryUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const removeEntities = useMemo(
    () => createRemoveEntityUseCases(portfolioRepository),
    [portfolioRepository],
  )
  const [state, setState] = useState<AdminCmsState>({
    loading: true,
    error: null,
    data: EMPTY_ADMIN_DATA,
  })

  const refresh = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }))
    try {
      const data = await withTimeout(
        loadCms(),
        REQUEST_TIMEOUTS_MS.ADMIN_LOAD,
        'Admin CMS request timed out. Verify backend setup and try again.',
      )
      setState({ loading: false, data, error: null })
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load CMS data.'
      setState({ loading: false, data: EMPTY_ADMIN_DATA, error: message })
    }
  }, [loadCms])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return {
    ...state,
    refresh,
    upsertProfile,
    upsertProject,
    upsertExperience,
    upsertCertificate,
    upsertSkillCategory,
    ...removeEntities,
  }
}
