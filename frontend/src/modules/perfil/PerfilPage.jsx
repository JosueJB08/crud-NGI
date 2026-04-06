import { useState, useEffect, useCallback } from "react";
import { Settings, Pencil, Trash2, Plus, X } from "lucide-react";
import { perfilService, modulosService, permisosService } from "../../services/crud.service";
import CrudPage      from "../../components/shared/CrudPage";
import Modal         from "../../components/shared/Modal";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import { useToast }  from "../../components/shared/Toast";

const EMPTY = { nombrePerfil: "", estatus: "Activo", permisos: [] };

const COLUMNS = [
  { key: "id",     label: "#",       accessor: "idPerfil" },
  { key: "nombre", label: "Perfil",  accessor: "nombrePerfil" },
  { key: "reg",    label: "Registrado por", accessor: "usuarioRegistro" },
  { key: "status", label: "Estatus", accessor: "estatus", isStatus: true },
];

export default function PerfilPage() {
  const toast = useToast();
  const [data,     setData]    = useState([]);
  const [modulos,  setModulos] = useState([]);
  const [permisos, setPerms]   = useState([]);
  const [loading,  setLoad]    = useState(true);
  const [modal,    setModal]   = useState(false);
  const [confirm,  setConf]    = useState(false);
  const [form,     setForm]    = useState(EMPTY);
  const [editId,   setEditId]  = useState(null);
  const [saving,   setSaving]  = useState(false);
  const [delId,    setDelId]   = useState(null);
  // Para agregar permiso-modulo
  const [selMod,   setSelMod]  = useState("");
  const [selPerm,  setSelPerm] = useState("");

  const cargar = useCallback(async () => {
    setLoad(true);
    try {
      const [rP, rM, rPe] = await Promise.all([perfilService.listar(), modulosService.listar(), permisosService.listar()]);
      setData(rP.data?.data ?? []);
      setModulos((rM.data?.data ?? []).filter(m => m.estatus === "ACTIVO"));
      setPerms((rPe.data?.data ?? []).filter(p => p.estatus === "ACTIVO"));
    } catch { toast("Error al cargar perfiles", "error"); }
    finally { setLoad(false); }
  }, [toast]);

  useEffect(() => { cargar(); }, [cargar]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setSelMod(""); setSelPerm(""); setModal(true); };
  const openEdit   = async (row) => {
    try {
      const r = await perfilService.obtener(row.idPerfil);
      const d = r.data?.data ?? row;
      setForm({ nombrePerfil: d.nombrePerfil, estatus: d.estatus, permisos: d.permisos ?? [] });
      setEditId(row.idPerfil); setSelMod(""); setSelPerm(""); setModal(true);
    } catch { toast("Error al cargar perfil", "error"); }
  };
  const openDelete = (row) => { setDelId(row.idPerfil); setConf(true); };

  const addPermiso = () => {
    if (!selMod || !selPerm) return;
    const exists = form.permisos.some(p => p.idModulos == selMod && p.idPermisos == selPerm);
    if (exists) { toast("Ya está asignado", "warning"); return; }
    const mod  = modulos.find(m => m.idModulos == selMod);
    const perm = permisos.find(p => p.idPermisos == selPerm);
    setForm(f => ({ ...f, permisos: [...f.permisos, { idModulos: parseInt(selMod), idPermisos: parseInt(selPerm), nombreModulos: mod?.nombreModulos, nombrePermiso: perm?.nombrePermiso }] }));
    setSelMod(""); setSelPerm("");
  };

  const removePermiso = (idx) => setForm(f => ({ ...f, permisos: f.permisos.filter((_, i) => i !== idx) }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editId) { await perfilService.actualizar(editId, form); toast("Perfil actualizado", "success"); }
      else        { await perfilService.crear(form); toast("Perfil creado", "success"); }
      setModal(false); cargar();
    } catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await perfilService.eliminar(delId); toast("Perfil eliminado", "success"); setConf(false); cargar(); }
    catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const cls = "w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-400";

  const actions = (row) => (
    <>
      <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"><Pencil size={15} /></button>
      <button onClick={() => openDelete(row)} className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={15} /></button>
    </>
  );

  return (
    <>
      <CrudPage title="Perfiles" subtitle="Gestión de perfiles de acceso"
        icon={<Settings size={20} className="text-white" />}
        gradientFrom="from-rose-600" gradientTo="to-pink-500"
        columns={COLUMNS} data={data} loading={loading} actions={actions} onAdd={openCreate}
      />

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? "Editar Perfil" : "Nuevo Perfil"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Perfil <span className="text-red-500">*</span></label>
              <input type="text" value={form.nombrePerfil} onChange={set("nombrePerfil")} placeholder="Ej. Administrador" className={cls} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estatus</label>
              <select value={form.estatus} onChange={set("estatus")} className={`${cls} bg-white`}>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>
          </div>

          {/* Asignación permisos-módulos */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Permisos por módulo</label>
            <div className="flex gap-2 mb-3">
              <select value={selMod} onChange={e => setSelMod(e.target.value)} className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/30">
                <option value="">Módulo...</option>
                {modulos.map(m => <option key={m.idModulos} value={m.idModulos}>{m.nombreModulos}</option>)}
              </select>
              <select value={selPerm} onChange={e => setSelPerm(e.target.value)} className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/30">
                <option value="">Permiso...</option>
                {permisos.map(p => <option key={p.idPermisos} value={p.idPermisos}>{p.nombrePermiso}</option>)}
              </select>
              <button type="button" onClick={addPermiso} className="px-3 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-700 transition-colors">
                <Plus size={16} />
              </button>
            </div>
            {form.permisos.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-3 border border-dashed border-gray-200 rounded-xl">Sin permisos asignados</p>
            ) : (
              <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-1">
                {form.permisos.map((p, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-medium border border-rose-100">
                    <span className="font-semibold">{p.nombreModulos}</span>
                    <span className="text-rose-400">·</span>
                    {p.nombrePermiso}
                    <button type="button" onClick={() => removePermiso(i)} className="ml-1 text-rose-400 hover:text-rose-600">
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancelar</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 disabled:opacity-60 shadow-md shadow-rose-200">
              {saving ? "Guardando..." : (editId ? "Actualizar" : "Crear")}
            </button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={confirm} onConfirm={handleDelete} onCancel={() => setConf(false)} />
    </>
  );
}
