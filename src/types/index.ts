export interface Employee {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  position: string
  department: string
  salary: number
  startDate: string
  endDate?: string
  isActive: boolean
  avatar?: string
  address?: Address
  emergencyContact?: EmergencyContact
  benefits?: Benefit[]
  performance?: PerformanceReview[]
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface EmergencyContact {
  name: string
  relationship: string
  phone: string
  email?: string
}

export interface Department {
  id: string
  name: string
  description?: string
  managerId?: string
  budget?: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Benefit {
  id: string
  name: string
  description: string
  type: 'health' | 'retirement' | 'vacation' | 'bonus' | 'other'
  value?: number
  startDate: string
  endDate?: string
}

export interface PerformanceReview {
  id: string
  employeeId: string
  reviewerId: string
  reviewDate: string
  rating: number
  goals: Goal[]
  comments?: string
  nextReviewDate?: string
}

export interface Goal {
  id: string
  title: string
  description: string
  targetDate: string
  status: 'pending' | 'in-progress' | 'completed' | 'overdue'
  priority: 'low' | 'medium' | 'high'
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export type EmployeeStatus = 'active' | 'inactive' | 'terminated'
export type EmployeeRole = 'admin' | 'manager' | 'employee' | 'hr'