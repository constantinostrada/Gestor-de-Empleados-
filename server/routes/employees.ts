import { Router, Request, Response } from 'express'
import { readEmployees, writeEmployees } from '../db'
import { Employee, SearchParams } from '../types'

const router = Router()

// GET /employees/search
router.get('/search', (req: Request, res: Response) => {
  const { department, min_salary, max_salary, name } =
    req.query as SearchParams

  const hasParams =
    department !== undefined ||
    min_salary !== undefined ||
    max_salary !== undefined ||
    name !== undefined

  if (!hasParams) {
    return res.status(400).json({
      success: false,
      error: 'At least one query parameter is required: department, min_salary, max_salary, name',
    })
  }

  const minSalary = min_salary !== undefined ? Number(min_salary) : undefined
  const maxSalary = max_salary !== undefined ? Number(max_salary) : undefined

  if (min_salary !== undefined && isNaN(minSalary!)) {
    return res.status(400).json({
      success: false,
      error: 'min_salary must be a valid number',
    })
  }

  if (max_salary !== undefined && isNaN(maxSalary!)) {
    return res.status(400).json({
      success: false,
      error: 'max_salary must be a valid number',
    })
  }

  const employees = readEmployees()

  const results = employees
    .filter(emp => {
      if (department !== undefined && emp.department !== department) {
        return false
      }

      if (minSalary !== undefined && emp.salary < minSalary) {
        return false
      }

      if (maxSalary !== undefined && emp.salary > maxSalary) {
        return false
      }

      if (name !== undefined) {
        const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase()
        if (!fullName.includes(name.toLowerCase())) {
          return false
        }
      }

      return true
    })
    .sort(
      (a, b) =>
        new Date(b.hire_date).getTime() - new Date(a.hire_date).getTime()
    )

  return res.json({
    success: true,
    data: results,
    total: results.length,
  })
})

// GET /employees
router.get('/', (_req: Request, res: Response) => {
  const employees = readEmployees()
  return res.json({
    success: true,
    data: employees,
    total: employees.length,
  })
})

// GET /employees/:id
router.get('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const employee = employees.find(e => e.id === req.params.id)

  if (!employee) {
    return res.status(404).json({
      success: false,
      error: `Employee with id '${req.params.id}' not found`,
    })
  }

  return res.json({ success: true, data: employee })
})

// POST /employees
router.post('/', (req: Request, res: Response) => {
  const employees = readEmployees()
  const newEmployee: Employee = {
    ...req.body,
    id: `EMP-${Date.now()}`,
  }
  employees.push(newEmployee)
  writeEmployees(employees)
  return res.status(201).json({ success: true, data: newEmployee })
})

// PUT /employees/:id
router.put('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const index = employees.findIndex(e => e.id === req.params.id)

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `Employee with id '${req.params.id}' not found`,
    })
  }

  employees[index] = { ...employees[index], ...req.body, id: req.params.id }
  writeEmployees(employees)
  return res.json({ success: true, data: employees[index] })
})

// DELETE /employees/:id
router.delete('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const index = employees.findIndex(e => e.id === req.params.id)

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `Employee with id '${req.params.id}' not found`,
    })
  }

  const deleted = employees.splice(index, 1)[0]
  writeEmployees(employees)
  return res.json({ success: true, data: deleted })
})

export default router
