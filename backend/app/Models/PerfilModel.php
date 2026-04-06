<?php

namespace App\Models;

class PerfilModel extends BaseModel
{
    protected string $table = 'perfil';
    protected string $primaryKey = 'idPerfil';

    public function getAll(): array
    {
        $stmt = $this->db->prepare("SELECT * FROM perfil ORDER BY idPerfil DESC");
        $stmt->execute();
        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    public function getById(int $id): array|false
    {
        return $this->findById($id);
    }

    public function getPermisosByPerfil(int $idPerfil): array
    {
        $stmt = $this->db->prepare("
            SELECT ppm.idPerfilPermisosModulos, ppm.idModulos, ppm.idPermisos,
                   m.nombreModulos, pe.nombrePermiso
            FROM perfil_permisos_modulos ppm
            JOIN modulos m ON ppm.idModulos = m.idModulos
            JOIN permisos pe ON ppm.idPermisos = pe.idPermisos
            WHERE ppm.idPerfil = ?
        ");
        $stmt->execute([$idPerfil]);
        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO perfil (nombrePerfil, estatus, usuarioRegistro, fechaRegistro)
            VALUES (:nombrePerfil, :estatus, :usuarioRegistro, NOW())
        ");
        $stmt->execute([
            ':nombrePerfil'    => trim($data['nombrePerfil']),
            ':estatus'         => $data['estatus'] ?? 'Activo',
            ':usuarioRegistro' => $data['usuarioRegistro'],
        ]);
        return (int) $this->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare("
            UPDATE perfil
            SET nombrePerfil        = :nombrePerfil,
                estatus             = :estatus,
                usuarioModificacion = :usuarioModificacion,
                fechaModificacion   = NOW()
            WHERE idPerfil = :id
        ");
        return $stmt->execute([
            ':nombrePerfil'        => trim($data['nombrePerfil']),
            ':estatus'             => $data['estatus'],
            ':usuarioModificacion' => $data['usuarioModificacion'],
            ':id'                  => $id,
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("UPDATE perfil SET estatus = 'Inactivo' WHERE idPerfil = ?");
        return $stmt->execute([$id]);
    }

    // Asignar permisos a un perfil (reemplaza los existentes)
    public function syncPermisos(int $idPerfil, array $permisos): void
    {
        // Eliminar los actuales
        $stmtDel = $this->db->prepare("DELETE FROM perfil_permisos_modulos WHERE idPerfil = ?");
        $stmtDel->execute([$idPerfil]);

        if (empty($permisos)) return;

        // Insertar los nuevos
        $stmtIns = $this->db->prepare("
            INSERT INTO perfil_permisos_modulos (idPerfil, idPermisos, idModulos)
            VALUES (:idPerfil, :idPermisos, :idModulos)
        ");
        foreach ($permisos as $permiso) {
            $stmtIns->execute([
                ':idPerfil'   => $idPerfil,
                ':idPermisos' => $permiso['idPermisos'],
                ':idModulos'  => $permiso['idModulos'],
            ]);
        }
    }
}
