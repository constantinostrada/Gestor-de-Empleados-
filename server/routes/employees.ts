import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { readEmployees, writeEmployees } from '../db'
import { CreateEmployeeInput } from '../types'

const router = Router()

// GET /employees/search — must be defined before /:id
router.get('/search', (req: Request, res: Response) => {
  const { department, min_salary, max_salary, name } = req.query

  if (!department && !min_salary && !max_salary && !name) {
    return res.status(400).json({
      success: false,
      message: 'At least one search parameter is required',
    })
  }

  let employees = readEmployees()

  if (department) {
    employees = employees.filter(e => e.department === department)
  }
  if (min_salary) {
    employees = employees.filter(e => e.salary >= Number(min_salary))
  }
  if (max_salary) {
    employees = employees.filter(e => e.salary <= Number(max_salary))
  }
  if (name) {
    const q = String(name).toLowerCase()
    employees = employees.filter(
      e =>
        e.firstName.toLowerCase().includes(q) ||
        e.lastName.toLowerCase().includes(q)
    )
  }

  employees.sort(
    (a, b) => new Date(b.hire_date).getTime() - new Date(a.hire_date).getTime()
  )

  return res.json({ success: true, data: employees, total: employees.length })
})

// GET /employees
router.get('/', (_req: Request, res: Response) => {
  const employees = readEmployees()
  res.json({ success: true, data: employees, total: employees.length })
})

// POST /employees
router.post('/', (req: Request, res: Response) => {
  const input: CreateEmployeeInput = req.body
  const employees = readEmployees()
  const newEmployee = { ...input, id: uuidv4() }
  employees.push(newEmployee)
  writeEmployees(employees)
  return res.status(201).json({ success: true, data: newEmployee })
})

// GET /employees/:id
router.get('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const employee = employees.find(e => e.id === req.params.id)
  if (!employee) {
    return res.status(404).json({ success: false, message: 'Employee not found' })
  }
  return res.json({ success: true, data: employee })
})

// DELETE /employees/:id
router.delete('/:id', (req: Request, res: Response) => {
  const employees = readEmployees()
  const index = employees.findIndex(e => e.id === req.params.id)
  if (index === -1) {
    return res
      .status(404)
      .json({ success: false, message: 'Employee not found' })
  }
  const [deleted] = employees.splice(index, 1)
  writeEmployees(employees)
  return res.json({ success: true, data: deleted })
})

export default router
