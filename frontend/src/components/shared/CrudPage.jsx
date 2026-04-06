import { Plus } from "lucide-react";
import DataTable from "./DataTable";

/**
 * Envuelve cualquier módulo CRUD con el card estilo Material Dashboard.
 * Props:
 *  - title: string  (ej: "Departamentos")
 *  - subtitle: string
 *  - icon: ReactNode
 *  - gradientFrom / gradientTo: colores tailwind (ej: "from-blue-600 to-blue-400")
 *  - columns, data, loading, actions: para DataTable
 *  - onAdd: función para abrir modal de creación
 */
export default function CrudPage({
  title,
  subtitle,
  icon,
  gradientFrom = "from-blue-600",
  gradientTo   = "to-blue-400",
  columns,
  data,
  loading,
  actions,
  onAdd,
  children,
}) {
  return (
    <div className="px-4 pb-8">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between py-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          <p className="text-sm text-gray-400 mt-0.5">{subtitle}</p>
        </div>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/60 overflow-hidden">
        {/* Gradient Header */}
        <div className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} px-6 py-5 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              {icon}
            </div>
            <div>
              <h2 className="text-white font-semibold text-base">{title}</h2>
              <p className="text-white/70 text-xs">{subtitle}</p>
            </div>
          </div>
          {onAdd && (
            <button
              onClick={onAdd}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors backdrop-blur-sm border border-white/20"
            >
              <Plus size={16} />
              Nuevo
            </button>
          )}
        </div>

        {/* Table Section */}
        <div className="p-6">
          <DataTable
            columns={columns}
            data={data}
            loading={loading}
            actions={actions}
          />
        </div>
      </div>

      {/* Modals / extra content */}
      {children}
    </div>
  );
}
