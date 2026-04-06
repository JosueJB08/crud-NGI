import { useState, useEffect, useCallback } from "react";
import { Building2, Pencil, Trash2 } from "lucide-react";
import { departamentosService } from "../../services/crud.service";
import CrudPage      from "../../components/shared/CrudPage";
import Modal         from "../../components/shared/Modal";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import { useToast }  from "../../components/shared/Toast";

const EMPTY = { nombreDepartamento: "", estatus: "ACTIVO" };

const COLUMNS = [
  { key: "id",     label: "#",            accessor: "idDepartamentos" },
  { key: "nombre", label: "Departamento", accessor: "nombreDepartamento" },
  { key: "reg",    label: "Registrado por", accessor: "usuarioRegistro" },
  { key: "status", label: "Estatus",      accessor: "estatus", isStatus: true },
];

export default function DepartamentosPage() {
  const toast = useToast();
  const [data,    setData]    = useState([]);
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
      const res = await departamentosService.listar();
      setData(res.data?.data ?? []);
    } catch { toast("Error al cargar departamentos", "error"); }
    finally { setLoading(false); }
  }, [toast]);

  useEffect(() => { cargar(); }, [cargar]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setModal(true); };
  const openEdit   = (row) => { setForm({ nombreDepartamento: row.nombreDepartamento, estatus: row.estatus }); setEditId(row.idDepartamentos); setModal(true); };
  const openDelete = (row) => { setDelId(row.idDepartamentos); setConfirm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) {
        await departamentosService.actualizar(editId, form);
        toast("Departamento actualizado", "success");
      } else {
        await departamentosService.crear(form);
        toast("Departamento creado", "success");
      }
      setModal(false);
      cargar();
    } catch (err) {
      toast(err.response?.data?.message ?? "Error al guardar", "error");
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try {
      await departamentosService.eliminar(delId);
      toast("Departamento eliminado", "success");
      setConfirm(false);
      cargar();
    } catch (err) {
      toast(err.response?.data?.message ?? "Error al eliminar", "error");
    }
  };

  const actions = (row) => (
    <>
      <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors" title="Editar">
        <Pencil size={15} />
      </button>
      <button onClick={() => openDelete(row)} className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors" title="Eliminar">
        <Trash2 size={15} />
      </button>
    </>
  );

  return (
    <>
      <CrudPage
        title="Departamentos"
        subtitle="Gestión de departamentos de la empresa"
        icon={<Building2 size={20} className="text-white" />}
        gradientFrom="from-blue-600" gradientTo="to-blue-400"
        columns={COLUMNS} data={data} loading={loading}
        actions={actions} onAdd={openCreate}
      />

      {/* Modal Crear / Editar */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? "Editar Departamento" : "Nuevo Departamento"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={form.nombreDepartamento}
              onChange={e => setForm(f => ({ ...f, nombreDepartamento: e.target.value }))}
              placeholder="Ej. RECURSOS HUMANOS"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estatus</label>
            <select
              value={form.estatus}
              onChange={e => setForm(f => ({ ...f, estatus: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 bg-white"
            >
              <option value="ACTIVO">ACTIVO</option>
              <option value="INACTIVO">INACTIVO</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors shadow-md shadow-blue-200">
              {saving ? "Guardando..." : (editId ? "Actualizar" : "Crear")}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={confirm} onConfirm={handleDelete} onCancel={() => setConfirm(false)} />
    </>
  );
}
