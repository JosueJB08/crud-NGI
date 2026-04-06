import { useState, useEffect, useCallback } from "react";
import { ShieldCheck, Pencil, Trash2 } from "lucide-react";
import { permisosService } from "../../services/crud.service";
import CrudPage      from "../../components/shared/CrudPage";
import Modal         from "../../components/shared/Modal";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import { useToast }  from "../../components/shared/Toast";

const EMPTY = { nombrePermiso: "", estatus: "ACTIVO" };
const COLUMNS = [
  { key: "id",     label: "#",       accessor: "idPermisos" },
  { key: "nombre", label: "Permiso", accessor: "nombrePermiso" },
  { key: "reg",    label: "Registrado por", accessor: "usuarioRegistro" },
  { key: "status", label: "Estatus", accessor: "estatus", isStatus: true },
];

export default function PermisosPage() {
  const toast = useToast();
  const [data, setData]     = useState([]);
  const [loading, setLoad]  = useState(true);
  const [modal, setModal]   = useState(false);
  const [confirm, setConf]  = useState(false);
  const [form, setForm]     = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [delId, setDelId]   = useState(null);

  const cargar = useCallback(async () => {
    setLoad(true);
    try { const r = await permisosService.listar(); setData(r.data?.data ?? []); }
    catch { toast("Error al cargar permisos", "error"); }
    finally { setLoad(false); }
  }, [toast]);

  useEffect(() => { cargar(); }, [cargar]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setModal(true); };
  const openEdit   = (row) => { setForm({ nombrePermiso: row.nombrePermiso, estatus: row.estatus }); setEditId(row.idPermisos); setModal(true); };
  const openDelete = (row) => { setDelId(row.idPermisos); setConf(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editId) { await permisosService.actualizar(editId, form); toast("Permiso actualizado", "success"); }
      else        { await permisosService.crear(form); toast("Permiso creado", "success"); }
      setModal(false); cargar();
    } catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await permisosService.eliminar(delId); toast("Permiso eliminado", "success"); setConf(false); cargar(); }
    catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const cls = "w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400";

  const actions = (row) => (
    <>
      <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors"><Pencil size={15} /></button>
      <button onClick={() => openDelete(row)} className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={15} /></button>
    </>
  );

  return (
    <>
      <CrudPage title="Permisos" subtitle="Gestión de permisos del sistema"
        icon={<ShieldCheck size={20} className="text-white" />}
        gradientFrom="from-amber-500" gradientTo="to-orange-400"
        columns={COLUMNS} data={data} loading={loading} actions={actions} onAdd={openCreate}
      />
      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? "Editar Permiso" : "Nuevo Permiso"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Permiso <span className="text-red-500">*</span></label>
            <input type="text" value={form.nombrePermiso} onChange={set("nombrePermiso")} placeholder="Ej. VER, CREAR, EDITAR, ELIMINAR" className={cls} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estatus</label>
            <select value={form.estatus} onChange={set("estatus")} className={`${cls} bg-white`}>
              <option value="ACTIVO">ACTIVO</option>
              <option value="INACTIVO">INACTIVO</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancelar</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 disabled:opacity-60 shadow-md shadow-amber-200">
              {saving ? "Guardando..." : (editId ? "Actualizar" : "Crear")}
            </button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={confirm} onConfirm={handleDelete} onCancel={() => setConf(false)} />
    </>
  );
}
