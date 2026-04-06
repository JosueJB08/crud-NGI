import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ isOpen, onConfirm, onCancel, mensaje = "¿Estás seguro de eliminar este registro?" }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-full bg-red-50">
            <AlertTriangle size={28} className="text-red-500" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Confirmar acción</h3>
        <p className="text-sm text-gray-500 mb-6">{mensaje}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors shadow-md shadow-red-200"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
