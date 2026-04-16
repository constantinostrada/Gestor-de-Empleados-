import request from 'supertest'
import express from 'express'
import employeesRouter from '../routes/employees'
import { readEmployees } from '../db'

// Build a fresh app for testing (no listen call)
const app = express()
app.use(express.json())
app.use('/employees', employeesRouter)

describe('GET /employees/search', () => {
  const allEmployees = readEmployees()

  describe('400 — missing query params', () => {
    it('returns 400 when no query params are provided', async () => {
      const res = await request(app).get('/employees/search')
      expect(res.status).toBe(400)
      expect(res.body.success).toBe(false)
      expect(res.body.error).toBeDefined()
    })
  })

  describe('400 — invalid numeric params', () => {
    it('returns 400 when min_salary is not a number', async () => {
      const res = await request(app).get(
        '/employees/search?min_salary=notanumber'
      )
      expect(res.status).toBe(400)
      expect(res.body.success).toBe(false)
      expect(res.body.error).toMatch(/min_salary/)
    })

    it('returns 400 when max_salary is not a number', async () => {
      const res = await request(app).get(
        '/employees/search?max_salary=abc'
      )
      expect(res.status).toBe(400)
      expect(res.body.success).toBe(false)
      expect(res.body.error).toMatch(/max_salary/)
    })
  })

  describe('department filter (exact match)', () => {
    it('returns only employees in the given department', async () => {
      const res = await request(app).get(
        '/employees/search?department=Tecnolog%C3%ADa'
      )
      expect(res.status).toBe(200)
      expect(res.body.success).toBe(true)
      const data = res.body.data as Array<{ department: string }>
      expect(data.length).toBeGreaterThan(0)
      data.forEach(emp => expect(emp.department).toBe('Tecnología'))
    })

    it('returns empty array for a non-existent department', async () => {
      const res = await request(app).get(
        '/employees/search?department=NonExistent'
      )
      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
      expect(res.body.total).toBe(0)
    })

    it('does NOT return partial-match departments (exact only)', async () => {
      // 'Tecnolog' should not match 'Tecnología'
      const res = await request(app).get(
        '/employees/search?department=Tecnolog'
      )
      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
    })
  })

  describe('salary filters', () => {
    it('filters by min_salary — all returned employees have salary >= min', async () => {
      const min = 50000
      const res = await request(app).get(
        `/employees/search?min_salary=${min}`
      )
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{ salary: number }>
      data.forEach(emp => expect(emp.salary).toBeGreaterThanOrEqual(min))
    })

    it('filters by max_salary — all returned employees have salary <= max', async () => {
      const max = 45000
      const res = await request(app).get(
        `/employees/search?max_salary=${max}`
      )
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{ salary: number }>
      data.forEach(emp => expect(emp.salary).toBeLessThanOrEqual(max))
    })

    it('filters by salary range [min, max]', async () => {
      const min = 40000
      const max = 60000
      const res = await request(app).get(
        `/employees/search?min_salary=${min}&max_salary=${max}`
      )
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{ salary: number }>
      expect(data.length).toBeGreaterThan(0)
      data.forEach(emp => {
        expect(emp.salary).toBeGreaterThanOrEqual(min)
        expect(emp.salary).toBeLessThanOrEqual(max)
      })
    })

    it('returns empty array when no salary matches the range', async () => {
      const res = await request(app).get(
        '/employees/search?min_salary=999999'
      )
      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
    })
  })

  describe('name filter (partial, case-insensitive)', () => {
    it('matches partial first name (case-insensitive)', async () => {
      const res = await request(app).get('/employees/search?name=ana')
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{
        firstName: string
        lastName: string
      }>
      expect(data.length).toBeGreaterThan(0)
      data.forEach(emp => {
        const full = `${emp.firstName} ${emp.lastName}`.toLowerCase()
        expect(full).toContain('ana')
      })
    })

    it('matches partial last name (case-insensitive)', async () => {
      const res = await request(app).get('/employees/search?name=GARC')
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{
        firstName: string
        lastName: string
      }>
      expect(data.length).toBeGreaterThan(0)
      data.forEach(emp => {
        const full = `${emp.firstName} ${emp.lastName}`.toLowerCase()
        expect(full).toContain('garc')
      })
    })

    it('returns empty array when name does not match any employee', async () => {
      const res = await request(app).get(
        '/employees/search?name=ZZZNobodyHasThisName'
      )
      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
    })
  })

  describe('combined filters', () => {
    it('applies department AND min_salary together', async () => {
      const res = await request(app).get(
        '/employees/search?department=Tecnolog%C3%ADa&min_salary=50000'
      )
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{
        department: string
        salary: number
      }>
      data.forEach(emp => {
        expect(emp.department).toBe('Tecnología')
        expect(emp.salary).toBeGreaterThanOrEqual(50000)
      })
    })

    it('applies name AND salary range together', async () => {
      const res = await request(app).get(
        '/employees/search?name=garcia&min_salary=40000&max_salary=70000'
      )
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{
        firstName: string
        lastName: string
        salary: number
      }>
      data.forEach(emp => {
        const full = `${emp.firstName} ${emp.lastName}`.toLowerCase()
        expect(full).toContain('garcia')
        expect(emp.salary).toBeGreaterThanOrEqual(40000)
        expect(emp.salary).toBeLessThanOrEqual(70000)
      })
    })
  })

  describe('sorting by hire_date descending', () => {
    it('returns results sorted by hire_date descending', async () => {
      // Use a broad filter that returns multiple results
      const res = await request(app).get('/employees/search?min_salary=30000')
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{ hire_date: string }>
      expect(data.length).toBeGreaterThan(1)

      for (let i = 0; i < data.length - 1; i++) {
        const dateA = new Date(data[i].hire_date).getTime()
        const dateB = new Date(data[i + 1].hire_date).getTime()
        expect(dateA).toBeGreaterThanOrEqual(dateB)
      }
    })

    it('most recently hired employee appears first', async () => {
      const res = await request(app).get('/employees/search?min_salary=30000')
      expect(res.status).toBe(200)
      const data = res.body.data as Array<{ hire_date: string; id: string }>

      // The most recently hired from our fixture is EMP-009 (2023-02-01)
      expect(data[0].hire_date).toBe('2023-02-01')
    })
  })

  describe('response shape', () => {
    it('returns success, data array, and total count', async () => {
      const res = await request(app).get(
        '/employees/search?department=Tecnolog%C3%ADa'
      )
      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty('success', true)
      expect(res.body).toHaveProperty('data')
      expect(Array.isArray(res.body.data)).toBe(true)
      expect(res.body).toHaveProperty('total')
      expect(typeof res.body.total).toBe('number')
      expect(res.body.total).toBe(res.body.data.length)
    })

    it('total matches data array length', async () => {
      const res = await request(app).get('/employees/search?min_salary=50000')
      expect(res.status).toBe(200)
      expect(res.body.total).toBe(res.body.data.length)

      // Verify manually
      const expected = allEmployees.filter(e => e.salary >= 50000).length
      expect(res.body.total).toBe(expected)
    })
  })
})
