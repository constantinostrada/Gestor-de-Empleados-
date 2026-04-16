export interface Employee {
  id: string
  name: string
  position: string
  department: string
  salary: number
  hire_date: string
}

export type CreateEmployeeDto = Omit<Employee, 'id'>

export type UpdateEmployeeDto = Partial<CreateEmployeeDto>

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}
