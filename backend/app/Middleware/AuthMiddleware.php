<?php

namespace App\Middleware;

use Core\Database;

class AuthMiddleware
{
    public static function handle(): array
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';

        if (!$authHeader || !str_starts_with($authHeader, 'Bearer ')) {
            self::unauthorized('Token no proporcionado');
        }

        $token = substr($authHeader, 7);

        $db = Database::getConnection();
        $stmt = $db->prepare("
            SELECT s.*, u.idUsuarios, u.usuario, u.estatus AS estatusUsuario,
                   e.nombre, e.apellidoPaterno, p.nombrePerfil AS perfil
            FROM sesiones_sso s
            JOIN usuarios u ON s.idUsuarios = u.idUsuarios
            JOIN empleados e ON u.idEmpleados = e.idEmpleados
            JOIN perfil p ON u.idPerfil = p.idPerfil
            WHERE s.token = ?
              AND s.fechaExpiracion > NOW()
              AND u.estatus = 'ACTIVO'
        ");
        $stmt->execute([$token]);
        $sesion = $stmt->fetch(\PDO::FETCH_ASSOC);

        if (!$sesion) {
            self::unauthorized('Token inválido o expirado');
        }

        return $sesion;
    }

    private static function unauthorized(string $mensaje): never
    {
        http_response_code(401);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => $mensaje]);
        exit;
    }
}
