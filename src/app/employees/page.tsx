import type { Metadata } from 'next'
import { Employee } from '@/types'
import { EmployeeTable } from '@/components/EmployeeTable'

export const metadata: Metadata = {
  title: 'Directorio de Empleados | Gestor de Empleados',
  description: 'Listado completo de empleados de la organización',
}

interface ApiResponse {
  success: boolean
  data: Employee[]
  message?: string
}

async function getEmployees(): Promise<Employee[]> {
  try {
    const res = await fetch('http://localhost:4000/employees', {
      cache: 'no-store',
    })

    if (!res.ok) {
      throw new Error(`API responded with status ${res.status}`)
    }

    const json: ApiResponse = await res.json()

    if (!json.success || !Array.isArray(json.data)) {
      throw new Error('Unexpected API response shape')
    }

    // The Express API stores hire_date (snake_case); normalise to startDate so
    // it matches the frontend Employee type.
    return json.data.map(emp => ({
      ...emp,
      startDate: emp.startDate ?? (emp as unknown as Record<string, string>)['hire_date'] ?? '',
    }))
  } catch {
    // Return empty array so the page can still render with an empty state
    return []
  }
}

export default async function EmployeesPage() {
  const employees = await getEmployees()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Directorio de Empleados
        </h1>
        <p className="mt-2 text-gray-600">
          Consulta y filtra el listado de todos los empleados de la organización
        </p>
      </div>

      {employees.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-gray-300 bg-white py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <svg
              className="h-8 w-8 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
              />
            </svg>
          </div>
          <div>
            <p className="text-base font-semibold text-gray-900">
              No hay empleados disponibles
            </p>
            <p className="mt-1 text-sm text-gray-500">
              No se pudo obtener información de la API o el directorio está vacío.
            </p>
          </div>
        </div>
      ) : (
        <EmployeeTable employees={employees} />
      )}
    </div>
  )
}
