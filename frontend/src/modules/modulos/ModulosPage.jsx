import { useState, useEffect, useCallback } from "react";
import { Layers, Pencil, Trash2 } from "lucide-react";
import { modulosService } from "../../services/crud.service";
import CrudPage      from "../../components/shared/CrudPage";
import Modal         from "../../components/shared/Modal";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import { useToast }  from "../../components/shared/Toast";

const EMPTY = { nombreModulos: "", nivel: "", estatus: "ACTIVO" };
const COLUMNS = [
  { key: "id",     label: "#",       accessor: "idModulos" },
  { key: "nombre", label: "Módulo",  accessor: "nombreModulos" },
  { key: "nivel",  label: "Nivel",   accessor: "nivel" },
  { key: "reg",    label: "Registrado por", accessor: "usuarioRegistro" },
  { key: "status", label: "Estatus", accessor: "estatus", isStatus: true },
];

export default function ModulosPage() {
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
    try { const r = await modulosService.listar(); setData(r.data?.data ?? []); }
    catch { toast("Error al cargar módulos", "error"); }
    finally { setLoad(false); }
  }, [toast]);

  useEffect(() => { cargar(); }, [cargar]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setModal(true); };
  const openEdit   = (row) => { setForm({ nombreModulos: row.nombreModulos, nivel: row.nivel ?? "", estatus: row.estatus }); setEditId(row.idModulos); setModal(true); };
  const openDelete = (row) => { setDelId(row.idModulos); setConf(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editId) { await modulosService.actualizar(editId, form); toast("Módulo actualizado", "success"); }
      else        { await modulosService.crear(form); toast("Módulo creado", "success"); }
      setModal(false); cargar();
    } catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await modulosService.eliminar(delId); toast("Módulo eliminado", "success"); setConf(false); cargar(); }
    catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const cls = "w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400";

  const actions = (row) => (
    <>
      <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-violet-500 hover:bg-violet-50 transition-colors"><Pencil size={15} /></button>
      <button onClick={() => openDelete(row)} className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={15} /></button>
    </>
  );

  return (
    <>
      <CrudPage title="Módulos" subtitle="Gestión de módulos del sistema"
        icon={<Layers size={20} className="text-white" />}
        gradientFrom="from-violet-600" gradientTo="to-purple-500"
        columns={COLUMNS} data={data} loading={loading} actions={actions} onAdd={openCreate}
      />
      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? "Editar Módulo" : "Nuevo Módulo"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Módulo <span className="text-red-500">*</span></label>
            <input type="text" value={form.nombreModulos} onChange={set("nombreModulos")} placeholder="Ej. Gestión de Usuarios" className={cls} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nivel / Ruta</label>
            <input type="text" value={form.nivel} onChange={set("nivel")} placeholder="Ej. /usuarios o 1" className={cls} />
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
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-60 shadow-md shadow-violet-200">
              {saving ? "Guardando..." : (editId ? "Actualizar" : "Crear")}
            </button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={confirm} onConfirm={handleDelete} onCancel={() => setConf(false)} />
    </>
  );
}
