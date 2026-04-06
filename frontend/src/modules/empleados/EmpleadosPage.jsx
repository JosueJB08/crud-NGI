import { useState, useEffect, useCallback } from "react";
import { Users, Pencil, Trash2 } from "lucide-react";
import { empleadosService, puestosService } from "../../services/crud.service";
import CrudPage      from "../../components/shared/CrudPage";
import Modal         from "../../components/shared/Modal";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import { useToast }  from "../../components/shared/Toast";

const EMPTY = { nombre: "", apellidoPaterno: "", apellidoMaterno: "", numeroNomina: "", estatus: "ACTIVO", idPuestos: "" };

const COLUMNS = [
  { key: "id",      label: "#",            accessor: "idEmpleados" },
  { key: "nomina",  label: "Nómina",       accessor: "numeroNomina" },
  { key: "nombre",  label: "Nombre",       render: r => `${r.nombre} ${r.apellidoPaterno} ${r.apellidoMaterno ?? ""}`.trim() },
  { key: "puesto",  label: "Puesto",       accessor: "nombrePuesto" },
  { key: "dep",     label: "Departamento", accessor: "nombreDepartamento" },
  { key: "status",  label: "Estatus",      accessor: "estatus", isStatus: true },
];

export default function EmpleadosPage() {
  const toast = useToast();
  const [data,    setData]    = useState([]);
  const [puestos, setPuestos] = useState([]);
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
      const [rEmp, rPue] = await Promise.all([empleadosService.listar(), puestosService.listar()]);
      setData(rEmp.data?.data ?? []);
      setPuestos((rPue.data?.data ?? []).filter(p => p.estatus === "ACTIVO"));
    } catch { toast("Error al cargar empleados", "error"); }
    finally { setLoading(false); }
  }, [toast]);

  useEffect(() => { cargar(); }, [cargar]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setModal(true); };
  const openEdit   = (row) => {
    setForm({ nombre: row.nombre, apellidoPaterno: row.apellidoPaterno, apellidoMaterno: row.apellidoMaterno ?? "", numeroNomina: row.numeroNomina, estatus: row.estatus, idPuestos: row.idPuestos ?? "" });
    setEditId(row.idEmpleados); setModal(true);
  };
  const openDelete = (row) => { setDelId(row.idEmpleados); setConfirm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editId) { await empleadosService.actualizar(editId, form); toast("Empleado actualizado", "success"); }
      else        { await empleadosService.crear(form); toast("Empleado creado", "success"); }
      setModal(false); cargar();
    } catch (err) { toast(err.response?.data?.message ?? "Error al guardar", "error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await empleadosService.eliminar(delId); toast("Empleado eliminado", "success"); setConfirm(false); cargar(); }
    catch (err) { toast(err.response?.data?.message ?? "Error", "error"); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const actions = (row) => (
    <>
      <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"><Pencil size={15} /></button>
      <button onClick={() => openDelete(row)} className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors"><Trash2 size={15} /></button>
    </>
  );

  const inputCls = "w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400";
  const labelCls = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <>
      <CrudPage
        title="Empleados" subtitle="Gestión de empleados"
        icon={<Users size={20} className="text-white" />}
        gradientFrom="from-emerald-600" gradientTo="to-teal-500"
        columns={COLUMNS} data={data} loading={loading} actions={actions} onAdd={openCreate}
      />

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? "Editar Empleado" : "Nuevo Empleado"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Nombre <span className="text-red-500">*</span></label>
              <input type="text" value={form.nombre} onChange={set("nombre")} placeholder="JOSUE" className={inputCls} required />
            </div>
            <div>
              <label className={labelCls}>Apellido Paterno <span className="text-red-500">*</span></label>
              <input type="text" value={form.apellidoPaterno} onChange={set("apellidoPaterno")} placeholder="JAIME" className={inputCls} required />
            </div>
            <div>
              <label className={labelCls}>Apellido Materno</label>
              <input type="text" value={form.apellidoMaterno} onChange={set("apellidoMaterno")} placeholder="BUSTOS" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Número de Nómina <span className="text-red-500">*</span></label>
              <input type="text" value={form.numeroNomina} onChange={set("numeroNomina")} placeholder="NG30179" className={inputCls} required />
            </div>
            <div>
              <label className={labelCls}>Puesto <span className="text-red-500">*</span></label>
              <select value={form.idPuestos} onChange={set("idPuestos")} required className={`${inputCls} bg-white`}>
                <option value="">Seleccionar puesto...</option>
                {puestos.map(p => <option key={p.idPuestos} value={p.idPuestos}>{p.nombrePuesto}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Estatus</label>
              <select value={form.estatus} onChange={set("estatus")} className={`${inputCls} bg-white`}>
                <option value="ACTIVO">ACTIVO</option>
                <option value="INACTIVO">INACTIVO</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancelar</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-60 shadow-md shadow-emerald-200">
              {saving ? "Guardando..." : (editId ? "Actualizar" : "Crear")}
            </button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={confirm} onConfirm={handleDelete} onCancel={() => setConfirm(false)} />
    </>
  );
}
