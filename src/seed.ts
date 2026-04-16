/**
 * Seed script — generates 20 realistic employees across 4 departments
 * and writes them to data/employees.json.
 *
 * Usage:
 *   npx tsx src/seed.ts
 */

import fs from 'fs'
import path from 'path'
import { Employee } from './types/index'

// ---------------------------------------------------------------------------
// Data pools
// ---------------------------------------------------------------------------

const DEPARTMENTS = ['Engineering', 'Sales', 'Finance', 'HR'] as const
type Department = (typeof DEPARTMENTS)[number]

const POSITIONS: Record<Department, string[]> = {
  Engineering: [
    'Software Engineer',
    'Senior Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'DevOps Engineer',
    'QA Engineer',
  ],
  Sales: [
    'Sales Representative',
    'Account Executive',
    'Sales Manager',
    'Business Development Rep',
    'Sales Analyst',
  ],
  Finance: [
    'Financial Analyst',
    'Accountant',
    'Senior Accountant',
    'Controller',
    'Budget Analyst',
  ],
  HR: [
    'HR Generalist',
    'Recruiter',
    'HR Manager',
    'Talent Acquisition Specialist',
    'HR Coordinator',
  ],
}

/** Salary ranges (USD/year) per department */
const SALARY_RANGES: Record<Department, { min: number; max: number }> = {
  Engineering: { min: 75_000, max: 145_000 },
  Sales: { min: 50_000, max: 110_000 },
  Finance: { min: 60_000, max: 120_000 },
  HR: { min: 48_000, max: 90_000 },
}

const FIRST_NAMES = [
  'Alice', 'Bob', 'Carlos', 'Diana', 'Ethan',
  'Fatima', 'George', 'Hannah', 'Ivan', 'Julia',
  'Kevin', 'Laura', 'Miguel', 'Natalie', 'Oscar',
  'Patricia', 'Quinn', 'Rafael', 'Sophia', 'Thomas',
  'Uma', 'Victor', 'Wendy', 'Xavier', 'Yasmine',
]

const LAST_NAMES = [
  'Adams', 'Baker', 'Chen', 'Davis', 'Evans',
  'Foster', 'Garcia', 'Harris', 'Ibáñez', 'Johnson',
  'Kim', 'Lopez', 'Martinez', 'Nguyen', 'O\'Brien',
  'Patel', 'Quinn', 'Rivera', 'Smith', 'Torres',
  'Ueda', 'Vargas', 'Williams', 'Xu', 'Young',
]

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Seeded-ish random using a simple LCG so consecutive runs differ */
let seed = Date.now()
function rand(): number {
  seed = (seed * 1664525 + 1013904223) & 0xffffffff
  return (seed >>> 0) / 0xffffffff
}

function randomInt(min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min
}

function pick<T>(arr: readonly T[] | T[]): T {
  return arr[randomInt(0, arr.length - 1)]
}

/** Generate a random ISO date string within the past `years` years */
function randomHireDate(yearsBack: number): string {
  const now = new Date()
  const earliest = new Date(now)
  earliest.setFullYear(now.getFullYear() - yearsBack)
  const rangeMs = now.getTime() - earliest.getTime()
  const randomMs = Math.floor(rand() * rangeMs)
  const date = new Date(earliest.getTime() + randomMs)
  return date.toISOString().split('T')[0]
}

function generateId(): string {
  const timestamp = Date.now().toString(36)
  const randomStr = Math.floor(rand() * 0xffffff).toString(36)
  return `EMP-${timestamp}-${randomStr}`.toUpperCase()
}

function generateEmail(firstName: string, lastName: string, dept: string): string {
  const cleanFirst = firstName.toLowerCase().replace(/[^a-z]/g, '')
  const cleanLast = lastName.toLowerCase().replace(/[^a-z]/g, '')
  const domain = `${dept.toLowerCase()}.company.com`
  return `${cleanFirst}.${cleanLast}@${domain}`
}

function roundToNearest(value: number, nearest: number): number {
  return Math.round(value / nearest) * nearest
}

// ---------------------------------------------------------------------------
// Employee generation
// ---------------------------------------------------------------------------

const EMPLOYEES_PER_DEPARTMENT = 5 // 4 depts × 5 = 20

function generateEmployees(): Employee[] {
  const employees: Employee[] = []
  const usedNames = new Set<string>()

  for (const dept of DEPARTMENTS) {
    const { min, max } = SALARY_RANGES[dept]
    const positions = POSITIONS[dept]

    for (let i = 0; i < EMPLOYEES_PER_DEPARTMENT; i++) {
      // Pick a unique name combination
      let firstName: string
      let lastName: string
      let fullName: string
      do {
        firstName = pick(FIRST_NAMES)
        lastName = pick(LAST_NAMES)
        fullName = `${firstName} ${lastName}`
      } while (usedNames.has(fullName))
      usedNames.add(fullName)

      const salary = roundToNearest(randomInt(min, max), 500)
      const position = pick(positions)
      const startDate = randomHireDate(3)

      const employee: Employee = {
        id: generateId(),
        firstName,
        lastName,
        email: generateEmail(firstName, lastName, dept),
        position,
        department: dept,
        salary,
        startDate,
        isActive: true,
      }

      employees.push(employee)
    }
  }

  return employees
}

// ---------------------------------------------------------------------------
// Summary report
// ---------------------------------------------------------------------------

function printSummary(employees: Employee[]): void {
  console.log('\n' + '═'.repeat(60))
  console.log('  EMPLOYEE SEED SUMMARY')
  console.log('═'.repeat(60))

  // Per-department stats
  const deptMap = new Map<string, Employee[]>()
  for (const emp of employees) {
    const list = deptMap.get(emp.department) ?? []
    list.push(emp)
    deptMap.set(emp.department, list)
  }

  console.log('\n  Department Breakdown:\n')
  console.log(
    `  ${'Department'.padEnd(16)} ${'Employees'.padStart(9)} ${'Avg Salary'.padStart(14)}`
  )
  console.log('  ' + '─'.repeat(42))

  for (const [dept, emps] of Array.from(deptMap)) {
    const total = emps.length
    const avgSalary = emps.reduce((sum: number, e: Employee) => sum + e.salary, 0) / total
    const avgFormatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(avgSalary)

    console.log(
      `  ${dept.padEnd(16)} ${String(total).padStart(9)} ${avgFormatted.padStart(14)}`
    )
  }

  // Highest-paid overall
  const topEarner = employees.reduce((best, emp) =>
    emp.salary > best.salary ? emp : best
  )
  const topSalary = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(topEarner.salary)

  console.log('\n' + '─'.repeat(60))
  console.log(`  Total employees generated : ${employees.length}`)
  console.log(
    `  Highest-paid employee     : ${topEarner.firstName} ${topEarner.lastName}`
  )
  console.log(
    `  └─ ${topEarner.position} · ${topEarner.department} · ${topSalary}`
  )
  console.log('═'.repeat(60) + '\n')
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main(): void {
  const employees = generateEmployees()

  // Ensure data/ directory exists
  const dataDir = path.resolve(process.cwd(), 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  const outputPath = path.join(dataDir, 'employees.json')
  fs.writeFileSync(outputPath, JSON.stringify(employees, null, 2), 'utf-8')

  console.log(`\n✔  Wrote ${employees.length} employees to ${outputPath}`)

  printSummary(employees)
}

main()
