<?php

namespace App\Models;

class PuestosModel extends BaseModel
{
    protected string $table = 'puestos';
    protected string $primaryKey = 'idPuestos';

    public function getAll(): array
    {
        $stmt = $this->db->prepare("
            SELECT p.*, d.nombreDepartamento
            FROM puestos p
            LEFT JOIN departamentos d ON p.idDepartamentos = d.idDepartamentos
            ORDER BY p.idPuestos DESC
        ");
        $stmt->execute();
        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    public function getById(int $id): array|false
    {
        $stmt = $this->db->prepare("
            SELECT p.*, d.nombreDepartamento
            FROM puestos p
            LEFT JOIN departamentos d ON p.idDepartamentos = d.idDepartamentos
            WHERE p.idPuestos = ?
        ");
        $stmt->execute([$id]);
        return $stmt->fetch(\PDO::FETCH_ASSOC);
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO puestos (nombrePuesto, estatus, idDepartamentos, usuarioRegistro, fechaRegistro)
            VALUES (:nombrePuesto, :estatus, :idDepartamentos, :usuarioRegistro, NOW())
        ");
        $stmt->execute([
            ':nombrePuesto'     => strtoupper(trim($data['nombrePuesto'])),
            ':estatus'          => $data['estatus'] ?? 'ACTIVO',
            ':idDepartamentos'  => $data['idDepartamentos'],
            ':usuarioRegistro'  => $data['usuarioRegistro'],
        ]);
        return (int) $this->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare("
            UPDATE puestos
            SET nombrePuesto         = :nombrePuesto,
                estatus              = :estatus,
                idDepartamentos      = :idDepartamentos,
                usuarioModificacion  = :usuarioModificacion,
                fechaModificacion    = NOW()
            WHERE idPuestos = :id
        ");
        return $stmt->execute([
            ':nombrePuesto'        => strtoupper(trim($data['nombrePuesto'])),
            ':estatus'             => $data['estatus'],
            ':idDepartamentos'     => $data['idDepartamentos'],
            ':usuarioModificacion' => $data['usuarioModificacion'],
            ':id'                  => $id,
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("UPDATE puestos SET estatus = 'INACTIVO' WHERE idPuestos = ?");
        return $stmt->execute([$id]);
    }
}
