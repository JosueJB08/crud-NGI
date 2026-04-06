<?php
namespace App\Services;
use App\Models\DepartamentosModel;

class DepartamentosService {
    private DepartamentosModel $model;
    public function __construct() { $this->model = new DepartamentosModel(); }
    public function listar(): array { return $this->model->getAll(); }
    public function obtener(int $id): array { $d = $this->model->getById($id); if (!$d) throw new \RuntimeException('Departamento no encontrado', 404); return $d; }
    public function crear(array $data, string $usr): array {
        if (empty(trim($data['nombreDepartamento'] ?? ''))) throw new \InvalidArgumentException('El nombre es requerido');
        if ($this->model->existeNombre($data['nombreDepartamento'])) throw new \RuntimeException('Ya existe ese departamento', 409);
        $data['usuarioRegistro'] = $usr;
        return $this->model->getById($this->model->create($data));
    }
    public function actualizar(int $id, array $data, string $usr): array {
        $this->obtener($id);
        if (empty(trim($data['nombreDepartamento'] ?? ''))) throw new \InvalidArgumentException('El nombre es requerido');
        if ($this->model->existeNombre($data['nombreDepartamento'], $id)) throw new \RuntimeException('Ya existe ese departamento', 409);
        $data['usuarioModificacion'] = $usr;
        $this->model->update($id, $data);
        return $this->model->getById($id);
    }
    public function eliminar(int $id): void { $this->obtener($id); $this->model->delete($id); }
}
