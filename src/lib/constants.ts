export const APP_NAME = 'Gestor de Empleados'

export const DEPARTMENTS = [
  'Tecnología',
  'Recursos Humanos',
  'Marketing',
  'Ventas',
  'Finanzas',
  'Operaciones',
  'Legal',
  'Administración',
] as const

export const EMPLOYEE_ROLES = [
  'admin',
  'manager',
  'employee',
  'hr',
] as const

export const EMPLOYEE_STATUSES = [
  'active',
  'inactive',
  'terminated',
] as const

export const BENEFIT_TYPES = [
  'health',
  'retirement',
  'vacation',
  'bonus',
  'other',
] as const

export const GOAL_STATUSES = [
  'pending',
  'in-progress',
  'completed',
  'overdue',
] as const

export const GOAL_PRIORITIES = [
  'low',
  'medium',
  'high',
] as const

export const PAGINATION_LIMITS = [10, 25, 50, 100] as const

export const DEFAULT_PAGINATION_LIMIT = 25

export const ROUTES = {
  HOME: '/',
  EMPLOYEES: '/empleados',
  EMPLOYEE_DETAIL: (id: string) => `/empleados/${id}`,
  EMPLOYEE_NEW: '/empleados/nuevo',
  DEPARTMENTS: '/departamentos',
  DEPARTMENT_DETAIL: (id: string) => `/departamentos/${id}`,
  REPORTS: '/reportes',
  SETTINGS: '/configuracion',
  PROFILE: '/perfil',
} as const

export const API_ROUTES = {
  EMPLOYEES: '/api/employees',
  EMPLOYEE_BY_ID: (id: string) => `/api/employees/${id}`,
  DEPARTMENTS: '/api/departments',
  DEPARTMENT_BY_ID: (id: string) => `/api/departments/${id}`,
  PERFORMANCE_REVIEWS: '/api/performance-reviews',
  BENEFITS: '/api/benefits',
} as const

export const LOCAL_STORAGE_KEYS = {
  USER_PREFERENCES: 'user_preferences',
  THEME: 'theme',
  LANGUAGE: 'language',
} as const

export const DATE_FORMATS = {
  SHORT: 'dd/MM/yyyy',
  LONG: 'dd MMMM yyyy',
  WITH_TIME: 'dd/MM/yyyy HH:mm',
} as const

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'MXN', symbol: '$', name: 'Mexican Peso' },
  { code: 'COP', symbol: '$', name: 'Colombian Peso' },
] as const

export const COUNTRIES = [
  'Argentina',
  'Bolivia',
  'Chile',
  'Colombia',
  'Costa Rica',
  'Ecuador',
  'El Salvador',
  'Guatemala',
  'Honduras',
  'México',
  'Nicaragua',
  'Panamá',
  'Paraguay',
  'Perú',
  'República Dominicana',
  'Uruguay',
  'Venezuela',
] as const