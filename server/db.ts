import fs from 'fs'
import path from 'path'
import { Employee } from './types'

const getDbPath = (): string => {
  if (process.env.DB_PATH) {
    return path.resolve(process.env.DB_PATH)
  }
  return path.resolve(process.cwd(), 'data/employees.json')
}

export const readEmployees = (): Employee[] => {
  const dbPath = getDbPath()
  if (!fs.existsSync(dbPath)) return []
  const raw = fs.readFileSync(dbPath, 'utf-8')
  return JSON.parse(raw) as Employee[]
}

export const writeEmployees = (employees: Employee[]): void => {
  const dbPath = getDbPath()
  fs.mkdirSync(path.dirname(dbPath), { recursive: true })
  fs.writeFileSync(dbPath, JSON.stringify(employees, null, 2))
}
