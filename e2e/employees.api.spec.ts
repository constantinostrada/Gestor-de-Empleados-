import { test, expect, APIRequestContext } from '@playwright/test'
import fs from 'fs'
import path from 'path'

const TEST_DB = path.resolve('data/.test-employees.json')
const SERVER_PORT_FILE = path.resolve('.playwright-server-port')

function getBaseUrl(): string {
  const port = fs.readFileSync(SERVER_PORT_FILE, 'utf-8').trim()
  return `http://localhost:${port}`
}

// Helper: build a valid employee payload
const makeEmployee = (overrides: Record<string, unknown> = {}) => ({
  firstName: 'Jane',
  lastName: 'Smith',
  email: `jane.smith.${Date.now()}@example.com`,
  position: 'Engineer',
  department: 'Engineering',
  salary: 90000,
  hire_date: '2022-03-15',
  isActive: true,
  ...overrides,
})

// Helper: POST a new employee and return the created record
async function createEmployee(
  request: APIRequestContext,
  overrides: Record<string, unknown> = {}
) {
  const BASE = getBaseUrl()
  const res = await request.post(`${BASE}/employees`, {
    data: makeEmployee(overrides),
    headers: { 'Content-Type': 'application/json' },
  })
  const body = await res.json()
  return body.data
}

// Reset the test DB before each test to guarantee isolation
test.beforeEach(() => {
  fs.mkdirSync(path.dirname(TEST_DB), { recursive: true })
  fs.writeFileSync(TEST_DB, '[]')
})

// ─── GET /employees ──────────────────────────────────────────────────────────

test.describe('GET /employees', () => {
  test('returns an array of employees when the store is empty', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    const res = await request.get(`${BASE}/employees`)

    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
    expect(Array.isArray(body.data)).toBe(true)
    expect(body.data).toHaveLength(0)
    expect(body.total).toBe(0)
  })

  test('returns all employees after adding some', async ({ request }) => {
    const BASE = getBaseUrl()
    await createEmployee(request, { firstName: 'Alice', department: 'Engineering' })
    await createEmployee(request, { firstName: 'Bob', department: 'Sales' })

    const res = await request.get(`${BASE}/employees`)

    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
    expect(Array.isArray(body.data)).toBe(true)
    expect(body.data).toHaveLength(2)
    expect(body.total).toBe(2)
  })
})

// ─── POST /employees ─────────────────────────────────────────────────────────

test.describe('POST /employees', () => {
  test('creates a new employee and returns 201 with the created record', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    const payload = makeEmployee()
    const res = await request.post(`${BASE}/employees`, {
      data: payload,
      headers: { 'Content-Type': 'application/json' },
    })

    expect(res.status()).toBe(201)
    const body = await res.json()
    expect(body.success).toBe(true)
    expect(body.data).toMatchObject({
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      position: payload.position,
      department: payload.department,
      salary: payload.salary,
      hire_date: payload.hire_date,
      isActive: payload.isActive,
    })
    // Server must assign an id
    expect(typeof body.data.id).toBe('string')
    expect(body.data.id.length).toBeGreaterThan(0)
  })

  test('created employee is persisted and retrievable via GET /employees', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    const created = await createEmployee(request, { firstName: 'Carlos' })

    const listRes = await request.get(`${BASE}/employees`)
    const { data: all } = await listRes.json()

    const found = all.find((e: { id: string }) => e.id === created.id)
    expect(found).toBeDefined()
    expect(found.firstName).toBe('Carlos')
  })
})

// ─── GET /employees/:id ───────────────────────────────────────────────────────

test.describe('GET /employees/:id', () => {
  test('returns the correct employee by id', async ({ request }) => {
    const BASE = getBaseUrl()
    const created = await createEmployee(request, {
      firstName: 'Dana',
      salary: 75000,
    })

    const res = await request.get(`${BASE}/employees/${created.id}`)

    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
    expect(body.data.id).toBe(created.id)
    expect(body.data.firstName).toBe('Dana')
    expect(body.data.salary).toBe(75000)
  })

  test('returns 404 for a non-existent id', async ({ request }) => {
    const BASE = getBaseUrl()
    const res = await request.get(`${BASE}/employees/non-existent-id-000`)

    expect(res.status()).toBe(404)
    const body = await res.json()
    expect(body.success).toBe(false)
  })

  test('does not return a different employee', async ({ request }) => {
    const empA = await createEmployee(request, { firstName: 'Eve' })
    const empB = await createEmployee(request, { firstName: 'Frank' })
    const BASE = getBaseUrl()

    const fetchA = await request.get(`${BASE}/employees/${empA.id}`)
    const fetchB = await request.get(`${BASE}/employees/${empB.id}`)

    expect((await fetchA.json()).data.firstName).toBe('Eve')
    expect((await fetchB.json()).data.firstName).toBe('Frank')
  })
})

// ─── DELETE /employees/:id ───────────────────────────────────────────────────

test.describe('DELETE /employees/:id', () => {
  test('removes the employee and returns the deleted record', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    const created = await createEmployee(request, { firstName: 'Grace' })

    const deleteRes = await request.delete(`${BASE}/employees/${created.id}`)

    expect(deleteRes.status()).toBe(200)
    const body = await deleteRes.json()
    expect(body.success).toBe(true)
    expect(body.data.id).toBe(created.id)
    expect(body.data.firstName).toBe('Grace')
  })

  test('employee is no longer retrievable after deletion', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    const created = await createEmployee(request, { firstName: 'Hank' })

    await request.delete(`${BASE}/employees/${created.id}`)

    const fetchRes = await request.get(`${BASE}/employees/${created.id}`)
    expect(fetchRes.status()).toBe(404)
  })

  test('does not remove other employees', async ({ request }) => {
    const BASE = getBaseUrl()
    const empA = await createEmployee(request, { firstName: 'Iris' })
    const empB = await createEmployee(request, { firstName: 'Jack' })

    await request.delete(`${BASE}/employees/${empA.id}`)

    const fetchB = await request.get(`${BASE}/employees/${empB.id}`)
    expect(fetchB.status()).toBe(200)
    expect((await fetchB.json()).data.firstName).toBe('Jack')
  })

  test('returns 404 when deleting a non-existent employee', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    const res = await request.delete(`${BASE}/employees/does-not-exist-999`)

    expect(res.status()).toBe(404)
    const body = await res.json()
    expect(body.success).toBe(false)
  })
})

// ─── GET /employees/search?department=X ──────────────────────────────────────

test.describe('GET /employees/search?department=X', () => {
  async function seedDeptEmployees(request: APIRequestContext) {
    await createEmployee(request, {
      firstName: 'Lena',
      department: 'Engineering',
    })
    await createEmployee(request, {
      firstName: 'Mike',
      department: 'Engineering',
    })
    await createEmployee(request, { firstName: 'Nina', department: 'Sales' })
    await createEmployee(request, { firstName: 'Omar', department: 'Finance' })
  }

  test('returns only employees matching the given department', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    await seedDeptEmployees(request)

    const res = await request.get(
      `${BASE}/employees/search?department=Engineering`
    )

    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
    expect(Array.isArray(body.data)).toBe(true)
    expect(body.total).toBe(2)
    body.data.forEach((e: { department: string }) => {
      expect(e.department).toBe('Engineering')
    })
  })

  test('returns empty array when no employees match the department', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    await seedDeptEmployees(request)

    const res = await request.get(`${BASE}/employees/search?department=HR`)

    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
    expect(body.data).toHaveLength(0)
    expect(body.total).toBe(0)
  })

  test('returns 400 when no search parameters are provided', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    const res = await request.get(`${BASE}/employees/search`)

    expect(res.status()).toBe(400)
    const body = await res.json()
    expect(body.success).toBe(false)
  })

  test('results are sorted by hire_date descending', async ({ request }) => {
    const BASE = getBaseUrl()
    await createEmployee(request, {
      firstName: 'Early',
      department: 'Engineering',
      hire_date: '2020-01-01',
    })
    await createEmployee(request, {
      firstName: 'Recent',
      department: 'Engineering',
      hire_date: '2023-06-15',
    })
    await createEmployee(request, {
      firstName: 'Middle',
      department: 'Engineering',
      hire_date: '2021-09-20',
    })

    const res = await request.get(
      `${BASE}/employees/search?department=Engineering`
    )
    const body = await res.json()
    const dates: string[] = body.data.map((e: { hire_date: string }) => e.hire_date)

    // Each date should be >= the next one (descending)
    for (let i = 0; i < dates.length - 1; i++) {
      expect(new Date(dates[i]).getTime()).toBeGreaterThanOrEqual(
        new Date(dates[i + 1]).getTime()
      )
    }
    expect(body.data[0].firstName).toBe('Recent')
    expect(body.data[dates.length - 1].firstName).toBe('Early')
  })

  test('search by name returns partial case-insensitive matches', async ({
    request,
  }) => {
    const BASE = getBaseUrl()
    await createEmployee(request, {
      firstName: 'Patricia',
      lastName: 'Johnson',
    })
    await createEmployee(request, { firstName: 'Peter', lastName: 'Parker' })
    await createEmployee(request, { firstName: 'Quincy', lastName: 'Adams' })

    const res = await request.get(`${BASE}/employees/search?name=pat`)
    expect(res.status()).toBe(200)
    const body = await res.json()
    // Only Patricia matches "pat" (case-insensitive)
    expect(body.total).toBe(1)
    expect(body.data[0].firstName).toBe('Patricia')
  })

  test('search by min_salary filters correctly', async ({ request }) => {
    const BASE = getBaseUrl()
    await createEmployee(request, { firstName: 'Rich', salary: 120000 })
    await createEmployee(request, { firstName: 'Modest', salary: 50000 })

    const res = await request.get(`${BASE}/employees/search?min_salary=100000`)
    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.total).toBe(1)
    expect(body.data[0].firstName).toBe('Rich')
  })
})
