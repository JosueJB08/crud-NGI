import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, Building2, Briefcase, Users, Layers,
  ShieldCheck, UserCog, LogOut, Settings, ChevronRight,
} from "lucide-react";
import { ROUTES } from "../../constants/routes";

const navItems = [
  { label: "Dashboard",     icon: LayoutDashboard, to: ROUTES.DASHBOARD },
  { label: "Departamentos", icon: Building2,        to: ROUTES.DEPARTAMENTOS },
  { label: "Puestos",       icon: Briefcase,        to: ROUTES.PUESTOS },
  { label: "Empleados",     icon: Users,            to: ROUTES.EMPLEADOS },
  { label: "Módulos",       icon: Layers,           to: ROUTES.MODULOS },
  { label: "Permisos",      icon: ShieldCheck,      to: ROUTES.PERMISOS },
  { label: "Perfil",        icon: Settings,         to: ROUTES.PERFIL },
  { label: "Usuarios",      icon: UserCog,          to: ROUTES.USUARIOS },
];

export default function Sidebar() {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    cerrarSesion();
    navigate("/");
  };

  return (
    <aside className="fixed top-0 left-0 h-full w-64 flex flex-col z-30" style={{
      background: "linear-gradient(195deg, #1a1f3c 0%, #141728 100%)",
    }}>
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-900/40">
            <span className="text-white font-bold text-sm">NGI</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">NGI Intranet</p>
            <p className="text-white/40 text-[10px]">Sistema de Gestión</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <p className="px-6 text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-2">
          Menú principal
        </p>
        <ul className="space-y-0.5 px-3">
          {navItems.map(({ label, icon: Icon, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                    isActive
                      ? "bg-white/10 text-white shadow-inner shadow-white/5"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={17} className={isActive ? "text-blue-400" : "text-white/40 group-hover:text-white/70"} />
                    <span className="flex-1">{label}</span>
                    {isActive && <ChevronRight size={13} className="text-white/40" />}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
            {usuario?.nombre?.charAt(0) ?? usuario?.usuario?.charAt(0)?.toUpperCase() ?? "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-semibold truncate">
              {usuario?.nombre ?? usuario?.usuario ?? "Usuario"}
            </p>
            <p className="text-white/40 text-[10px] truncate">{usuario?.perfil ?? "—"}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Cerrar sesión"
            className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
