export interface Employee {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  position: string
  department: string
  salary: number
  hire_date: string
  endDate?: string
  isActive: boolean
  avatar?: string
}

export interface SearchParams {
  department?: string
  min_salary?: string
  max_salary?: string
  name?: string
}
