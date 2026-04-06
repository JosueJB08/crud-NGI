import api from "./api";

// ─── Departamentos ────────────────────────────────────────────────
export const departamentosService = {
  listar:    ()         => api.get("/departamentos"),
  obtener:   (id)       => api.get(`/departamentos/${id}`),
  crear:     (data)     => api.post("/departamentos", data),
  actualizar:(id, data) => api.put(`/departamentos/${id}`, data),
  eliminar:  (id)       => api.delete(`/departamentos/${id}`),
};

// ─── Puestos ──────────────────────────────────────────────────────
export const puestosService = {
  listar:    ()         => api.get("/puestos"),
  obtener:   (id)       => api.get(`/puestos/${id}`),
  crear:     (data)     => api.post("/puestos", data),
  actualizar:(id, data) => api.put(`/puestos/${id}`, data),
  eliminar:  (id)       => api.delete(`/puestos/${id}`),
};

// ─── Empleados ────────────────────────────────────────────────────
export const empleadosService = {
  listar:    ()         => api.get("/empleados"),
  obtener:   (id)       => api.get(`/empleados/${id}`),
  crear:     (data)     => api.post("/empleados", data),
  actualizar:(id, data) => api.put(`/empleados/${id}`, data),
  eliminar:  (id)       => api.delete(`/empleados/${id}`),
};

// ─── Módulos ──────────────────────────────────────────────────────
export const modulosService = {
  listar:    ()         => api.get("/modulos"),
  obtener:   (id)       => api.get(`/modulos/${id}`),
  crear:     (data)     => api.post("/modulos", data),
  actualizar:(id, data) => api.put(`/modulos/${id}`, data),
  eliminar:  (id)       => api.delete(`/modulos/${id}`),
};

// ─── Permisos ─────────────────────────────────────────────────────
export const permisosService = {
  listar:    ()         => api.get("/permisos"),
  obtener:   (id)       => api.get(`/permisos/${id}`),
  crear:     (data)     => api.post("/permisos", data),
  actualizar:(id, data) => api.put(`/permisos/${id}`, data),
  eliminar:  (id)       => api.delete(`/permisos/${id}`),
};

// ─── Perfil ───────────────────────────────────────────────────────
export const perfilService = {
  listar:    ()         => api.get("/perfil"),
  obtener:   (id)       => api.get(`/perfil/${id}`),
  crear:     (data)     => api.post("/perfil", data),
  actualizar:(id, data) => api.put(`/perfil/${id}`, data),
  eliminar:  (id)       => api.delete(`/perfil/${id}`),
};

// ─── Usuarios ─────────────────────────────────────────────────────
export const usuariosService = {
  listar:    ()         => api.get("/usuarios"),
  obtener:   (id)       => api.get(`/usuarios/${id}`),
  crear:     (data)     => api.post("/usuarios", data),
  actualizar:(id, data) => api.put(`/usuarios/${id}`, data),
  eliminar:  (id)       => api.delete(`/usuarios/${id}`),
};
