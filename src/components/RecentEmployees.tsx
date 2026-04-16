export function RecentEmployees() {
  const recentEmployees = [
    {
      id: 1,
      name: 'Ana García',
      position: 'Desarrolladora Frontend',
      department: 'Tecnología',
      startDate: '2024-01-15',
      avatar: 'AG',
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      position: 'Analista de Marketing',
      department: 'Marketing',
      startDate: '2024-01-10',
      avatar: 'CR',
    },
    {
      id: 3,
      name: 'María López',
      position: 'Especialista en RRHH',
      department: 'Recursos Humanos',
      startDate: '2024-01-08',
      avatar: 'ML',
    },
    {
      id: 4,
      name: 'David Silva',
      position: 'Contador Senior',
      department: 'Finanzas',
      startDate: '2024-01-05',
      avatar: 'DS',
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Empleados Recientes
      </h3>
      <div className="space-y-4">
        {recentEmployees.map(employee => (
          <div key={employee.id} className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                {employee.avatar}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">
                {employee.name}
              </p>
              <p className="text-sm text-gray-500">{employee.position}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-900">{employee.department}</p>
              <p className="text-xs text-gray-500">{employee.startDate}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <button className="w-full text-center py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          Ver todos los empleados
        </button>
      </div>
    </div>
  )
}