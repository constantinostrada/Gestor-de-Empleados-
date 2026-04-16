'use client'

import { useState, useMemo } from 'react'
import { Employee } from '@/types'
import { formatCurrency, formatDateShort, getInitials } from '@/lib/utils'

interface EmployeeTableProps {
  employees: Employee[]
}

const DEPARTMENT_COLORS: Record<string, string> = {
  Engineering: 'bg-blue-100 text-blue-800',
  Sales: 'bg-emerald-100 text-emerald-800',
  Finance: 'bg-amber-100 text-amber-800',
  HR: 'bg-purple-100 text-purple-800',
  Tecnología: 'bg-blue-100 text-blue-800',
  'Recursos Humanos': 'bg-purple-100 text-purple-800',
  Marketing: 'bg-pink-100 text-pink-800',
  Ventas: 'bg-emerald-100 text-emerald-800',
  Finanzas: 'bg-amber-100 text-amber-800',
  Operaciones: 'bg-orange-100 text-orange-800',
  Legal: 'bg-red-100 text-red-800',
  Administración: 'bg-gray-100 text-gray-800',
}

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-emerald-500',
  'bg-violet-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-cyan-500',
  'bg-indigo-500',
  'bg-teal-500',
]

function getAvatarColor(id: string) {
  const sum = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
  return AVATAR_COLORS[sum % AVATAR_COLORS.length]
}

export function EmployeeTable({ employees }: EmployeeTableProps) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return employees
    return employees.filter(emp => {
      const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase()
      return fullName.includes(q)
    })
  }, [employees, query])

  const departmentBadge = (dept: string) => {
    const cls = DEPARTMENT_COLORS[dept] ?? 'bg-gray-100 text-gray-700'
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}
      >
        {dept}
      </span>
    )
  }

  return (
    <div className="space-y-5">
      {/* Search bar */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
          <svg
            className="h-4 w-4 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar por nombre…"
          className="block w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors sm:max-w-xs"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 sm:max-w-xs"
            aria-label="Limpiar búsqueda"
          >
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Result count */}
      <p className="text-sm text-gray-500">
        {filtered.length === employees.length ? (
          <>
            <span className="font-medium text-gray-700">{employees.length}</span>{' '}
            empleados en total
          </>
        ) : (
          <>
            <span className="font-medium text-gray-700">{filtered.length}</span>{' '}
            de {employees.length} empleados
          </>
        )}
      </p>

      {/* Table wrapper */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
              <svg
                className="h-7 w-7 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                Sin resultados
              </p>
              <p className="mt-1 text-sm text-gray-500">
                No se encontró ningún empleado con &ldquo;{query}&rdquo;.
              </p>
            </div>
            <button
              onClick={() => setQuery('')}
              className="mt-1 text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th
                    scope="col"
                    className="py-3.5 pl-6 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    Empleado
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    Cargo
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    Departamento
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    Salario
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 pl-3 pr-6 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    Fecha de ingreso
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {filtered.map(emp => (
                  <tr
                    key={emp.id}
                    className="group transition-colors hover:bg-blue-50/40"
                  >
                    {/* Full name + avatar */}
                    <td className="whitespace-nowrap py-4 pl-6 pr-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${getAvatarColor(emp.id)}`}
                          aria-hidden="true"
                        >
                          {getInitials(emp.firstName, emp.lastName)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {emp.firstName} {emp.lastName}
                          </p>
                          <p className="text-xs text-gray-400">{emp.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Position */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700">
                      {emp.position}
                    </td>

                    {/* Department */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      {departmentBadge(emp.department)}
                    </td>

                    {/* Salary */}
                    <td className="whitespace-nowrap px-3 py-4 text-right text-sm font-medium tabular-nums text-gray-900">
                      {formatCurrency(emp.salary)}
                    </td>

                    {/* Hire date */}
                    <td className="whitespace-nowrap py-4 pl-3 pr-6 text-sm text-gray-600">
                      {formatDateShort(emp.startDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
