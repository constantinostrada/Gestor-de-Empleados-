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
  isActive: boolean
}

export type CreateEmployeeInput = Omit<Employee, 'id'>
