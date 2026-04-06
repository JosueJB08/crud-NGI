import { useState, useEffect, useCallback } from "react";
import { UserCog, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { usuariosService, empleadosService, perfilService } from "../../services/crud.service";
import CrudPage      from "../../components/shared/CrudPage";
import Modal         from "../../components/shared/Modal";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import { useToast }  from "../../components/shared/Toast";

const EMPTY = { usuario: "", contrasena: "", estatus: "ACTIVO", idPerfil: "", idEmpleados: "" };

const COLUMNS = [
  { key: "id",       label: "#",          accessor: "idUsuarios" },
  { key: "usuario",  label: "Usuario",    accessor: "usuario" },
  { key: "empleado", label: "Empleado",   accessor: "nombreCompleto" },
  { key: "perfil",   label: "Perfil",     accessor: "nombrePerfil" },
  { key: "reg",      label: "Registrado por", accessor: "usuarioRegistro" },
  { key: "status",   label: "Estatus",    accessor: "estatus", isStatus: true },
];

export default function UsuariosPage() {
  const toast = useToast();
  const [data,      setData]     = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [perfiles,  setPerfiles]  = useState([]);
  const [loading,   setLoad]      = useState(true);
  const [modal,     setModal]     = useState(false);
  const [confirm,   setConf]      = useState(false);
  const [form,      setForm]      = useState(EMPTY);
  const [editId,    setEditId]    = useState(null);
  const [saving,    setSaving]    = useState(false);
  const [delId,     setDelId]     = useState(null);
  const [showPass,  setShowPass]  = useState(false);

  const cargar = useCallback(async () => {
    setLoad(true);
    try {
      const [rU, rE, rP] = await Promise.all([
        usuariosService.listar(),
        empleadosService.listar(),
        perfilService.listar(),
      ]);
      setData(rU.data?.data ?? []);
      setEmpleados((rE.data?.data ?? []).filter(e => e.estatus === "ACTIVO"));
      setPerfiles((rP.data?.data ?? []).filter(p => ["Activo", "ACTIVO"].includes(p.estatus)));
    } catch { toast("Error al cargar usuarios", "error"); }
    finally { setLoad(false); }
  }, [toast]);

  useEffect(() => { cargar(); }, [cargar]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setShowPass(false); setModal(true); };
  const openEdit   = (row) => {
    setForm({ usuario: row.usuario, contrasena: "", estatus: row.estatus, idPerfil: row.idPerfil ?? "", idEmpleados: row.idEmpleados ?? "" });
    setEditId(row.idUsuarios); setShowPass(false); setModal(true);
  };
  const openDelete = (row) => { setDelId(row.idUsuarios); setConf(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editId) { await usuariosService.actualizar(editId, form); toast("Usuario actualizado", "success"); }
      else        { await usuariosService.crear(form); toast("Usuario creado", "success"); }
      setModal(false); cargar();
    } catch (err) { toast(err.response?.data?.message ?? "Error al guardar", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await usuariosService.eliminar(delId); toast("Usuario eliminado", "success"); setConf(false); cargar(); }
    catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const cls = "w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-400";
  const lbl = "block text-sm font-medium text-gray-700 mb-1";

  const actions = (row) => (
    <>
      <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-cyan-600 hover:bg-cyan-50 transition-colors" title="Editar"><Pencil size={15} /></button>
      <button onClick={() => openDelete(row)} className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors" title="Desactivar"><Trash2 size={15} /></button>
    </>
  );

  return (
    <>
      <CrudPage
        title="Usuarios" subtitle="Gestión de usuarios del sistema"
        icon={<UserCog size={20} className="text-white" />}
        gradientFrom="from-cyan-600" gradientTo="to-sky-500"
        columns={COLUMNS} data={data} loading={loading} actions={actions} onAdd={openCreate}
      />

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? "Editar Usuario" : "Nuevo Usuario"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Usuario */}
            <div className="col-span-2 sm:col-span-1">
              <label className={lbl}>Usuario (email/login) <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={form.usuario}
                onChange={set("usuario")}
                placeholder="usuario@empresa.com"
                className={cls}
                required
                autoComplete="off"
              />
            </div>

            {/* Contraseña */}
            <div className="col-span-2 sm:col-span-1">
              <label className={lbl}>
                Contraseña {!editId && <span className="text-red-500">*</span>}
                {editId && <span className="text-gray-400 font-normal text-xs ml-1">(dejar vacío para no cambiar)</span>}
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={form.contrasena}
                  onChange={set("contrasena")}
                  placeholder={editId ? "••••••••" : "Mínimo 8 caracteres"}
                  className={`${cls} pr-10`}
                  required={!editId}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Empleado */}
            <div>
              <label className={lbl}>Empleado <span className="text-red-500">*</span></label>
              <select value={form.idEmpleados} onChange={set("idEmpleados")} required className={`${cls} bg-white`}>
                <option value="">Seleccionar empleado...</option>
                {empleados.map(e => (
                  <option key={e.idEmpleados} value={e.idEmpleados}>
                    {e.nombre} {e.apellidoPaterno} — {e.numeroNomina}
                  </option>
                ))}
              </select>
            </div>

            {/* Perfil */}
            <div>
              <label className={lbl}>Perfil <span className="text-red-500">*</span></label>
              <select value={form.idPerfil} onChange={set("idPerfil")} required className={`${cls} bg-white`}>
                <option value="">Seleccionar perfil...</option>
                {perfiles.map(p => <option key={p.idPerfil} value={p.idPerfil}>{p.nombrePerfil}</option>)}
              </select>
            </div>

            {/* Estatus */}
            <div>
              <label className={lbl}>Estatus</label>
              <select value={form.estatus} onChange={set("estatus")} className={`${cls} bg-white`}>
                <option value="ACTIVO">ACTIVO</option>
                <option value="INACTIVO">INACTIVO</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-cyan-600 text-white text-sm font-semibold hover:bg-cyan-700 disabled:opacity-60 shadow-md shadow-cyan-200 transition-colors">
              {saving ? "Guardando..." : (editId ? "Actualizar" : "Crear")}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={confirm} onConfirm={handleDelete} onCancel={() => setConf(false)}
        mensaje="¿Desactivar este usuario? Seguirá en el sistema pero no podrá iniciar sesión." />
    </>
  );
}
