<?php

namespace App\Models;

class PermisosModel extends BaseModel
{
    protected string $table = 'permisos';
    protected string $primaryKey = 'idPermisos';

    public function getAll(): array
    {
        $stmt = $this->db->prepare("SELECT * FROM permisos ORDER BY idPermisos DESC");
        $stmt->execute();
        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    public function getById(int $id): array|false
    {
        return $this->findById($id);
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO permisos (nombrePermiso, estatus, usuarioRegistro, fechaRegistro)
            VALUES (:nombrePermiso, :estatus, :usuarioRegistro, NOW())
        ");
        $stmt->execute([
            ':nombrePermiso'   => trim($data['nombrePermiso']),
            ':estatus'         => $data['estatus'] ?? 'ACTIVO',
            ':usuarioRegistro' => $data['usuarioRegistro'],
        ]);
        return (int) $this->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare("
            UPDATE permisos
            SET nombrePermiso       = :nombrePermiso,
                estatus             = :estatus,
                usuarioModificacion = :usuarioModificacion,
                fechaModificacion   = NOW()
            WHERE idPermisos = :id
        ");
        return $stmt->execute([
            ':nombrePermiso'       => trim($data['nombrePermiso']),
            ':estatus'             => $data['estatus'],
            ':usuarioModificacion' => $data['usuarioModificacion'],
            ':id'                  => $id,
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("UPDATE permisos SET estatus = 'INACTIVO' WHERE idPermisos = ?");
        return $stmt->execute([$id]);
    }
}
