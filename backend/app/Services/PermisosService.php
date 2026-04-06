<?php
namespace App\Services;
use App\Models\PermisosModel;

class PermisosService {
    private PermisosModel $model;
    public function __construct() { $this->model = new PermisosModel(); }
    public function listar(): array { return $this->model->getAll(); }
    public function obtener(int $id): array { $p = $this->model->getById($id); if (!$p) throw new \RuntimeException('Permiso no encontrado', 404); return $p; }
    public function crear(array $data, string $usr): array {
        if (empty(trim($data['nombrePermiso'] ?? ''))) throw new \InvalidArgumentException('El nombre del permiso es requerido');
        $data['usuarioRegistro'] = $usr;
        return $this->model->getById($this->model->create($data));
    }
    public function actualizar(int $id, array $data, string $usr): array {
        $this->obtener($id);
        if (empty(trim($data['nombrePermiso'] ?? ''))) throw new \InvalidArgumentException('El nombre del permiso es requerido');
        $data['usuarioModificacion'] = $usr;
        $this->model->update($id, $data);
        return $this->model->getById($id);
    }
    public function eliminar(int $id): void { $this->obtener($id); $this->model->delete($id); }
}
