<?php
namespace App\Services;
use App\Models\UsuariosModel;

class UsuariosService {
    private UsuariosModel $model;
    public function __construct() { $this->model = new UsuariosModel(); }
    public function listar(): array { return $this->model->getAll(); }
    public function obtener(int $id): array { $u = $this->model->getById($id); if (!$u) throw new \RuntimeException('Usuario no encontrado', 404); return $u; }
    public function crear(array $data, string $usr): array {
        if (empty(trim($data['usuario'] ?? ''))) throw new \InvalidArgumentException('El usuario es requerido');
        if (empty($data['contrasena'])) throw new \InvalidArgumentException('La contraseña es requerida');
        if (empty($data['idPerfil'])) throw new \InvalidArgumentException('El perfil es requerido');
        if (empty($data['idEmpleados'])) throw new \InvalidArgumentException('El empleado es requerido');
        if ($this->model->existeUsuario($data['usuario'])) throw new \RuntimeException('El usuario ya existe', 409);
        $data['usuarioRegistro'] = $usr;
        return $this->model->getById($this->model->create($data));
    }
    public function actualizar(int $id, array $data, string $usr): array {
        $this->obtener($id);
        if (empty(trim($data['usuario'] ?? ''))) throw new \InvalidArgumentException('El usuario es requerido');
        if (empty($data['idPerfil'])) throw new \InvalidArgumentException('El perfil es requerido');
        if (empty($data['idEmpleados'])) throw new \InvalidArgumentException('El empleado es requerido');
        if ($this->model->existeUsuario($data['usuario'], $id)) throw new \RuntimeException('El usuario ya existe', 409);
        $data['usuarioModificacion'] = $usr;
        $this->model->update($id, $data);
        return $this->model->getById($id);
    }
    public function eliminar(int $id): void { $this->obtener($id); $this->model->delete($id); }
}
