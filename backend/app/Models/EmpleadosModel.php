<?php

namespace App\Models;

class EmpleadosModel extends BaseModel
{
    protected string $table = 'empleados';
    protected string $primaryKey = 'idEmpleados';

    public function getAll(): array
    {
        $stmt = $this->db->prepare("
            SELECT e.*, p.nombrePuesto, d.nombreDepartamento
            FROM empleados e
            LEFT JOIN puestos p ON e.idPuestos = p.idPuestos
            LEFT JOIN departamentos d ON p.idDepartamentos = d.idDepartamentos
            ORDER BY e.idEmpleados DESC
        ");
        $stmt->execute();
        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    public function getById(int $id): array|false
    {
        $stmt = $this->db->prepare("
            SELECT e.*, p.nombrePuesto, d.nombreDepartamento
            FROM empleados e
            LEFT JOIN puestos p ON e.idPuestos = p.idPuestos
            LEFT JOIN departamentos d ON p.idDepartamentos = d.idDepartamentos
            WHERE e.idEmpleados = ?
        ");
        $stmt->execute([$id]);
        return $stmt->fetch(\PDO::FETCH_ASSOC);
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO empleados (nombre, apellidoPaterno, apellidoMaterno, numeroNomina, estatus, idPuestos, usuarioRegistro, fechaRegistro)
            VALUES (:nombre, :apellidoPaterno, :apellidoMaterno, :numeroNomina, :estatus, :idPuestos, :usuarioRegistro, NOW())
        ");
        $stmt->execute([
            ':nombre'          => strtoupper(trim($data['nombre'])),
            ':apellidoPaterno' => strtoupper(trim($data['apellidoPaterno'])),
            ':apellidoMaterno' => strtoupper(trim($data['apellidoMaterno'] ?? '')),
            ':numeroNomina'    => strtoupper(trim($data['numeroNomina'])),
            ':estatus'         => $data['estatus'] ?? 'ACTIVO',
            ':idPuestos'       => $data['idPuestos'],
            ':usuarioRegistro' => $data['usuarioRegistro'],
        ]);
        return (int) $this->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare("
            UPDATE empleados
            SET nombre              = :nombre,
                apellidoPaterno     = :apellidoPaterno,
                apellidoMaterno     = :apellidoMaterno,
                numeroNomina        = :numeroNomina,
                estatus             = :estatus,
                idPuestos           = :idPuestos,
                usuarioModificacion = :usuarioModificacion,
                fechaModificacion   = NOW()
            WHERE idEmpleados = :id
        ");
        return $stmt->execute([
            ':nombre'              => strtoupper(trim($data['nombre'])),
            ':apellidoPaterno'     => strtoupper(trim($data['apellidoPaterno'])),
            ':apellidoMaterno'     => strtoupper(trim($data['apellidoMaterno'] ?? '')),
            ':numeroNomina'        => strtoupper(trim($data['numeroNomina'])),
            ':estatus'             => $data['estatus'],
            ':idPuestos'           => $data['idPuestos'],
            ':usuarioModificacion' => $data['usuarioModificacion'],
            ':id'                  => $id,
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("UPDATE empleados SET estatus = 'INACTIVO' WHERE idEmpleados = ?");
        return $stmt->execute([$id]);
    }

    public function existeNomina(string $nomina, int $excludeId = 0): bool
    {
        $stmt = $this->db->prepare("
            SELECT COUNT(*) FROM empleados WHERE numeroNomina = ? AND idEmpleados != ?
        ");
        $stmt->execute([$nomina, $excludeId]);
        return $stmt->fetchColumn() > 0;
    }
}
