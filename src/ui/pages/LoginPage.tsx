import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { APP_TITLE, ROUTES } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { ThemeToggle } from '@/ui/components/ThemeToggle'
import { useServices } from '@/hooks/useServices'
import { useDocumentMetadata } from '@/ui/hooks/useDocumentMetadata'
import { AmbientBackground } from '@/ui/portfolio/AmbientBackground'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'
import { GlassContainerProvider } from '@/ui/theme/GlassContainerContext'
import {
  BUTTON_PRIMARY,
  FOCUS_RING,
  INPUT_GLASS,
  PAGE_SHELL,
  TEXT_BODY,
  TEXT_HEADING,
} from '@/ui/theme/tokens'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

type LoginValues = z.infer<typeof loginSchema>

export function LoginPage() {
  const navigate = useNavigate()
  const { auth } = useServices()
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  useDocumentMetadata({
    title: `Login | ${APP_TITLE}`,
    description: 'Owner login for admin CMS access.',
  })

  async function onSubmit(values: LoginValues) {
    try {
      await auth.signInWithEmailPassword(values.email, values.password)
      toast.success('Signed in successfully.')
      navigate(ROUTES.ADMIN)
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unable to sign in.'
      toast.error(message)
    }
  }

  return (
    <GlassContainerProvider>
      <LoginPageContent form={form} onSubmit={onSubmit} />
    </GlassContainerProvider>
  )
}

function LoginPageContent({
  form,
  onSubmit,
}: {
  form: ReturnType<typeof useForm<LoginValues>>
  onSubmit: (values: LoginValues) => Promise<void>
}) {
  const glassContainer = useGlassContainer()

  return (
    <main ref={glassContainer} className={`flex flex-col ${PAGE_SHELL}`}>
      <AmbientBackground />
      <div className="absolute right-6 top-6 z-20">
        <ThemeToggle />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 items-center px-6 py-16">
        <GlassSurface variant="elevated" wrapperClassName="w-full" className="rounded-2xl p-6 sm:p-8">
          <h1 className={`font-display text-2xl font-bold tracking-tight ${TEXT_HEADING}`}>
            Owner Login
          </h1>
          <p className={`mt-2 text-sm ${TEXT_BODY}`}>
            Sign in to manage portfolio content.
          </p>

          <form
            className="mt-6 space-y-4"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            <div>
              <label htmlFor="email" className={`text-sm font-medium ${TEXT_BODY}`}>
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={`mt-1 ${INPUT_GLASS} ${FOCUS_RING}`}
                {...form.register('email')}
              />
              {form.formState.errors.email ? (
                <p className="mt-1 text-xs text-rose-500">{form.formState.errors.email.message}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="password" className={`text-sm font-medium ${TEXT_BODY}`}>
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                className={`mt-1 ${INPUT_GLASS} ${FOCUS_RING}`}
                {...form.register('password')}
              />
              {form.formState.errors.password ? (
                <p className="mt-1 text-xs text-rose-500">
                  {form.formState.errors.password.message}
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              disabled={form.formState.isSubmitting}
              className={`${BUTTON_PRIMARY} w-full disabled:cursor-not-allowed disabled:opacity-70 ${FOCUS_RING}`}
            >
              {form.formState.isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </GlassSurface>
      </div>
    </main>
  )
}

export default LoginPage
