import fs from 'fs'
import path from 'path'
import { Employee } from './types'

const DB_PATH = path.resolve(__dirname, '../data/employees.json')

function ensureDbFile(): void {
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2), 'utf-8')
  }
}

export function readEmployees(): Employee[] {
  ensureDbFile()
  const raw = fs.readFileSync(DB_PATH, 'utf-8')
  return JSON.parse(raw) as Employee[]
}

export function writeEmployees(employees: Employee[]): void {
  ensureDbFile()
  fs.writeFileSync(DB_PATH, JSON.stringify(employees, null, 2), 'utf-8')
}
