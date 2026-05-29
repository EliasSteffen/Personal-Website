import { useEffect, useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { format, parseISO } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import { ADMIN_SECTION_IDS, APP_TITLE, ROUTES } from '@/config/constants'
import { useServices } from '@/hooks/useServices'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { useDocumentMetadata } from '@/ui/hooks/useDocumentMetadata'
import { useAdminCms } from '@/ui/hooks/useAdminCms'
import {
  AdminActionButton,
  AdminEntitySelect,
  AdminField,
  AdminSectionCard,
  adminInputClass,
} from '@/ui/admin/admin-glass'
import { AdminLayout } from '@/ui/admin/AdminLayout'
import { Dashboard } from '@/ui/admin/Dashboard'
import {
  mapCertificateFormValues,
  mapExperienceFormValues,
  mapProfileFormValues,
  mapProjectFormValues,
  mapSkillCategoryFormValues,
} from '@/ui/admin/admin-mappers'
import {
  certificateFormSchema,
  experienceFormSchema,
  profileFormSchema,
  projectFormSchema,
  skillCategoryFormSchema,
  type CertificateFormValues,
  type ExperienceFormValues,
  type ProfileFormValues,
  type ProjectFormValues,
  type SkillCategoryFormValues,
} from '@/ui/admin/admin-form-schemas'
import {
  FOCUS_RING,
  TEXT_BODY,
  TEXT_HEADING,
  TEXT_MUTED,
} from '@/ui/theme/tokens'

function dateInputFromIso(iso: string): string {
  return format(parseISO(iso), 'yyyy-MM-dd')
}

function ErrorText({ message }: { message: string | undefined }) {
  if (!message) {
    return null
  }
  return <p className="mt-1 text-xs text-rose-500">{message}</p>
}

export function AdminPage() {
  const navigate = useNavigate()
  const { auth } = useServices()
  const cms = useAdminCms()
  const [selectedProjectId, setSelectedProjectId] = useState<string>('')
  const [selectedExperienceId, setSelectedExperienceId] = useState<string>('')
  const [selectedCertificateId, setSelectedCertificateId] = useState<string>('')
  const [selectedSkillId, setSelectedSkillId] = useState<string>('')

  useDocumentMetadata({
    title: `Admin | ${APP_TITLE}`,
    description: 'Owner-only admin CMS for portfolio content management.',
  })

  const selectedProject = useMemo(
    () => cms.data.projects.find((project) => project.id === selectedProjectId) ?? null,
    [cms.data.projects, selectedProjectId],
  )
  const selectedExperience = useMemo(
    () =>
      cms.data.experiences.find((experience) => experience.id === selectedExperienceId) ??
      null,
    [cms.data.experiences, selectedExperienceId],
  )
  const selectedCertificate = useMemo(
    () =>
      cms.data.certificates.find(
        (certificate) => certificate.id === selectedCertificateId,
      ) ?? null,
    [cms.data.certificates, selectedCertificateId],
  )
  const selectedSkillCategory = useMemo(
    () => cms.data.skills.find((skill) => skill.id === selectedSkillId) ?? null,
    [cms.data.skills, selectedSkillId],
  )

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      id: cms.data.profile?.id ?? 'main',
      fullName: cms.data.profile?.fullName ?? '',
      title: cms.data.profile?.title ?? '',
      bio: cms.data.profile?.bio ?? '',
      location: cms.data.profile?.location ?? '',
      avatarUrl: cms.data.profile?.avatarUrl ?? '',
    },
  })
  useEffect(() => {
    profileForm.reset({
      id: cms.data.profile?.id ?? 'main',
      fullName: cms.data.profile?.fullName ?? '',
      title: cms.data.profile?.title ?? '',
      bio: cms.data.profile?.bio ?? '',
      location: cms.data.profile?.location ?? '',
      avatarUrl: cms.data.profile?.avatarUrl ?? '',
    })
  }, [cms.data.profile, profileForm])

  const projectForm = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      id: '',
      name: '',
      summary: '',
      tagsInput: '',
      startDate: '',
      endDate: '',
      repositoryUrl: '',
      liveUrl: '',
      featured: false,
    },
  })
  useEffect(() => {
    projectForm.reset({
      id: selectedProject?.id ?? '',
      name: selectedProject?.name ?? '',
      summary: selectedProject?.summary ?? '',
      tagsInput: selectedProject?.tags.join(', ') ?? '',
      startDate: selectedProject ? dateInputFromIso(selectedProject.startDate) : '',
      endDate: selectedProject?.endDate
        ? dateInputFromIso(selectedProject.endDate)
        : '',
      repositoryUrl: selectedProject?.repositoryUrl ?? '',
      liveUrl: selectedProject?.liveUrl ?? '',
      featured: selectedProject?.featured ?? false,
    })
  }, [projectForm, selectedProject])

  const experienceForm = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceFormSchema),
    defaultValues: {
      id: '',
      organization: '',
      role: '',
      startDate: '',
      endDate: '',
      highlightsInput: '',
    },
  })
  useEffect(() => {
    experienceForm.reset({
      id: selectedExperience?.id ?? '',
      organization: selectedExperience?.organization ?? '',
      role: selectedExperience?.role ?? '',
      startDate: selectedExperience ? dateInputFromIso(selectedExperience.startDate) : '',
      endDate: selectedExperience?.endDate
        ? dateInputFromIso(selectedExperience.endDate)
        : '',
      highlightsInput: selectedExperience?.highlights.join(', ') ?? '',
    })
  }, [experienceForm, selectedExperience])

  const certificateForm = useForm<CertificateFormValues>({
    resolver: zodResolver(certificateFormSchema),
    defaultValues: {
      id: '',
      name: '',
      issuer: '',
      issuedAt: '',
      credentialUrl: '',
    },
  })
  useEffect(() => {
    certificateForm.reset({
      id: selectedCertificate?.id ?? '',
      name: selectedCertificate?.name ?? '',
      issuer: selectedCertificate?.issuer ?? '',
      issuedAt: selectedCertificate ? dateInputFromIso(selectedCertificate.issuedAt) : '',
      credentialUrl: selectedCertificate?.credentialUrl ?? '',
    })
  }, [certificateForm, selectedCertificate])

  const skillCategoryForm = useForm<SkillCategoryFormValues>({
    resolver: zodResolver(skillCategoryFormSchema),
    defaultValues: {
      id: '',
      name: '',
      order: 0,
      skillsInput: '',
    },
  })
  useEffect(() => {
    skillCategoryForm.reset({
      id: selectedSkillCategory?.id ?? '',
      name: selectedSkillCategory?.name ?? '',
      order: selectedSkillCategory?.order ?? 0,
      skillsInput: selectedSkillCategory?.skills.join(', ') ?? '',
    })
  }, [skillCategoryForm, selectedSkillCategory])

  async function handleSignOut() {
    await auth.signOut()
    navigate(ROUTES.LOGIN)
  }

  async function submitProfile(values: ProfileFormValues) {
    try {
      await cms.upsertProfile(mapProfileFormValues(values))
      toast.success('Profile saved.')
      await cms.refresh()
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to save profile.')
    }
  }

  async function submitProject(values: ProjectFormValues) {
    try {
      await cms.upsertProject(mapProjectFormValues(values))
      toast.success('Project saved.')
      await cms.refresh()
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to save project.')
    }
  }

  async function submitExperience(values: ExperienceFormValues) {
    try {
      await cms.upsertExperience(mapExperienceFormValues(values))
      toast.success('Experience saved.')
      await cms.refresh()
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to save experience.')
    }
  }

  async function submitCertificate(values: CertificateFormValues) {
    try {
      await cms.upsertCertificate(mapCertificateFormValues(values))
      toast.success('Certificate saved.')
      await cms.refresh()
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to save certificate.')
    }
  }

  async function submitSkillCategory(values: SkillCategoryFormValues) {
    try {
      await cms.upsertSkillCategory(mapSkillCategoryFormValues(values))
      toast.success('Skill category saved.')
      await cms.refresh()
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to save skill category.')
    }
  }

  if (cms.loading) {
    return (
      <AdminLayout
        heading="Admin CMS"
        description="Fetching live content from backend services."
      >
        <GlassSurface variant="elevated" className="rounded-2xl p-8">
          <p className={TEXT_MUTED}>Loading admin CMS…</p>
        </GlassSurface>
      </AdminLayout>
    )
  }

  if (cms.error) {
    return (
      <AdminLayout heading="Admin CMS" description="Unable to load CMS data.">
        <GlassSurface variant="elevated" className="rounded-2xl p-8">
          <h2 className={`text-lg font-semibold ${TEXT_HEADING}`}>Something went wrong</h2>
          <p className={`mt-2 text-sm ${TEXT_MUTED}`}>{cms.error}</p>
          <button
            type="button"
            className={`mt-4 text-sm font-semibold underline ${TEXT_BODY} ${FOCUS_RING}`}
            onClick={() => navigate(ROUTES.HOME)}
          >
            Back to portfolio
          </button>
        </GlassSurface>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout
      heading="Admin CMS"
      description="Manage public portfolio entities with strict validation and owner-only workflows."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={`text-sm ${TEXT_MUTED}`}>Content loaded.</p>
        <AdminActionButton onClick={() => void handleSignOut()}>Sign out</AdminActionButton>
      </div>

      <Dashboard
        counts={{
          projects: cms.data.projects.length,
          experiences: cms.data.experiences.length,
          certificates: cms.data.certificates.length,
          skills: cms.data.skills.length,
        }}
      />

      <AdminSectionCard
        id={ADMIN_SECTION_IDS.PROFILE}
        title="Profile"
        description="Edit main profile content."
      >
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={profileForm.handleSubmit(submitProfile)} noValidate>
          <AdminField label="ID" htmlFor="profile-id">
            <input id="profile-id" className={adminInputClass} {...profileForm.register('id')} />
            <ErrorText message={profileForm.formState.errors.id?.message} />
          </AdminField>
          <AdminField label="Full name" htmlFor="profile-full-name">
            <input id="profile-full-name" className={adminInputClass} {...profileForm.register('fullName')} />
            <ErrorText message={profileForm.formState.errors.fullName?.message} />
          </AdminField>
          <AdminField label="Title" htmlFor="profile-title">
            <input id="profile-title" className={adminInputClass} {...profileForm.register('title')} />
            <ErrorText message={profileForm.formState.errors.title?.message} />
          </AdminField>
          <AdminField label="Location" htmlFor="profile-location">
            <input id="profile-location" className={adminInputClass} {...profileForm.register('location')} />
            <ErrorText message={profileForm.formState.errors.location?.message} />
          </AdminField>
          <div className="sm:col-span-2">
            <AdminField label="Bio" htmlFor="profile-bio">
              <textarea id="profile-bio" rows={4} className={adminInputClass} {...profileForm.register('bio')} />
              <ErrorText message={profileForm.formState.errors.bio?.message} />
            </AdminField>
          </div>
          <div className="sm:col-span-2">
            <AdminField label="Avatar URL" htmlFor="profile-avatar">
              <input id="profile-avatar" className={adminInputClass} {...profileForm.register('avatarUrl')} />
              <ErrorText message={profileForm.formState.errors.avatarUrl?.message} />
            </AdminField>
          </div>
          <AdminActionButton type="submit" disabled={profileForm.formState.isSubmitting}>
            {profileForm.formState.isSubmitting ? 'Saving...' : 'Save profile'}
          </AdminActionButton>
        </form>
      </AdminSectionCard>

      <AdminSectionCard
        id={ADMIN_SECTION_IDS.PROJECTS}
        title="Projects"
        description="Manage featured and regular projects."
      >
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <AdminEntitySelect>
            <select value={selectedProjectId} onChange={(event) => setSelectedProjectId(event.target.value)} className={adminInputClass}>
              <option value="">Create new project</option>
              {cms.data.projects.map((project) => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </AdminEntitySelect>
          {selectedProject ? (
            <AdminActionButton type="button" tone="danger" onClick={() => void cms.removeProject(selectedProject.id).then(cms.refresh)}>
              Delete selected
            </AdminActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={projectForm.handleSubmit(submitProject)} noValidate>
          <AdminField label="ID" htmlFor="project-id"><input id="project-id" className={adminInputClass} {...projectForm.register('id')} /><ErrorText message={projectForm.formState.errors.id?.message} /></AdminField>
          <AdminField label="Name" htmlFor="project-name"><input id="project-name" className={adminInputClass} {...projectForm.register('name')} /><ErrorText message={projectForm.formState.errors.name?.message} /></AdminField>
          <div className="sm:col-span-2">
            <AdminField label="Summary" htmlFor="project-summary"><textarea id="project-summary" rows={3} className={adminInputClass} {...projectForm.register('summary')} /><ErrorText message={projectForm.formState.errors.summary?.message} /></AdminField>
          </div>
          <AdminField label="Tags (comma separated)" htmlFor="project-tags"><input id="project-tags" className={adminInputClass} {...projectForm.register('tagsInput')} /><ErrorText message={projectForm.formState.errors.tagsInput?.message} /></AdminField>
          <AdminField label="Start date" htmlFor="project-start"><input id="project-start" type="date" className={adminInputClass} {...projectForm.register('startDate')} /><ErrorText message={projectForm.formState.errors.startDate?.message} /></AdminField>
          <AdminField label="End date" htmlFor="project-end"><input id="project-end" type="date" className={adminInputClass} {...projectForm.register('endDate')} /></AdminField>
          <AdminField label="Repository URL" htmlFor="project-repo"><input id="project-repo" className={adminInputClass} {...projectForm.register('repositoryUrl')} /><ErrorText message={projectForm.formState.errors.repositoryUrl?.message} /></AdminField>
          <AdminField label="Live URL" htmlFor="project-live"><input id="project-live" className={adminInputClass} {...projectForm.register('liveUrl')} /><ErrorText message={projectForm.formState.errors.liveUrl?.message} /></AdminField>
          <div className="sm:col-span-2 flex items-center gap-2">
            <input id="project-featured" type="checkbox" className={FOCUS_RING} {...projectForm.register('featured')} />
            <label htmlFor="project-featured" className={`text-sm font-medium ${TEXT_BODY}`}>
              Featured project
            </label>
          </div>
          <AdminActionButton type="submit" disabled={projectForm.formState.isSubmitting}>
            {projectForm.formState.isSubmitting ? 'Saving...' : 'Save project'}
          </AdminActionButton>
        </form>
      </AdminSectionCard>

      <AdminSectionCard
        id={ADMIN_SECTION_IDS.EXPERIENCES}
        title="Experiences"
        description="Manage timeline experience entries."
      >
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <AdminEntitySelect>
            <select value={selectedExperienceId} onChange={(event) => setSelectedExperienceId(event.target.value)} className={adminInputClass}>
              <option value="">Create new experience</option>
              {cms.data.experiences.map((experience) => (
                <option key={experience.id} value={experience.id}>{experience.role} · {experience.organization}</option>
              ))}
            </select>
          </AdminEntitySelect>
          {selectedExperience ? (
            <AdminActionButton type="button" tone="danger" onClick={() => void cms.removeExperience(selectedExperience.id).then(cms.refresh)}>
              Delete selected
            </AdminActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={experienceForm.handleSubmit(submitExperience)} noValidate>
          <AdminField label="ID" htmlFor="experience-id"><input id="experience-id" className={adminInputClass} {...experienceForm.register('id')} /><ErrorText message={experienceForm.formState.errors.id?.message} /></AdminField>
          <AdminField label="Organization" htmlFor="experience-org"><input id="experience-org" className={adminInputClass} {...experienceForm.register('organization')} /><ErrorText message={experienceForm.formState.errors.organization?.message} /></AdminField>
          <AdminField label="Role" htmlFor="experience-role"><input id="experience-role" className={adminInputClass} {...experienceForm.register('role')} /><ErrorText message={experienceForm.formState.errors.role?.message} /></AdminField>
          <AdminField label="Start date" htmlFor="experience-start"><input id="experience-start" type="date" className={adminInputClass} {...experienceForm.register('startDate')} /><ErrorText message={experienceForm.formState.errors.startDate?.message} /></AdminField>
          <AdminField label="End date" htmlFor="experience-end"><input id="experience-end" type="date" className={adminInputClass} {...experienceForm.register('endDate')} /></AdminField>
          <div className="sm:col-span-2">
            <AdminField label="Highlights (comma separated)" htmlFor="experience-highlights"><textarea id="experience-highlights" rows={3} className={adminInputClass} {...experienceForm.register('highlightsInput')} /><ErrorText message={experienceForm.formState.errors.highlightsInput?.message} /></AdminField>
          </div>
          <AdminActionButton type="submit" disabled={experienceForm.formState.isSubmitting}>
            {experienceForm.formState.isSubmitting ? 'Saving...' : 'Save experience'}
          </AdminActionButton>
        </form>
      </AdminSectionCard>

      <AdminSectionCard
        id={ADMIN_SECTION_IDS.CERTIFICATES}
        title="Certificates"
        description="Manage certificates and optional certificate images."
      >
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <AdminEntitySelect>
            <select value={selectedCertificateId} onChange={(event) => setSelectedCertificateId(event.target.value)} className={adminInputClass}>
              <option value="">Create new certificate</option>
              {cms.data.certificates.map((certificate) => (
                <option key={certificate.id} value={certificate.id}>{certificate.name}</option>
              ))}
            </select>
          </AdminEntitySelect>
          {selectedCertificate ? (
            <AdminActionButton type="button" tone="danger" onClick={() => void cms.removeCertificate(selectedCertificate.id).then(cms.refresh)}>
              Delete selected
            </AdminActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={certificateForm.handleSubmit(submitCertificate)} noValidate>
          <AdminField label="ID" htmlFor="certificate-id"><input id="certificate-id" className={adminInputClass} {...certificateForm.register('id')} /><ErrorText message={certificateForm.formState.errors.id?.message} /></AdminField>
          <AdminField label="Name" htmlFor="certificate-name"><input id="certificate-name" className={adminInputClass} {...certificateForm.register('name')} /><ErrorText message={certificateForm.formState.errors.name?.message} /></AdminField>
          <AdminField label="Issuer" htmlFor="certificate-issuer"><input id="certificate-issuer" className={adminInputClass} {...certificateForm.register('issuer')} /><ErrorText message={certificateForm.formState.errors.issuer?.message} /></AdminField>
          <AdminField label="Issued at" htmlFor="certificate-issued"><input id="certificate-issued" type="date" className={adminInputClass} {...certificateForm.register('issuedAt')} /><ErrorText message={certificateForm.formState.errors.issuedAt?.message} /></AdminField>
          <AdminField label="Credential URL" htmlFor="certificate-url"><input id="certificate-url" className={adminInputClass} {...certificateForm.register('credentialUrl')} /><ErrorText message={certificateForm.formState.errors.credentialUrl?.message} /></AdminField>
          <AdminActionButton type="submit" disabled={certificateForm.formState.isSubmitting}>
            {certificateForm.formState.isSubmitting ? 'Saving...' : 'Save certificate'}
          </AdminActionButton>
        </form>
      </AdminSectionCard>

      <AdminSectionCard
        id={ADMIN_SECTION_IDS.SKILLS}
        title="Skills"
        description="Manage skill categories and ordering field."
      >
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <AdminEntitySelect>
            <select value={selectedSkillId} onChange={(event) => setSelectedSkillId(event.target.value)} className={adminInputClass}>
              <option value="">Create new skill category</option>
              {[...cms.data.skills]
                .sort((left, right) => left.order - right.order)
                .map((skill) => (
                  <option key={skill.id} value={skill.id}>{skill.order}. {skill.name}</option>
                ))}
            </select>
          </AdminEntitySelect>
          {selectedSkillCategory ? (
            <AdminActionButton type="button" tone="danger" onClick={() => void cms.removeSkillCategory(selectedSkillCategory.id).then(cms.refresh)}>
              Delete selected
            </AdminActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={skillCategoryForm.handleSubmit(submitSkillCategory)} noValidate>
          <AdminField label="ID" htmlFor="skill-id"><input id="skill-id" className={adminInputClass} {...skillCategoryForm.register('id')} /><ErrorText message={skillCategoryForm.formState.errors.id?.message} /></AdminField>
          <AdminField label="Name" htmlFor="skill-name"><input id="skill-name" className={adminInputClass} {...skillCategoryForm.register('name')} /><ErrorText message={skillCategoryForm.formState.errors.name?.message} /></AdminField>
          <AdminField label="Order" htmlFor="skill-order"><input id="skill-order" type="number" min={0} className={adminInputClass} {...skillCategoryForm.register('order', { valueAsNumber: true })} /><ErrorText message={skillCategoryForm.formState.errors.order?.message} /></AdminField>
          <div className="sm:col-span-2">
            <AdminField label="Skills (comma separated)" htmlFor="skill-items"><textarea id="skill-items" rows={3} className={adminInputClass} {...skillCategoryForm.register('skillsInput')} /><ErrorText message={skillCategoryForm.formState.errors.skillsInput?.message} /></AdminField>
          </div>
          <AdminActionButton type="submit" disabled={skillCategoryForm.formState.isSubmitting}>
            {skillCategoryForm.formState.isSubmitting ? 'Saving...' : 'Save skill category'}
          </AdminActionButton>
        </form>
      </AdminSectionCard>
    </AdminLayout>
  )
}

export default AdminPage
