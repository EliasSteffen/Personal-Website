export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  EXPERIENCE: '/experience',
  PROJECTS: '/projects',
  CREDENTIALS: '/credentials',
  LOGIN: '/login',
  ADMIN: '/admin',
  NOT_FOUND: '*',
} as const

export const ROUTE_TITLES = {
  [ROUTES.HOME]: 'Home',
  [ROUTES.ABOUT]: 'About',
  [ROUTES.EXPERIENCE]: 'Experience',
  [ROUTES.PROJECTS]: 'Projects',
  [ROUTES.CREDENTIALS]: 'Credentials',
  [ROUTES.LOGIN]: 'Login',
  [ROUTES.ADMIN]: 'Admin',
} as const

export const PORTFOLIO_NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Home' },
  { to: ROUTES.ABOUT, label: 'About' },
  { to: ROUTES.EXPERIENCE, label: 'Experience' },
  { to: ROUTES.PROJECTS, label: 'Projects' },
  { to: ROUTES.CREDENTIALS, label: 'Credentials' },
] as const

export const APP_TITLE = 'Elias Steffen'

export const COLLECTION_KEYS = {
  PROFILE: 'profile',
  PROJECTS: 'projects',
  EXPERIENCES: 'experiences',
  CERTIFICATES: 'certificates',
  SKILLS: 'skills',
  TELEMETRY_EVENTS: 'telemetry_events',
  CONFIG: 'config',
} as const

export const COLLECTION_NAMES = Object.values(COLLECTION_KEYS)

export const DOCUMENT_KEYS = {
  PROFILE_MAIN: 'main',
  ACCESS_CONFIG: 'access',
} as const

export const ACCESS_CONFIG_FIELDS = {
  OWNER_UIDS: 'ownerUids',
} as const

export const TELEMETRY_EVENTS = {
  PAGE_VIEW: 'page_view',
  LOGIN_ATTEMPT: 'login_attempt',
  ADMIN_VIEW: 'admin_view',
} as const

export const UI_LIMITS = {
  FEATURED_PROJECTS_MAX: 6,
  TIMELINE_PREVIEW_MAX: 8,
} as const

export const REQUEST_TIMEOUTS_MS = {
  PORTFOLIO_LOAD: 20000,
  ADMIN_LOAD: 8000,
} as const

export const STORAGE_PATHS = {
  PROJECT_MEDIA: 'portfolio/projects',
  PROFILE_MEDIA: 'portfolio/profile',
  CERTIFICATE_MEDIA: 'portfolio/certificates',
} as const

export const ADMIN_ENTITY_KEYS = {
  PROFILE: 'profile',
  PROJECTS: 'projects',
  EXPERIENCES: 'experiences',
  CERTIFICATES: 'certificates',
  SKILLS: 'skills',
} as const

export const ADMIN_ENTITY_LABELS = {
  [ADMIN_ENTITY_KEYS.PROFILE]: 'Profile',
  [ADMIN_ENTITY_KEYS.PROJECTS]: 'Projects',
  [ADMIN_ENTITY_KEYS.EXPERIENCES]: 'Experiences',
  [ADMIN_ENTITY_KEYS.CERTIFICATES]: 'Certificates',
  [ADMIN_ENTITY_KEYS.SKILLS]: 'Skills',
} as const

export const ADMIN_SECTION_IDS = {
  PROFILE: 'admin-profile',
  PROJECTS: 'admin-projects',
  EXPERIENCES: 'admin-experiences',
  CERTIFICATES: 'admin-certificates',
  SKILLS: 'admin-skills',
} as const

export const ADMIN_SECTION_ITEMS = [
  { id: ADMIN_SECTION_IDS.PROFILE, label: ADMIN_ENTITY_LABELS.profile },
  { id: ADMIN_SECTION_IDS.PROJECTS, label: ADMIN_ENTITY_LABELS.projects },
  { id: ADMIN_SECTION_IDS.EXPERIENCES, label: ADMIN_ENTITY_LABELS.experiences },
  { id: ADMIN_SECTION_IDS.CERTIFICATES, label: ADMIN_ENTITY_LABELS.certificates },
  { id: ADMIN_SECTION_IDS.SKILLS, label: ADMIN_ENTITY_LABELS.skills },
] as const
