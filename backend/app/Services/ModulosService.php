<?php
namespace App\Services;
use App\Models\ModulosModel;

class ModulosService {
    private ModulosModel $model;
    public function __construct() { $this->model = new ModulosModel(); }
    public function listar(): array { return $this->model->getAll(); }
    public function obtener(int $id): array { $m = $this->model->getById($id); if (!$m) throw new \RuntimeException('Módulo no encontrado', 404); return $m; }
    public function crear(array $data, string $usr): array {
        if (empty(trim($data['nombreModulos'] ?? ''))) throw new \InvalidArgumentException('El nombre del módulo es requerido');
        $data['usuarioRegistro'] = $usr;
        return $this->model->getById($this->model->create($data));
    }
    public function actualizar(int $id, array $data, string $usr): array {
        $this->obtener($id);
        if (empty(trim($data['nombreModulos'] ?? ''))) throw new \InvalidArgumentException('El nombre del módulo es requerido');
        $data['usuarioModificacion'] = $usr;
        $this->model->update($id, $data);
        return $this->model->getById($id);
    }
    public function eliminar(int $id): void { $this->obtener($id); $this->model->delete($id); }
}
