import { StatsCard } from '@/components/StatsCard'
import { RecentEmployees } from '@/components/RecentEmployees'

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Resumen general del sistema de gestión de empleados
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Empleados"
          value="156"
          change="+12%"
          changeType="positive"
          icon="👥"
        />
        <StatsCard
          title="Nuevos este mes"
          value="24"
          change="+8%"
          changeType="positive"
          icon="🆕"
        />
        <StatsCard
          title="Departamentos"
          value="8"
          change="0%"
          changeType="neutral"
          icon="🏢"
        />
        <StatsCard
          title="Promedio Satisfacción"
          value="4.2"
          change="+0.3"
          changeType="positive"
          icon="⭐"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentEmployees />
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Acciones Rápidas
          </h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Agregar Empleado</div>
              <div className="text-sm text-gray-500">
                Registrar un nuevo empleado en el sistema
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Generar Reporte</div>
              <div className="text-sm text-gray-500">
                Crear reportes de rendimiento y asistencia
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">
                Programar Evaluación
              </div>
              <div className="text-sm text-gray-500">
                Agendar evaluaciones de desempeño
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}