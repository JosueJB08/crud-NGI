<?php

namespace App\Models;

class DepartamentosModel extends BaseModel
{
    protected string $table = 'departamentos';
    protected string $primaryKey = 'idDepartamentos';

    public function getAll(): array
    {
        return $this->findAll();
    }

    public function getById(int $id): array|false
    {
        return $this->findById($id);
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO departamentos (nombreDepartamento, estatus, usuarioRegistro, fechaRegistro)
            VALUES (:nombreDepartamento, :estatus, :usuarioRegistro, NOW())
        ");
        $stmt->execute([
            ':nombreDepartamento' => strtoupper(trim($data['nombreDepartamento'])),
            ':estatus'            => $data['estatus'] ?? 'ACTIVO',
            ':usuarioRegistro'    => $data['usuarioRegistro'],
        ]);
        return (int) $this->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare("
            UPDATE departamentos
            SET nombreDepartamento = :nombreDepartamento,
                estatus            = :estatus,
                usuarioModificacion = :usuarioModificacion,
                fechaModificacion   = NOW()
            WHERE idDepartamentos = :id
        ");
        return $stmt->execute([
            ':nombreDepartamento' => strtoupper(trim($data['nombreDepartamento'])),
            ':estatus'            => $data['estatus'],
            ':usuarioModificacion' => $data['usuarioModificacion'],
            ':id'                 => $id,
        ]);
    }

    public function delete(int $id): bool
    {
        // Soft delete
        $stmt = $this->db->prepare("UPDATE departamentos SET estatus = 'INACTIVO' WHERE idDepartamentos = ?");
        return $stmt->execute([$id]);
    }

    public function existeNombre(string $nombre, int $excludeId = 0): bool
    {
        $stmt = $this->db->prepare("
            SELECT COUNT(*) FROM departamentos
            WHERE UPPER(nombreDepartamento) = UPPER(?) AND idDepartamentos != ?
        ");
        $stmt->execute([$nombre, $excludeId]);
        return $stmt->fetchColumn() > 0;
    }
}
