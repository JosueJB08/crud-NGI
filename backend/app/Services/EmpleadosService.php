<?php
namespace App\Services;
use App\Models\EmpleadosModel;

class EmpleadosService {
    private EmpleadosModel $model;
    public function __construct() { $this->model = new EmpleadosModel(); }
    public function listar(): array { return $this->model->getAll(); }
    public function obtener(int $id): array { $e = $this->model->getById($id); if (!$e) throw new \RuntimeException('Empleado no encontrado', 404); return $e; }
    public function crear(array $data, string $usr): array {
        if (empty(trim($data['nombre'] ?? ''))) throw new \InvalidArgumentException('El nombre es requerido');
        if (empty(trim($data['apellidoPaterno'] ?? ''))) throw new \InvalidArgumentException('El apellido paterno es requerido');
        if (empty(trim($data['numeroNomina'] ?? ''))) throw new \InvalidArgumentException('El número de nómina es requerido');
        if (empty($data['idPuestos'])) throw new \InvalidArgumentException('El puesto es requerido');
        if ($this->model->existeNomina($data['numeroNomina'])) throw new \RuntimeException('Número de nómina ya registrado', 409);
        $data['usuarioRegistro'] = $usr;
        return $this->model->getById($this->model->create($data));
    }
    public function actualizar(int $id, array $data, string $usr): array {
        $this->obtener($id);
        if (empty(trim($data['nombre'] ?? ''))) throw new \InvalidArgumentException('El nombre es requerido');
        if (empty(trim($data['apellidoPaterno'] ?? ''))) throw new \InvalidArgumentException('El apellido paterno es requerido');
        if (empty(trim($data['numeroNomina'] ?? ''))) throw new \InvalidArgumentException('El número de nómina es requerido');
        if (empty($data['idPuestos'])) throw new \InvalidArgumentException('El puesto es requerido');
        if ($this->model->existeNomina($data['numeroNomina'], $id)) throw new \RuntimeException('Número de nómina ya registrado', 409);
        $data['usuarioModificacion'] = $usr;
        $this->model->update($id, $data);
        return $this->model->getById($id);
    }
    public function eliminar(int $id): void { $this->obtener($id); $this->model->delete($id); }
}
