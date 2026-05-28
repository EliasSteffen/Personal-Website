import { type ReactNode, useEffect, useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { format, parseISO } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import { APP_TITLE, ROUTES } from '@/config/constants'
import { useServices } from '@/hooks/useServices'
import { PageStatusCard } from '@/ui/components/PageStatusCard'
import { LiquidSurface } from '@/ui/components/LiquidSurface'
import { useDocumentMetadata } from '@/ui/hooks/useDocumentMetadata'
import { useAdminCms } from '@/ui/hooks/useAdminCms'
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
} from '@/ui/theme/tokens'

function dateInputFromIso(iso: string): string {
  return format(parseISO(iso), 'yyyy-MM-dd')
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <LiquidSurface variant="elevated" className="rounded-[1.75rem] p-5 sm:p-6">
      <section>
        <header className="mb-4">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </header>
        {children}
      </section>
    </LiquidSurface>
  )
}

function ErrorText({ message }: { message: string | undefined }) {
  if (!message) {
    return null
  }
  return <p className="mt-1 text-xs text-rose-700">{message}</p>
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-800">
      {label}
      <LiquidSurface
        variant="soft"
        wrapperClassName="mt-1"
        className="px-1 py-1"
        cornerRadius={999}
      >
        <div>{children}</div>
      </LiquidSurface>
    </label>
  )
}

interface ActionButtonProps {
  children: ReactNode
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
  tone?: 'default' | 'danger'
}

function ActionButton({
  children,
  type = 'button',
  onClick,
  disabled = false,
  tone = 'default',
}: ActionButtonProps) {
  const toneClass =
    tone === 'danger'
      ? 'text-rose-700 hover:bg-rose-100/45'
      : 'text-slate-900 hover:bg-white/30'

  return (
    <LiquidSurface
      variant="default"
      centered
      wrapperClassName="inline-block"
      className="px-1 py-1"
      cornerRadius={999}
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`rounded-full bg-transparent px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${toneClass} ${FOCUS_RING}`}
      >
        {children}
      </button>
    </LiquidSurface>
  )
}

const inputClass =
  `w-full rounded-full bg-transparent px-4 py-2 text-sm text-slate-900 placeholder:text-slate-500 ${FOCUS_RING}`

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
      <PageStatusCard
        title="Loading admin CMS"
        description="Fetching live content from backend services."
      />
    )
  }

  if (cms.error) {
    return (
      <PageStatusCard
        title="Something went wrong..."
        description={cms.error}
        actionLabel="Back to portfolio"
      />
    )
  }

  return (
    <AdminLayout
      heading="Admin CMS"
      description="Manage public portfolio entities with strict validation and owner-only workflows."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">Content loaded.</p>
        <ActionButton onClick={() => void handleSignOut()}>Sign out</ActionButton>
      </div>

      <Dashboard
        counts={{
          projects: cms.data.projects.length,
          experiences: cms.data.experiences.length,
          certificates: cms.data.certificates.length,
          skills: cms.data.skills.length,
        }}
      />

      <SectionCard title="Profile" description="Edit main profile content.">
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={profileForm.handleSubmit(submitProfile)} noValidate>
          <Field label="ID" htmlFor="profile-id">
            <input id="profile-id" className={inputClass} {...profileForm.register('id')} />
            <ErrorText message={profileForm.formState.errors.id?.message} />
          </Field>
          <Field label="Full name" htmlFor="profile-full-name">
            <input id="profile-full-name" className={inputClass} {...profileForm.register('fullName')} />
            <ErrorText message={profileForm.formState.errors.fullName?.message} />
          </Field>
          <Field label="Title" htmlFor="profile-title">
            <input id="profile-title" className={inputClass} {...profileForm.register('title')} />
            <ErrorText message={profileForm.formState.errors.title?.message} />
          </Field>
          <Field label="Location" htmlFor="profile-location">
            <input id="profile-location" className={inputClass} {...profileForm.register('location')} />
            <ErrorText message={profileForm.formState.errors.location?.message} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Bio" htmlFor="profile-bio">
              <textarea id="profile-bio" rows={4} className={inputClass} {...profileForm.register('bio')} />
              <ErrorText message={profileForm.formState.errors.bio?.message} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Avatar URL" htmlFor="profile-avatar">
              <input id="profile-avatar" className={inputClass} {...profileForm.register('avatarUrl')} />
              <ErrorText message={profileForm.formState.errors.avatarUrl?.message} />
            </Field>
          </div>
          <ActionButton type="submit" disabled={profileForm.formState.isSubmitting}>
            {profileForm.formState.isSubmitting ? 'Saving...' : 'Save profile'}
          </ActionButton>
        </form>
      </SectionCard>

      <SectionCard title="Projects" description="Manage featured and regular projects.">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <LiquidSurface variant="soft" centered cornerRadius={999} className="px-1 py-1">
            <select value={selectedProjectId} onChange={(event) => setSelectedProjectId(event.target.value)} className={`${inputClass} max-w-xs`}>
              <option value="">Create new project</option>
              {cms.data.projects.map((project) => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </LiquidSurface>
          {selectedProject ? (
            <ActionButton type="button" tone="danger" onClick={() => void cms.removeProject(selectedProject.id).then(cms.refresh)}>
              Delete selected
            </ActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={projectForm.handleSubmit(submitProject)} noValidate>
          <Field label="ID" htmlFor="project-id"><input id="project-id" className={inputClass} {...projectForm.register('id')} /><ErrorText message={projectForm.formState.errors.id?.message} /></Field>
          <Field label="Name" htmlFor="project-name"><input id="project-name" className={inputClass} {...projectForm.register('name')} /><ErrorText message={projectForm.formState.errors.name?.message} /></Field>
          <div className="sm:col-span-2">
            <Field label="Summary" htmlFor="project-summary"><textarea id="project-summary" rows={3} className={inputClass} {...projectForm.register('summary')} /><ErrorText message={projectForm.formState.errors.summary?.message} /></Field>
          </div>
          <Field label="Tags (comma separated)" htmlFor="project-tags"><input id="project-tags" className={inputClass} {...projectForm.register('tagsInput')} /><ErrorText message={projectForm.formState.errors.tagsInput?.message} /></Field>
          <Field label="Start date" htmlFor="project-start"><input id="project-start" type="date" className={inputClass} {...projectForm.register('startDate')} /><ErrorText message={projectForm.formState.errors.startDate?.message} /></Field>
          <Field label="End date" htmlFor="project-end"><input id="project-end" type="date" className={inputClass} {...projectForm.register('endDate')} /></Field>
          <Field label="Repository URL" htmlFor="project-repo"><input id="project-repo" className={inputClass} {...projectForm.register('repositoryUrl')} /><ErrorText message={projectForm.formState.errors.repositoryUrl?.message} /></Field>
          <Field label="Live URL" htmlFor="project-live"><input id="project-live" className={inputClass} {...projectForm.register('liveUrl')} /><ErrorText message={projectForm.formState.errors.liveUrl?.message} /></Field>
          <div className="sm:col-span-2 flex items-center gap-2">
            <input id="project-featured" type="checkbox" className={FOCUS_RING} {...projectForm.register('featured')} />
            <label htmlFor="project-featured" className="text-sm font-medium text-slate-800">Featured project</label>
          </div>
          <ActionButton type="submit" disabled={projectForm.formState.isSubmitting}>
            {projectForm.formState.isSubmitting ? 'Saving...' : 'Save project'}
          </ActionButton>
        </form>
      </SectionCard>

      <SectionCard title="Experiences" description="Manage timeline experience entries.">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <LiquidSurface variant="soft" centered cornerRadius={999} className="px-1 py-1">
            <select value={selectedExperienceId} onChange={(event) => setSelectedExperienceId(event.target.value)} className={`${inputClass} max-w-xs`}>
              <option value="">Create new experience</option>
              {cms.data.experiences.map((experience) => (
                <option key={experience.id} value={experience.id}>{experience.role} · {experience.organization}</option>
              ))}
            </select>
          </LiquidSurface>
          {selectedExperience ? (
            <ActionButton type="button" tone="danger" onClick={() => void cms.removeExperience(selectedExperience.id).then(cms.refresh)}>
              Delete selected
            </ActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={experienceForm.handleSubmit(submitExperience)} noValidate>
          <Field label="ID" htmlFor="experience-id"><input id="experience-id" className={inputClass} {...experienceForm.register('id')} /><ErrorText message={experienceForm.formState.errors.id?.message} /></Field>
          <Field label="Organization" htmlFor="experience-org"><input id="experience-org" className={inputClass} {...experienceForm.register('organization')} /><ErrorText message={experienceForm.formState.errors.organization?.message} /></Field>
          <Field label="Role" htmlFor="experience-role"><input id="experience-role" className={inputClass} {...experienceForm.register('role')} /><ErrorText message={experienceForm.formState.errors.role?.message} /></Field>
          <Field label="Start date" htmlFor="experience-start"><input id="experience-start" type="date" className={inputClass} {...experienceForm.register('startDate')} /><ErrorText message={experienceForm.formState.errors.startDate?.message} /></Field>
          <Field label="End date" htmlFor="experience-end"><input id="experience-end" type="date" className={inputClass} {...experienceForm.register('endDate')} /></Field>
          <div className="sm:col-span-2">
            <Field label="Highlights (comma separated)" htmlFor="experience-highlights"><textarea id="experience-highlights" rows={3} className={inputClass} {...experienceForm.register('highlightsInput')} /><ErrorText message={experienceForm.formState.errors.highlightsInput?.message} /></Field>
          </div>
          <ActionButton type="submit" disabled={experienceForm.formState.isSubmitting}>
            {experienceForm.formState.isSubmitting ? 'Saving...' : 'Save experience'}
          </ActionButton>
        </form>
      </SectionCard>

      <SectionCard title="Certificates" description="Manage certificates and optional certificate images.">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <LiquidSurface variant="soft" centered cornerRadius={999} className="px-1 py-1">
            <select value={selectedCertificateId} onChange={(event) => setSelectedCertificateId(event.target.value)} className={`${inputClass} max-w-xs`}>
              <option value="">Create new certificate</option>
              {cms.data.certificates.map((certificate) => (
                <option key={certificate.id} value={certificate.id}>{certificate.name}</option>
              ))}
            </select>
          </LiquidSurface>
          {selectedCertificate ? (
            <ActionButton type="button" tone="danger" onClick={() => void cms.removeCertificate(selectedCertificate.id).then(cms.refresh)}>
              Delete selected
            </ActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={certificateForm.handleSubmit(submitCertificate)} noValidate>
          <Field label="ID" htmlFor="certificate-id"><input id="certificate-id" className={inputClass} {...certificateForm.register('id')} /><ErrorText message={certificateForm.formState.errors.id?.message} /></Field>
          <Field label="Name" htmlFor="certificate-name"><input id="certificate-name" className={inputClass} {...certificateForm.register('name')} /><ErrorText message={certificateForm.formState.errors.name?.message} /></Field>
          <Field label="Issuer" htmlFor="certificate-issuer"><input id="certificate-issuer" className={inputClass} {...certificateForm.register('issuer')} /><ErrorText message={certificateForm.formState.errors.issuer?.message} /></Field>
          <Field label="Issued at" htmlFor="certificate-issued"><input id="certificate-issued" type="date" className={inputClass} {...certificateForm.register('issuedAt')} /><ErrorText message={certificateForm.formState.errors.issuedAt?.message} /></Field>
          <Field label="Credential URL" htmlFor="certificate-url"><input id="certificate-url" className={inputClass} {...certificateForm.register('credentialUrl')} /><ErrorText message={certificateForm.formState.errors.credentialUrl?.message} /></Field>
          <ActionButton type="submit" disabled={certificateForm.formState.isSubmitting}>
            {certificateForm.formState.isSubmitting ? 'Saving...' : 'Save certificate'}
          </ActionButton>
        </form>
      </SectionCard>

      <SectionCard title="Skills" description="Manage skill categories and ordering field.">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <LiquidSurface variant="soft" centered cornerRadius={999} className="px-1 py-1">
            <select value={selectedSkillId} onChange={(event) => setSelectedSkillId(event.target.value)} className={`${inputClass} max-w-xs`}>
              <option value="">Create new skill category</option>
              {[...cms.data.skills]
                .sort((left, right) => left.order - right.order)
                .map((skill) => (
                  <option key={skill.id} value={skill.id}>{skill.order}. {skill.name}</option>
                ))}
            </select>
          </LiquidSurface>
          {selectedSkillCategory ? (
            <ActionButton type="button" tone="danger" onClick={() => void cms.removeSkillCategory(selectedSkillCategory.id).then(cms.refresh)}>
              Delete selected
            </ActionButton>
          ) : null}
        </div>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={skillCategoryForm.handleSubmit(submitSkillCategory)} noValidate>
          <Field label="ID" htmlFor="skill-id"><input id="skill-id" className={inputClass} {...skillCategoryForm.register('id')} /><ErrorText message={skillCategoryForm.formState.errors.id?.message} /></Field>
          <Field label="Name" htmlFor="skill-name"><input id="skill-name" className={inputClass} {...skillCategoryForm.register('name')} /><ErrorText message={skillCategoryForm.formState.errors.name?.message} /></Field>
          <Field label="Order" htmlFor="skill-order"><input id="skill-order" type="number" min={0} className={inputClass} {...skillCategoryForm.register('order', { valueAsNumber: true })} /><ErrorText message={skillCategoryForm.formState.errors.order?.message} /></Field>
          <div className="sm:col-span-2">
            <Field label="Skills (comma separated)" htmlFor="skill-items"><textarea id="skill-items" rows={3} className={inputClass} {...skillCategoryForm.register('skillsInput')} /><ErrorText message={skillCategoryForm.formState.errors.skillsInput?.message} /></Field>
          </div>
          <ActionButton type="submit" disabled={skillCategoryForm.formState.isSubmitting}>
            {skillCategoryForm.formState.isSubmitting ? 'Saving...' : 'Save skill category'}
          </ActionButton>
        </form>
      </SectionCard>
    </AdminLayout>
  )
}

export default AdminPage
