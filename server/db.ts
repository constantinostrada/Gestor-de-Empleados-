import fs from 'fs'
import path from 'path'
import { Employee } from './types'

const DATA_PATH = path.join(__dirname, '..', 'data', 'employees.json')

export const readEmployees = (): Employee[] => {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8')
  return JSON.parse(raw) as Employee[]
}

export const writeEmployees = (employees: Employee[]): void => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(employees, null, 2), 'utf-8')
}
