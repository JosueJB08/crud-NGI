<?php

namespace App\Models;

class ModulosModel extends BaseModel
{
    protected string $table = 'modulos';
    protected string $primaryKey = 'idModulos';

    public function getAll(): array
    {
        $stmt = $this->db->prepare("SELECT * FROM modulos ORDER BY idModulos DESC");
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
            INSERT INTO modulos (nombreModulos, estatus, nivel, usuarioRegistro, fechaRegistro)
            VALUES (:nombreModulos, :estatus, :nivel, :usuarioRegistro, NOW())
        ");
        $stmt->execute([
            ':nombreModulos'   => trim($data['nombreModulos']),
            ':estatus'         => $data['estatus'] ?? 'ACTIVO',
            ':nivel'           => $data['nivel'] ?? null,
            ':usuarioRegistro' => $data['usuarioRegistro'],
        ]);
        return (int) $this->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare("
            UPDATE modulos
            SET nombreModulos       = :nombreModulos,
                estatus             = :estatus,
                nivel               = :nivel,
                usuarioModificacion = :usuarioModificacion,
                fechaModificacion   = NOW()
            WHERE idModulos = :id
        ");
        return $stmt->execute([
            ':nombreModulos'       => trim($data['nombreModulos']),
            ':estatus'             => $data['estatus'],
            ':nivel'               => $data['nivel'] ?? null,
            ':usuarioModificacion' => $data['usuarioModificacion'],
            ':id'                  => $id,
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("UPDATE modulos SET estatus = 'INACTIVO' WHERE idModulos = ?");
        return $stmt->execute([$id]);
    }
}
