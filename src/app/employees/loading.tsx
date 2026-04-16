export default function EmployeesLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page header skeleton */}
      <div className="mb-8 space-y-3">
        <div className="h-9 w-72 animate-pulse rounded-lg bg-gray-200" />
        <div className="h-5 w-96 animate-pulse rounded-lg bg-gray-200" />
      </div>

      {/* Search bar skeleton */}
      <div className="mb-5 h-10 w-full max-w-xs animate-pulse rounded-lg bg-gray-200 sm:max-w-xs" />

      {/* Count skeleton */}
      <div className="mb-5 h-4 w-32 animate-pulse rounded bg-gray-200" />

      {/* Table skeleton */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Header row */}
        <div className="flex gap-4 border-b border-gray-200 bg-gray-50 px-6 py-3.5">
          {[200, 160, 120, 80, 120].map((w, i) => (
            <div
              key={i}
              className="h-3.5 animate-pulse rounded bg-gray-300"
              style={{ width: w }}
            />
          ))}
        </div>

        {/* Body rows */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-b border-gray-100 px-6 py-4 last:border-0"
          >
            {/* Avatar + name */}
            <div className="flex items-center gap-3" style={{ width: 200 }}>
              <div className="h-9 w-9 flex-shrink-0 animate-pulse rounded-full bg-gray-200" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-28 animate-pulse rounded bg-gray-200" />
                <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />
              </div>
            </div>
            {/* Position */}
            <div
              className="h-3.5 animate-pulse rounded bg-gray-200"
              style={{ width: 160 }}
            />
            {/* Department badge */}
            <div
              className="h-5 animate-pulse rounded-full bg-gray-200"
              style={{ width: 100 }}
            />
            {/* Salary */}
            <div
              className="ml-auto h-3.5 animate-pulse rounded bg-gray-200"
              style={{ width: 80 }}
            />
            {/* Date */}
            <div
              className="h-3.5 animate-pulse rounded bg-gray-200"
              style={{ width: 110 }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
