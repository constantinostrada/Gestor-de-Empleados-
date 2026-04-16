import { Router, Request, Response } from 'express'
import { randomUUID } from 'crypto'
import { readEmployees, writeEmployees } from '../db'
import { Employee, CreateEmployeeDto, UpdateEmployeeDto, ApiResponse } from '../types'

const router = Router()

// ─── Validation ──────────────────────────────────────────────────────────────

function validateCreatePayload(
  body: unknown
): { valid: true; data: CreateEmployeeDto } | { valid: false; error: string } {
  if (typeof body !== 'object' || body === null) {
    return { valid: false, error: 'Request body must be a JSON object' }
  }

  const b = body as Record<string, unknown>

  const requiredFields: (keyof CreateEmployeeDto)[] = [
    'name',
    'position',
    'department',
    'salary',
    'hire_date',
  ]

  for (const field of requiredFields) {
    if (b[field] === undefined || b[field] === null) {
      return { valid: false, error: `Missing required field: ${field}` }
    }
  }

  if (typeof b.name !== 'string' || b.name.trim() === '') {
    return { valid: false, error: 'Field "name" must be a non-empty string' }
  }
  if (typeof b.position !== 'string' || b.position.trim() === '') {
    return { valid: false, error: 'Field "position" must be a non-empty string' }
  }
  if (typeof b.department !== 'string' || b.department.trim() === '') {
    return { valid: false, error: 'Field "department" must be a non-empty string' }
  }
  if (typeof b.salary !== 'number' || b.salary < 0) {
    return { valid: false, error: 'Field "salary" must be a non-negative number' }
  }
  if (typeof b.hire_date !== 'string' || b.hire_date.trim() === '') {
    return { valid: false, error: 'Field "hire_date" must be a non-empty string' }
  }

  // Validate hire_date is a valid ISO date string
  const parsed = Date.parse(b.hire_date)
  if (isNaN(parsed)) {
    return { valid: false, error: 'Field "hire_date" must be a valid date string (e.g. YYYY-MM-DD)' }
  }

  return {
    valid: true,
    data: {
      name: b.name.trim(),
      position: b.position.trim(),
      department: b.department.trim(),
      salary: b.salary,
      hire_date: b.hire_date.trim(),
    },
  }
}

// ─── GET /employees ──────────────────────────────────────────────────────────

router.get('/', (_req: Request, res: Response) => {
  const employees = readEmployees()
  const response: ApiResponse<Employee[]> = {
    success: true,
    data: employees,
  }
  res.status(200).json(response)
})

// ─── GET /employees/:id ───────────────────────────────────────────────────────

router.get('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const employee = employees.find(e => e.id === req.params.id)

  if (!employee) {
    const response: ApiResponse<never> = {
      success: false,
      error: `Employee with id "${req.params.id}" not found`,
    }
    return res.status(404).json(response)
  }

  const response: ApiResponse<Employee> = {
    success: true,
    data: employee,
  }
  return res.status(200).json(response)
})

// ─── POST /employees ──────────────────────────────────────────────────────────

router.post('/', (req: Request, res: Response) => {
  const validation = validateCreatePayload(req.body)

  if (!validation.valid) {
    const response: ApiResponse<never> = {
      success: false,
      error: validation.error,
    }
    return res.status(400).json(response)
  }

  const newEmployee: Employee = {
    id: randomUUID(),
    ...validation.data,
  }

  const employees = readEmployees()
  employees.push(newEmployee)
  writeEmployees(employees)

  const response: ApiResponse<Employee> = {
    success: true,
    data: newEmployee,
    message: 'Employee created successfully',
  }
  return res.status(201).json(response)
})

// ─── PUT /employees/:id ───────────────────────────────────────────────────────

router.put('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const index = employees.findIndex(e => e.id === req.params.id)

  if (index === -1) {
    const response: ApiResponse<never> = {
      success: false,
      error: `Employee with id "${req.params.id}" not found`,
    }
    return res.status(404).json(response)
  }

  if (typeof req.body !== 'object' || req.body === null) {
    const response: ApiResponse<never> = {
      success: false,
      error: 'Request body must be a JSON object',
    }
    return res.status(400).json(response)
  }

  const body = req.body as Record<string, unknown>
  const updates: UpdateEmployeeDto = {}

  if (body.name !== undefined) {
    if (typeof body.name !== 'string' || body.name.trim() === '') {
      const response: ApiResponse<never> = { success: false, error: 'Field "name" must be a non-empty string' }
      return res.status(400).json(response)
    }
    updates.name = body.name.trim()
  }

  if (body.position !== undefined) {
    if (typeof body.position !== 'string' || body.position.trim() === '') {
      const response: ApiResponse<never> = { success: false, error: 'Field "position" must be a non-empty string' }
      return res.status(400).json(response)
    }
    updates.position = body.position.trim()
  }

  if (body.department !== undefined) {
    if (typeof body.department !== 'string' || body.department.trim() === '') {
      const response: ApiResponse<never> = { success: false, error: 'Field "department" must be a non-empty string' }
      return res.status(400).json(response)
    }
    updates.department = body.department.trim()
  }

  if (body.salary !== undefined) {
    if (typeof body.salary !== 'number' || body.salary < 0) {
      const response: ApiResponse<never> = { success: false, error: 'Field "salary" must be a non-negative number' }
      return res.status(400).json(response)
    }
    updates.salary = body.salary
  }

  if (body.hire_date !== undefined) {
    if (typeof body.hire_date !== 'string' || body.hire_date.trim() === '') {
      const response: ApiResponse<never> = { success: false, error: 'Field "hire_date" must be a non-empty string' }
      return res.status(400).json(response)
    }
    if (isNaN(Date.parse(body.hire_date))) {
      const response: ApiResponse<never> = { success: false, error: 'Field "hire_date" must be a valid date string' }
      return res.status(400).json(response)
    }
    updates.hire_date = body.hire_date.trim()
  }

  const updatedEmployee: Employee = { ...employees[index], ...updates }
  employees[index] = updatedEmployee
  writeEmployees(employees)

  const response: ApiResponse<Employee> = {
    success: true,
    data: updatedEmployee,
    message: 'Employee updated successfully',
  }
  return res.status(200).json(response)
})

// ─── DELETE /employees/:id ────────────────────────────────────────────────────

router.delete('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const index = employees.findIndex(e => e.id === req.params.id)

  if (index === -1) {
    const response: ApiResponse<never> = {
      success: false,
      error: `Employee with id "${req.params.id}" not found`,
    }
    return res.status(404).json(response)
  }

  const [deleted] = employees.splice(index, 1)
  writeEmployees(employees)

  const response: ApiResponse<Employee> = {
    success: true,
    data: deleted,
    message: 'Employee deleted successfully',
  }
  return res.status(200).json(response)
})

export default router
