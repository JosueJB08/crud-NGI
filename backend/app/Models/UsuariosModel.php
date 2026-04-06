<?php

namespace App\Models;

class UsuariosModel extends BaseModel
{
    protected string $table = 'usuarios';
    protected string $primaryKey = 'idUsuarios';

    public function getAll(): array
    {
        $stmt = $this->db->prepare("
            SELECT u.idUsuarios, u.usuario, u.estatus,
                   u.idPerfil, u.idEmpleados,
                   u.usuarioRegistro, u.fechaRegistro,
                   u.usuarioModificacion, u.fechaModificacion,
                   CONCAT(e.nombre, ' ', e.apellidoPaterno) AS nombreCompleto,
                   p.nombrePerfil
            FROM usuarios u
            LEFT JOIN empleados e ON u.idEmpleados = e.idEmpleados
            LEFT JOIN perfil p ON u.idPerfil = p.idPerfil
            ORDER BY u.idUsuarios DESC
        ");
        $stmt->execute();
        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    public function getById(int $id): array|false
    {
        $stmt = $this->db->prepare("
            SELECT u.idUsuarios, u.usuario, u.estatus,
                   u.idPerfil, u.idEmpleados,
                   CONCAT(e.nombre, ' ', e.apellidoPaterno) AS nombreCompleto,
                   p.nombrePerfil
            FROM usuarios u
            LEFT JOIN empleados e ON u.idEmpleados = e.idEmpleados
            LEFT JOIN perfil p ON u.idPerfil = p.idPerfil
            WHERE u.idUsuarios = ?
        ");
        $stmt->execute([$id]);
        return $stmt->fetch(\PDO::FETCH_ASSOC);
    }

    public function create(array $data): int
    {
        $hash = password_hash($data['contrasena'], PASSWORD_BCRYPT);
        $stmt = $this->db->prepare("
            INSERT INTO usuarios (usuario, contrasena, estatus, idPerfil, idEmpleados, usuarioRegistro, fechaRegistro)
            VALUES (:usuario, :contrasena, :estatus, :idPerfil, :idEmpleados, :usuarioRegistro, NOW())
        ");
        $stmt->execute([
            ':usuario'         => strtolower(trim($data['usuario'])),
            ':contrasena'      => $hash,
            ':estatus'         => $data['estatus'] ?? 'ACTIVO',
            ':idPerfil'        => $data['idPerfil'],
            ':idEmpleados'     => $data['idEmpleados'],
            ':usuarioRegistro' => $data['usuarioRegistro'],
        ]);
        return (int) $this->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $sets = "usuario = :usuario, estatus = :estatus, idPerfil = :idPerfil,
                 idEmpleados = :idEmpleados, usuarioModificacion = :usuarioModificacion,
                 fechaModificacion = NOW()";

        $params = [
            ':usuario'             => strtolower(trim($data['usuario'])),
            ':estatus'             => $data['estatus'],
            ':idPerfil'            => $data['idPerfil'],
            ':idEmpleados'         => $data['idEmpleados'],
            ':usuarioModificacion' => $data['usuarioModificacion'],
            ':id'                  => $id,
        ];

        // Solo actualizar contraseña si se envió
        if (!empty($data['contrasena'])) {
            $sets .= ", contrasena = :contrasena";
            $params[':contrasena'] = password_hash($data['contrasena'], PASSWORD_BCRYPT);
        }

        $stmt = $this->db->prepare("UPDATE usuarios SET {$sets} WHERE idUsuarios = :id");
        return $stmt->execute($params);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("UPDATE usuarios SET estatus = 'INACTIVO' WHERE idUsuarios = ?");
        return $stmt->execute([$id]);
    }

    public function existeUsuario(string $usuario, int $excludeId = 0): bool
    {
        $stmt = $this->db->prepare("
            SELECT COUNT(*) FROM usuarios WHERE usuario = ? AND idUsuarios != ?
        ");
        $stmt->execute([$usuario, $excludeId]);
        return $stmt->fetchColumn() > 0;
    }
}
