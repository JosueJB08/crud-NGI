<?php
namespace App\Services;
use App\Models\PerfilModel;

class PerfilService {
    private PerfilModel $model;
    public function __construct() { $this->model = new PerfilModel(); }
    public function listar(): array { return $this->model->getAll(); }
    public function obtener(int $id): array { $p = $this->model->getById($id); if (!$p) throw new \RuntimeException('Perfil no encontrado', 404); return $p; }
    public function obtenerConPermisos(int $id): array { $p = $this->obtener($id); $p['permisos'] = $this->model->getPermisosByPerfil($id); return $p; }
    public function crear(array $data, string $usr): array {
        if (empty(trim($data['nombrePerfil'] ?? ''))) throw new \InvalidArgumentException('El nombre del perfil es requerido');
        $data['usuarioRegistro'] = $usr;
        $id = $this->model->create($data);
        if (!empty($data['permisos'])) $this->model->syncPermisos($id, $data['permisos']);
        return $this->obtenerConPermisos($id);
    }
    public function actualizar(int $id, array $data, string $usr): array {
        $this->obtener($id);
        if (empty(trim($data['nombrePerfil'] ?? ''))) throw new \InvalidArgumentException('El nombre del perfil es requerido');
        $data['usuarioModificacion'] = $usr;
        $this->model->update($id, $data);
        $this->model->syncPermisos($id, $data['permisos'] ?? []);
        return $this->obtenerConPermisos($id);
    }
    public function eliminar(int $id): void { $this->obtener($id); $this->model->delete($id); }
}
