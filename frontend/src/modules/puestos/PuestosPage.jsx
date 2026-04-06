import { useState, useEffect, useCallback } from "react";
import { Briefcase, Pencil, Trash2 } from "lucide-react";
import { puestosService, departamentosService } from "../../services/crud.service";
import CrudPage      from "../../components/shared/CrudPage";
import Modal         from "../../components/shared/Modal";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import { useToast }  from "../../components/shared/Toast";

const EMPTY = { nombrePuesto: "", estatus: "ACTIVO", idDepartamentos: "" };

const COLUMNS = [
  { key: "id",     label: "#",             accessor: "idPuestos" },
  { key: "nombre", label: "Puesto",        accessor: "nombrePuesto" },
  { key: "dep",    label: "Departamento",  accessor: "nombreDepartamento" },
  { key: "reg",    label: "Registrado por",accessor: "usuarioRegistro" },
  { key: "status", label: "Estatus",       accessor: "estatus", isStatus: true },
];

export default function PuestosPage() {
  const toast = useToast();
  const [data,    setData]    = useState([]);
  const [deps,    setDeps]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal,   setModal]   = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [form,    setForm]    = useState(EMPTY);
  const [editId,  setEditId]  = useState(null);
  const [saving,  setSaving]  = useState(false);
  const [delId,   setDelId]   = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const [rPuestos, rDeps] = await Promise.all([
        puestosService.listar(),
        departamentosService.listar(),
      ]);
      setData(rPuestos.data?.data ?? []);
      setDeps((rDeps.data?.data ?? []).filter(d => d.estatus === "ACTIVO"));
    } catch { toast("Error al cargar puestos", "error"); }
    finally { setLoading(false); }
  }, [toast]);

  useEffect(() => { cargar(); }, [cargar]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setModal(true); };
  const openEdit   = (row) => { setForm({ nombrePuesto: row.nombrePuesto, estatus: row.estatus, idDepartamentos: row.idDepartamentos ?? "" }); setEditId(row.idPuestos); setModal(true); };
  const openDelete = (row) => { setDelId(row.idPuestos); setConfirm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) { await puestosService.actualizar(editId, form); toast("Puesto actualizado", "success"); }
      else        { await puestosService.crear(form); toast("Puesto creado", "success"); }
      setModal(false); cargar();
    } catch (err) { toast(err.response?.data?.message ?? "Error al guardar", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await puestosService.eliminar(delId); toast("Puesto eliminado", "success"); setConfirm(false); cargar(); }
    catch (err) { toast(err.response?.data?.message ?? "Error al eliminar", "error"); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const actions = (row) => (
    <>
      <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-indigo-500 hover:bg-indigo-50 transition-colors"><Pencil size={15} /></button>
      <button onClick={() => openDelete(row)} className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={15} /></button>
    </>
  );

  return (
    <>
      <CrudPage
        title="Puestos" subtitle="Gestión de puestos de trabajo"
        icon={<Briefcase size={20} className="text-white" />}
        gradientFrom="from-indigo-600" gradientTo="to-indigo-400"
        columns={COLUMNS} data={data} loading={loading} actions={actions} onAdd={openCreate}
      />

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? "Editar Puesto" : "Nuevo Puesto"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Puesto <span className="text-red-500">*</span></label>
            <input type="text" value={form.nombrePuesto} onChange={set("nombrePuesto")} placeholder="Ej. DESARROLLADOR SENIOR"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Departamento <span className="text-red-500">*</span></label>
            <select value={form.idDepartamentos} onChange={set("idDepartamentos")} required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 bg-white">
              <option value="">Seleccionar departamento...</option>
              {deps.map(d => <option key={d.idDepartamentos} value={d.idDepartamentos}>{d.nombreDepartamento}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estatus</label>
            <select value={form.estatus} onChange={set("estatus")}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 bg-white">
              <option value="ACTIVO">ACTIVO</option>
              <option value="INACTIVO">INACTIVO</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancelar</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-60 shadow-md shadow-indigo-200">
              {saving ? "Guardando..." : (editId ? "Actualizar" : "Crear")}
            </button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={confirm} onConfirm={handleDelete} onCancel={() => setConfirm(false)} />
    </>
  );
}
