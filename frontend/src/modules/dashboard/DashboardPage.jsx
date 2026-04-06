import { useState, useEffect } from "react";
import { Building2, Briefcase, Users, Layers, ShieldCheck, Settings, UserCog } from "lucide-react";
import {
  departamentosService, puestosService, empleadosService,
  modulosService, permisosService, perfilService, usuariosService,
} from "../../services/crud.service";

const cards = [
  { label: "Departamentos", icon: Building2,  color: "from-blue-600 to-blue-400",   key: "departamentos" },
  { label: "Puestos",       icon: Briefcase,  color: "from-indigo-600 to-indigo-400", key: "puestos" },
  { label: "Empleados",     icon: Users,      color: "from-emerald-600 to-teal-500", key: "empleados" },
  { label: "Módulos",       icon: Layers,     color: "from-violet-600 to-purple-500", key: "modulos" },
  { label: "Permisos",      icon: ShieldCheck,color: "from-amber-500 to-orange-400", key: "permisos" },
  { label: "Perfiles",      icon: Settings,   color: "from-rose-600 to-pink-500",    key: "perfil" },
  { label: "Usuarios",      icon: UserCog,    color: "from-cyan-600 to-sky-500",     key: "usuarios" },
];

export default function DashboardPage() {
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const servicios = {
      departamentos: departamentosService.listar,
      puestos:       puestosService.listar,
      empleados:     empleadosService.listar,
      modulos:       modulosService.listar,
      permisos:      permisosService.listar,
      perfil:        perfilService.listar,
      usuarios:      usuariosService.listar,
    };

    Promise.allSettled(
      Object.entries(servicios).map(async ([key, fn]) => {
        const r = await fn();
        return [key, (r.data?.data ?? []).length];
      })
    ).then(results => {
      const c = {};
      results.forEach(r => { if (r.status === "fulfilled") { const [k, v] = r.value; c[k] = v; } });
      setCounts(c);
      setLoading(false);
    });
  }, []);

  return (
    <div className="px-4 pb-8">
      <div className="py-5">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-0.5">Resumen general del sistema NGI</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {cards.map(({ label, icon: Icon, color, key }) => (
          <div key={key} className="bg-white rounded-2xl shadow-lg shadow-gray-200/60 overflow-hidden">
            {/* Colored top bar */}
            <div className={`bg-gradient-to-r ${color} p-4 flex justify-between items-start`}>
              <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-sm">
                <Icon size={22} className="text-white" />
              </div>
              <div className="text-right">
                {loading ? (
                  <div className="w-8 h-6 bg-white/20 rounded animate-pulse" />
                ) : (
                  <p className="text-3xl font-bold text-white">{counts[key] ?? 0}</p>
                )}
                <p className="text-white/70 text-xs mt-0.5">total</p>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-gray-100">
              <p className="text-sm font-semibold text-gray-700">{label}</p>
              <p className="text-xs text-gray-400">registros en el sistema</p>
            </div>
          </div>
        ))}
      </div>

      {/* Info card */}
      <div className="mt-6 bg-white rounded-2xl shadow-lg shadow-gray-200/60 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-50 rounded-xl">
            <Layers size={18} className="text-blue-600" />
          </div>
          <h2 className="font-semibold text-gray-800">Sistema NGI</h2>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed">
          Plataforma central de gestión de accesos y usuarios. Desde aquí puedes administrar departamentos,
          puestos, empleados, módulos, permisos, perfiles y usuarios del sistema. Usa el menú lateral para
          navegar entre los módulos.
        </p>
      </div>
    </div>
  );
}
