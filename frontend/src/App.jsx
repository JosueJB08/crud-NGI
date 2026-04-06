import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./components/shared/Toast";
import MainLayout from "./components/layout/MainLayout";
import { ROUTES } from "./constants/routes";

// Pages
import DashboardPage    from "./modules/dashboard/DashboardPage";
import DepartamentosPage from "./modules/departamentos/DepartamentosPage";
import PuestosPage      from "./modules/puestos/PuestosPage";
import EmpleadosPage    from "./modules/empleados/EmpleadosPage";
import ModulosPage      from "./modules/modulos/ModulosPage";
import PermisosPage     from "./modules/permisos/PermisosPage";
import PerfilPage       from "./modules/perfil/PerfilPage";
import UsuariosPage     from "./modules/usuarios/UsuariosPage";

// Tu SignIn existente — ajusta la ruta si es diferente
// import SignInPage from "./modules/signIn/SignInPage";

function PrivateRoute({ children }) {
  const { usuario, cargando } = useAuth();
  if (cargando) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  return usuario ? children : <Navigate to={ROUTES.LOGIN} replace />;
}

function AppRoutes() {
  const { usuario } = useAuth();

  return (
    <Routes>
      {/* Login — usa tu componente SignIn existente */}
      <Route
        path={ROUTES.LOGIN}
        element={usuario ? <Navigate to={ROUTES.DASHBOARD} replace /> : <div className="p-8 text-center text-gray-500">← Coloca aquí tu SignInPage</div>}
      />

      {/* Rutas protegidas */}
      <Route path={ROUTES.DASHBOARD} element={
        <PrivateRoute><MainLayout><DashboardPage /></MainLayout></PrivateRoute>
      } />
      <Route path={ROUTES.DEPARTAMENTOS} element={
        <PrivateRoute><MainLayout><DepartamentosPage /></MainLayout></PrivateRoute>
      } />
      <Route path={ROUTES.PUESTOS} element={
        <PrivateRoute><MainLayout><PuestosPage /></MainLayout></PrivateRoute>
      } />
      <Route path={ROUTES.EMPLEADOS} element={
        <PrivateRoute><MainLayout><EmpleadosPage /></MainLayout></PrivateRoute>
      } />
      <Route path={ROUTES.MODULOS} element={
        <PrivateRoute><MainLayout><ModulosPage /></MainLayout></PrivateRoute>
      } />
      <Route path={ROUTES.PERMISOS} element={
        <PrivateRoute><MainLayout><PermisosPage /></MainLayout></PrivateRoute>
      } />
      <Route path={ROUTES.PERFIL} element={
        <PrivateRoute><MainLayout><PerfilPage /></MainLayout></PrivateRoute>
      } />
      <Route path={ROUTES.USUARIOS} element={
        <PrivateRoute><MainLayout><UsuariosPage /></MainLayout></PrivateRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
